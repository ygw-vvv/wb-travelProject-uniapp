<template>
    <view class="container">
        <!-- 内容区域 -->
        <view class="content-wrapper">
            <!-- 搜索框 -->
            <view class="search">
                <view class="city">
                    {{ currentCity || '暂无定位' }}
                </view>
                <uni-search-bar class="uni-mt-10 uni-search-bar" radius="12" placeholder="请输入搜索内容" clearButton="auto"
                    cancelButton="none" @confirm="handleSearch" background="#fff" />
            </view>

            <!-- banner -->
            <view class="banner">
                <swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="500" :circular="true"
                    style="border-radius: 16rpx; overflow: hidden;">
                    <view class="" v-if="bannerList.length > 0">
                        <swiper-item v-for="(item, index) in bannerList" :key="index">
                            <image :src="item.imageUrlReal" mode="aspectFill" class="banner-img"></image>
                        </swiper-item>
                    </view>

                </swiper>
            </view>

            <!-- 分类导航 -->
            <view class="category-nav">
                <swiper class="category-swiper" :indicator-dots="true" :autoplay="false" :circular="false"
                    :current="currentPage" @change="onCategoryChange">
                    <swiper-item v-for="(page, pageIndex) in categoryPages" :key="pageIndex">
                        <view class="category-grid">
                            <view class="category-row" v-for="(row, rowIndex) in page" :key="rowIndex">
                                <view class="category-item" v-for="(item, index) in row" :key="index"
                                    @click="goToCategory(item)">
                                    <view class="category-icon">
                                        <image :src="item.icon" class="icon-img" mode="aspectFit"></image>
                                    </view>
                                    <text class="category-text">{{ item.name }}</text>
                                </view>
                            </view>
                        </view>
                    </swiper-item>
                </swiper>
            </view>

            <!-- 通知栏 -->
            <view class="notification-bar">
                <view class="notification-bar-bg" @click="navigateToAnnouncementList">
                    <view class="notification-left-img">
                        <image src="/static/icon/announcement.png" class="notification-icon-img" mode="aspectFit">
                        </image>
                    </view>

                    <view class="notification-right-text">
                        <text
                            class="notification-text">欢迎来到江语客，请开始你的旅行欢迎来到江语客，请开始你的旅行欢迎来到江语客，请开始你的旅行欢迎来到江语客，请开始你的旅行欢迎来到江语客，请开始你的旅行欢迎来到江语客，请开始你的旅行欢迎来到江语客，请开始你的旅行</text>
                    </view>
                </view>
            </view>

            <!-- 分类列表 -->
            <view class="category-list">
                <!-- Tab切换 -->
                <view class="tab-container">
                    <view class="tab-item" v-for="(tab, index) in tabs" :key="index"
                        :class="{ active: activeTab === index }" @click="switchTab(index)">
                        {{ tab.name }}
                    </view>
                </view>
                <!-- 内容区域 -->
                <scroll-view class="content-scroll-container" scroll-y="true">
                    <view class="content-container" v-if="currentItems.length > 0">
                        <view class="list-item" v-for="(item, index) in currentItems" :key="index"
                            @click="navigateToDetail(item)">
                            <view class="item-avatar">
                                <image :src="item.avatar" mode="aspectFill" class="avatar-img"></image>
                            </view>
                            <view class="item-content">
                                <view class="item-header">
                                    <text class="item-name">{{ item.wizardName }}</text>
                                </view>
                                <view class="item-description">
                                    <text class="description-text">{{ item.description }}</text>
                                </view>
                                <view class="item-tags">
                                    <view class="tag-item">
                                        {{ item.wizardTypeName }}
                                    </view>
                                </view>
                            </view>
                        </view>
                    </view>

                    <view class="no-data" v-else>
                        <image src="/static/icon/nodata.png"></image>
                    </view>
                </scroll-view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            searchText: '',
            currentPage: 0,
            bannerList: [],
            windowWidth: 0,
            categoryPages: [],
            // 分类列表
            categoryList: [],
            // Tab数据
            tabs: [
                { name: '为你推荐' },
                { name: '排行榜' }
            ],
            activeTab: 0,
            // 推荐列表数据
            recommendList: [
            ],
            // 排行榜数据
            rankingList: [
            ],
            // 位置
            currentCity: ''
        }
    },
    computed: {
        currentItems() {
            return this.activeTab == 1 ? this.rankingList : this.recommendList;
        }
    },
    mounted() {
        this.getRecommend();
        this.getRanking();
        // 获取窗口宽度
        uni.getSystemInfo({
            success: (res) => {
                this.windowWidth = res.windowWidth;
            }
        });
        this.updateCategoryPages();
        this.getBanner();
        this.getCategories();
        // 获取当前位置
        this.getLocation();
        this.getNoecitList()

    },
    methods: {

        // 获取当前位置经纬度
        getLocation() {
            let that = this;
            uni.getStorage({
                key: 'cityName',
                success: function (res) {

                    console.log(res, 'cityName123333333333333333333333333333')
                    that.currentCity = res.data;
                }
            })
        },
        // 更新分类页面
        updateCategoryPages() {
            const itemsPerPage = 10;
            const pages = [];
            const itemGroups = [];
            for (let i = 0; i < this.categoryList.length; i += itemsPerPage) {
                itemGroups.push(this.categoryList.slice(i, i + itemsPerPage));
            }
            itemGroups.forEach((group) => {
                const page = [[], []];
                group.forEach((item, index) => {
                    page[index % 2].push(item);
                });
                pages.push(page);
            });
            this.categoryPages = pages;
        },
        // 获取banner数据
        getBanner() {
            this.$http({
                url: "/index/banner/list",
                method: "POST"
            }).then((res) => {
                this.bannerList = res
            })
        },

        // 切换tab
        switchTab(index) {
            this.activeTab = index;
            // console.log(this.aaa, '热门推荐向导')
            if (index === 0) {
                console.log('获取推荐数据')
                this.getRecommend();
            } else if (index === 1) {
                console.log('获取排行榜数据')
                this.getRanking();
            }
        },
        // 获取热门推荐向导
        getRecommend() {
            this.$http({
                url: "/index/guide/list",
                method: "GET"
            }).then((res) => {
                console.log(res)
                this.recommendList = res;
                console.log(this.recommendList, '热门推荐向导')
                this.$forceUpdate
            })
        },
        // 获取排行榜数据
        getRanking() {
            this.$http({
                url: "/guide/rank",
                method: "GET"
            }).then((res) => {
                this.rankingList = res.rows;
                console.log(res.rows, '排行榜数据');
            })
        },

        // 获取向导分类数据
        getCategories() {
            this.$http({
                url: "/guide/categories",
                method: "GET"
            }).then((res) => {
                const list = Array.isArray(res?.rows) ? res.rows : [];
                this.categoryList = list.map(v => ({
                    id: v.wizardTypeId,
                    name: v.typeName,
                    icon: v.typeImgUrl || v.typeImg
                }));
                this.updateCategoryPages();
            });
        },

        // 获取通知列表
        getNoecitList(){
            this.$http({
                url:"/index/notice/page",
                method:"GET",
                data:{
                    pageNum:1,
                    pageSize:10
                }
            }).then(res=>{
                console.log(res)
            })
        },
        // 跳转到向导详情
        navigateToDetail(item) {
            console.log(item, '向导详情')
            uni.navigateTo({
                url: '/pages/guide/pages/guideHomepage?id=' + item.id
            });
        },
        handleSearch(value) {
            console.log(value)
        },
        onCategoryChange(e) {
            this.currentPage = e.detail.current;
        },

        // 指示器点击功能
        scrollToPage(index) {
            this.currentPage = index;
        },

        goToCategory(item) {
            console.log('跳转到', item);
            const type = item.id || 'other';
            uni.navigateTo({
                url: `/pages/guide/pages/guideDetails?title=${item.name}&type=${type}`
            });
        },
        // 跳转到公告列表
        navigateToAnnouncementList() {
            uni.navigateTo({
                url: '/pages/announcement/list/index'
            });
        }
    }
}
</script>

<style>
.container {
    background: #fff;
    display: flex;
    flex-direction: column;
}

/* 固定标题样式 */
.fixed-title {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 180rpx;
    line-height: 80rpx;
    text-align: center;
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    background-color: #fff;
    z-index: 999;
    display: flex;
    padding: 0 30rpx;
}

.city {
    font-size: 24rpx;
    color: #666;
    margin-right: 10rpx;
}

.title {
    margin-top: 100rpx;
    position: absolute;
    left: 0;
    right: 0;
}

.content-wrapper {
    margin-top: 80rpx;
    background: #fff;
    flex: 1;
    overflow: hidden;
}

.search {
    padding: 0 20rpx;
    display: flex;
    align-items: center;
}

:deep().uni-searchbar__box {
    box-shadow: 0 4rpx 0 rgba(105, 104, 104, 0.1);
    background: #fff;
}

.uni-searchbar {
    width: 600rpx;
}

.banner {
    margin-top: 20rpx;
    padding: 0 20rpx;
}

.banner-img {
    width: 100%;
    height: 100%;
    border-radius: 16rpx;
}

.category-nav {
    width: 700rpx;
    margin-top: 20rpx;
    overflow: hidden;
    margin-left: 20rpx;
}

.category-swiper {
    width: 100%;
    height: 240rpx;
}

.category-scroll-container {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 20rpx;
    white-space: nowrap;
    width: 100%;
}

.category-grid {
    display: flex;
    flex-direction: row;
    padding: 20rpx 0;
}

.category-page {
    width: 676rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    flex-shrink: 0;
}

.category-row {
    display: flex;
    gap: 16rpx;
    flex-shrink: 0;
}

.category-item {
    width: 100rpx;
    padding: 10rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    border-radius: 8rpx;
    flex-shrink: 0;
}

.category-icon {
    width: 72rpx;
    height: 72rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.icon-img {
    width: 72rpx;
    height: 72rpx;
}

.category-text {
    font-size: 26rpx;
    color: #333;
    margin-top: 8rpx;
}

.notification-bar {
    padding: 20rpx;
}

.notification-bar-bg {
    padding: 20rpx;
    display: flex;
    flex-direction: row;
    background: #F9F9F9;
    border-radius: 16rpx;
    align-items: center;
}

.notification-left-img {
    border-right: 1px solid #DDDDDD;
    padding: 0 20rpx;
}

.notification-icon-img {
    width: 93rpx;
    height: 93rpx;
}

.notification-text {
    font-size: 24rpx;
    color: #333;
    margin-left: 20rpx;
    display: -webkit-box;
    line-height: 42rpx;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    text-overflow: ellipsis;
    word-wrap: break-word;
}

.indicator-dots {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10rpx 0;
}

.indicator-dot {
    width: 16rpx;
    height: 16rpx;
    border-radius: 50%;
    background-color: #e0e0e0;
    margin: 0 8rpx;
    transition: all 0.3s;
}

.indicator-dot.active {
    background-color: pink;
    width: 28rpx;
    border-radius: 8rpx;
}

.category-list {
    margin-top: 20rpx;
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding: 0 20rpx;
}

.tab-container {
    display: flex;
}

.tab-item {
    padding: 20rpx 0;
    font-size: 28rpx;
    color: #666;
    margin-right: 60rpx;
    position: relative;
    box-sizing: border-box;
}

.active {
    color: #333;
    font-weight: bold;
    font-size: 32rpx;
}

.content-scroll-container {
    min-height: 320rpx;
    flex: 1;
    overflow-y: auto;
}

.content-container {
    padding: 20rpx;
}

.list-item {
    display: flex;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #eee;
}

.list-item:last-child {
    border-bottom: none;
}

.item-avatar {
    width: 208rpx;
    height: 171rpx;
    border-radius: 10rpx;
    overflow: hidden;
    margin-right: 20rpx;
}

.avatar-img {
    width: 100%;
    height: 100%;
    border-radius: 10rpx;
}

.item-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.item-header {
    display: flex;
    align-items: center;
}

.item-name {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.item-description {
    margin: 10rpx 0;
}

.description-text {
    font-size: 26rpx;
    color: #666;
    line-height: 1.5;
}

.item-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10rpx;
}

.tag-item {
    padding: 6rpx 12rpx;
    background-color: #333333;
    color: white;
    border-radius: 20rpx;
    font-size: 22rpx;
}

.no-data {
    width: 190rpx;
    height: 160rpx;
    margin: 100rpx auto;
}

.no-data image {
    width: 100%;
    height: 100%;
}
</style>