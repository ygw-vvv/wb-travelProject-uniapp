<template>
    <view class="container">
        <!-- 固定标题栏 -->
        <view class="fixed-title">
            <view class="title">
                江语客
            </view>
        </view>

        <!-- 内容区域 -->
        <view class="content-wrapper">
            <!-- 搜索框 -->
            <view class="search">
                <uni-search-bar class="uni-mt-10" radius="12" placeholder="请输入搜索内容" clearButton="auto"
                    cancelButton="none" @confirm="handleSearch" background="#fff" />
            </view>

            <!-- banner -->
            <view class="banner">
                <swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="500" :circular="true"
                    style="border-radius: 16rpx; overflow: hidden;">
                    <swiper-item v-for="(item, index) in bannerList" :key="index">
                        <image :src="item.imageUrlReal" mode="aspectFill" class="banner-img"></image>
                    </swiper-item>
                </swiper>
            </view>

            <!-- 分类导航 -->
            <view class="category-nav">
                <scroll-view class="category-scroll-container" scroll-x="true" @scroll="onCategoryScroll"
                    :scroll-left="scrollLeft">
                    <view class="category-grid">
                        <view class="category-row" v-for="(row, rowIndex) in categoryRows" :key="rowIndex">
                            <view class="category-item" v-for="(item, index) in row" :key="index"
                                @click="goToCategory(item)">
                                <view class="category-icon">
                                    <image :src="item.icon" class="icon-img" mode="aspectFit"></image>
                                </view>
                                <text class="category-text">{{ item.name }}</text>
                            </view>
                        </view>
                    </view>
                </scroll-view>
                <!-- 指示器 -->
                <view class="indicator-dots" v-if="showIndicator">
                    <view class="indicator-dot" :class="{ 'active': currentIndex === index }"
                        v-for="(dot, index) in indicatorDots" :key="index" @click="scrollToIndicator(index)"></view>
                </view>
            </view>

            <!-- 通知栏 -->
            <view class="notification-bar">
                <view class="notification-bar-bg">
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
                    <view class="content-container">
                        <view class="list-item" v-for="(item, index) in currentItems" :key="index">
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
                                        {{ item.wizardType }}
                                    </view>
                                </view>
                            </view>
                        </view>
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
            currentIndex: 0,
            showIndicator: false,
            indicatorDots: [],
            bannerList: [],
            scrollLeft: 0,
            categoryItemWidth: 120,
            // 分类列表
            categoryList: [
                {
                    name: '景点向导',
                    icon: '/static/icon/entertainment.png'
                },
                {
                    name: '娱乐向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '美食向导',
                    icon: '/static/icon/delicacy.png'
                },
                {
                    name: '美食向导',
                    icon: '/static/icon/delicacy.png'
                },
                {
                    name: '美食向导',
                    icon: '/static/icon/delicacy.png'
                },
                {
                    name: '美食向导',
                    icon: '/static/icon/delicacy.png'
                },
                {
                    name: '美食向导',
                    icon: '/static/icon/delicacy.png'
                },
                {
                    name: '美食向导',
                    icon: '/static/icon/delicacy.png'
                },
                {
                    name: '娱乐向导',
                    icon: '/static/icon/entertainment.png'
                },
                {
                    name: '美食向导',
                    icon: '/static/icon/delicacy.png'
                },
                {
                    name: '娱乐向导',
                    icon: '/static/icon/entertainment.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
                {
                    name: '景点向导',
                    icon: '/static/icon/attraction.png'
                },
            ],
            // Tab数据
            tabs: [
                { name: '为你推荐' },
                { name: '排行榜' }
            ],
            activeTab: 0,
            // 推荐列表数据
            recommendList: [
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '景点向导'
                },
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '美食向导'
                },
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '娱乐向导'
                },
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '景点向导'
                }
            ],
            // 排行榜数据
            rankingList: [
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '景点向导'
                },
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '美食向导'
                },
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '娱乐向导'
                },
                {
                    avatar: '/static/test/1.jpg',
                    wizardName: '王小二',
                    description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                    wizardType: '景点向导'
                }
            ]
        }
    },
    computed: {
        categoryRows() {
            const rows = [[], []];
            this.categoryList.forEach((item, index) => {
                rows[index % 2].push(item);
            });
            return rows;
        },
        currentItems() {
            return this.activeTab === 0 ? this.recommendList : this.rankingList;
        }
    },
    mounted() {
        this.initIndicator();
        this.getBanner();
        this.getRecommend();
        this.$nextTick(() => {
            this.calculateCategoryWidth();
        });
    },
    methods: {
        getBanner() {
            console.log('获取banner数据', this.userStore.userInfo.id)
            this.$http({
                url: "/index/banner/list",
                method: "POST"
            }).then((res) => {
                this.bannerList = res
            })
        },
        getRecommend() {
            console.log('获取热门推荐向导', this.userStore.userInfo.id)
            this.$http({
                url: "/index/guide/list",
                method: "GET"
            }).then((res) => {
                this.recommendList = res
            })
        },
        handleSearch(value) {
            console.log(value)
        },
        onCategoryScroll(e) {
            const scrollLeft = e.detail.scrollLeft;
            this.currentIndex = Math.round(scrollLeft / (this.categoryItemWidth * 5));
        },
        initIndicator() {
            const dotCount = Math.ceil(this.categoryList.length / 5);
            this.indicatorDots = Array(dotCount).fill(0);
            this.showIndicator = dotCount > 1;
        },

        // 修复指示器点击功能
        scrollToIndicator(index) {
            this.currentIndex = index;
            this.scrollLeft = index * this.categoryItemWidth * 5;
        }, switchTab(index) {
            this.activeTab = index;
        },
        calculateCategoryWidth() {
            const query = uni.createSelectorQuery();
            query.select('.category-item').boundingClientRect();
            query.exec((res) => {
                if (res[0]) {
                    // 获取实际宽度并考虑margin
                    this.categoryItemWidth = res[0].width + 20;
                }
            });
        },


        goToCategory(item) {
            console.log('跳转到', item.name);
            let type = '';
            switch (item.name) {
                case '景点向导':
                    type = '1';
                    break;
                case '美食向导':
                    type = '2';
                    break;
                case '娱乐向导':
                    type = '3';
                    break;
                default:
                    type = 'other';
            }

            // 使用正确的路径格式
            uni.navigateTo({
                url: `/pages/guide/pages/guideDetails?title=${item.name}&type=${type}`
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
}

.title {
    margin-top: 100rpx;
}

.content-wrapper {
    margin-top: 80rpx;
    background: #fff;
    flex: 1;
    overflow: hidden;
}

.search {
    margin-top: 110rpx;
    padding: 0 20rpx;

}

:deep().uni-searchbar__box {
    box-shadow: 0 4rpx 0 rgba(105, 104, 104, 0.1);
    background: #fff;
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
    flex-direction: column;
    gap: 20rpx;
    padding: 20rpx 0;
}

.category-row {
    display: flex;
    gap: 20rpx;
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
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.icon-img {
    width: 80rpx;
    height: 80rpx;
}

.category-text {
    font-size: 24rpx;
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
}

.notification-left-img {
    height: 86rpx;
    border-right: 2px solid #DDDDDD;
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
    width: 12rpx;
    height: 12rpx;
    border-radius: 50%;
    background-color: #e0e0e0;
    margin: 0 8rpx;
    transition: background-color 0.3s;
}

.indicator-dot.active {
    background-color: pink;
    width: 24rpx;
    border-radius: 6rpx;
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
    text-align: center;
    font-size: 28rpx;
    color: #666;
    transition: all 0.3s;
    margin-right: 40rpx;
}

.tab-item.active {
    color: #333;
    font-weight: bold;
    font-size: 32rpx;
    position: relative;
}

.content-scroll-container {
    height: auto;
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
    background-color: #ff6b81;
    color: white;
    border-radius: 20rpx;
    font-size: 22rpx;
}
</style>