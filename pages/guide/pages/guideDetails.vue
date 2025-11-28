<template>
    <view class="container">
        <!-- 固定标题栏 -->
        <view class="fixed-title">
            <!-- 返回按钮 -->
            <view class="back-btn" @click="navigateBack">
                <image src="/static/icon/back.png" mode="aspectFill" class="back-icon"></image>
            </view>

            <view class="title">
                {{ pageTitle }}
            </view>
        </view>

        <!-- 内容区域 -->
        <view class="content-wrapper">
            <!-- 向导列表 -->
            <view class="guide-list-container">
                <scroll-view class="guide-scroll-container" scroll-y="true" @scrolltolower="onScrollToLower"
                    refresher-enabled="true" :refresher-triggered="refreshing" @refresherrefresh="onRefresh"
                    refresher-background="#f5f5f5">
                    <view class="guide-list">
                        <view class="guide-item" v-for="(item, index) in guideList" :key="index"
                            @click="handleClick(item)">
                            <view class="guide-avatar">
                                <image :src="item.img" mode="aspectFill" class="avatar-img"></image>
                            </view>
                            <view class="guide-content">
                                <view class="guide-header">
                                    <text class="guide-name">{{ item.wizardName }}</text>
                                </view>
                                <view class="guide-description">
                                    <text class="description-text">{{ item.description }}</text>
                                </view>
                                <view class="guide-actions">
                                    <view class="order-btn" :class="{ 'disabled': userInfo && userInfo.isWizard }"
                                        @click.stop="handleOrder(item)">
                                        立即下单
                                    </view>
                                </view>
                            </view>
                        </view>

                        <!-- 加载更多提示 -->
                        <view class="loading-more" v-if="loadingMore">
                            <text>加载中...</text>
                        </view>
                        <view class="loading-more" v-else-if="guideList.length <= 0">
                            <view class="no-data">
                                <image src="/static/icon/nodata.png"></image>
                            </view>
                            <view class="" style="margin-left: 20rpx;">
                                <text>没有更多数据了</text>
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
            pageTitle: '',
            guideList: [],
            loading: false,
            refreshing: false, // 下拉刷新状态
            loadingMore: false, // 上拉加载状态
            noMoreData: false, // 没有更多数据
            currentPage: 1, // 当前页码
            pageSize: 10, // 每页条数
            totalPages: 0, // 总页数
            typeId: null // 向导类型ID
        }
    },
    onLoad(options) {
        console.log('options:', options);
        // 获取传入的参数
        this.pageTitle = options.title || '景点向导';
        this.typeId = options.type;
        this.getGuideList(this.typeId, 1);
    },

    computed: {
        userInfo() {
            return this.userStore.userInfo;
        }
    },
    methods: {
        // 获取向导列表
        getGuideList(typeId, pageNum) {
            if (pageNum === 1) {
                this.guideList = [];
            }

            if (pageNum === 1) {
                this.refreshing = true;
            } else {
                this.loadingMore = true;
            }

            this.$http({
                url: "/index/wizard/classify",
                method: "GET",
                data: {
                    pageNum: pageNum,
                    pageSize: this.pageSize,
                    wizardType: typeId
                }
            }).then((res) => {
                this.totalPages = res.pages;

                if (pageNum === 1) {
                    this.guideList = res.records;
                    this.refreshing = false;
                } else {
                    this.guideList = this.guideList.concat(res.records);
                    this.loadingMore = false;
                }

                // 判断是否还有更多数据
                this.noMoreData = pageNum >= this.totalPages;

                if (res.records.length === 0) {
                    this.noMoreData = true;
                }
            }).catch(() => {
                this.refreshing = false;
                this.loadingMore = false;
                this.noMoreData = true;
            });
        },

        // 下拉刷新
        onRefresh() {
            if (this.refreshing) return;
            this.currentPage = 1;
            this.getGuideList(this.typeId, this.currentPage);
        },

        // 上拉加载更多
        onScrollToLower() {
            if (this.loadingMore || this.noMoreData || this.refreshing) return;

            this.currentPage++;
            this.getGuideList(this.typeId, this.currentPage);
        },

        handleSearch(value) {
            console.log('搜索:', value);
        },
        handleOrder(item) {
            if (this.userInfo && this.userInfo.isWizard) {
                uni.showToast({
                    title: '向导不能下单哦',
                    icon: 'none'
                });
                return;
            }

            console.log('下单:', item);
            uni.navigateTo({
                url: `/pages/guide/pages/appointment?guideId=${item.id}&name=${item.wizardName}`
            });
        },
        // 点击向导项
        handleClick(item) {
            console.log('点击:', item);
            uni.navigateTo({
                url: `/pages/guide/pages/guideHomepage?guideId=${item.id}&name=${item.wizardName}`
            });
        },
        // 返回上一页
        navigateBack() {
            uni.navigateBack({
                delta: 1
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
    align-items: center;
    justify-content: center;
}

.back-btn {
    position: absolute;
    left: 10rpx;
    top: 130rpx;
    transform: translateY(-50%);
    width: 80rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.back-icon {
    width: 18rpx;
    height: 31rpx;
}

.title {
    margin-top: 90rpx;
}

.content-wrapper {
    margin-top: 140rpx;
    background: #fff;
    flex: 1;
    overflow: hidden;
}


.guide-list-container {
    margin-top: 20rpx;
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding: 0 20rpx;
}

.guide-scroll-container {
    height: auto;
    flex: 1;
    overflow-y: auto;
}

.guide-list {
    padding: 20rpx 0;
}

.guide-item {
    display: flex;
    padding: 20rpx 0;
}

.guide-item:last-child {
    border-bottom: none;
}

.guide-avatar {
    width: 228rpx;
    height: 211rpx;
    border-radius: 20rpx;
    overflow: hidden;
    margin-right: 20rpx;
}

.avatar-img {
    width: 100%;
    height: 100%;
    border-radius: 10rpx;
}

.guide-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.guide-header {
    display: flex;
    align-items: center;
}

.guide-name {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.guide-description {
    margin: 10rpx 0;
}

.description-text {
    font-size: 26rpx;
    color: #666;
    line-height: 1.5;
}

.guide-actions {
    margin-top: 10rpx;
}

.order-btn {
    width: 180rpx;
    height: 60rpx;
    background-color: #333;
    color: white;
    border-radius: 30rpx;
    font-size: 24rpx;
    line-height: 60rpx;
    text-align: center;
}

/* 加载更多提示 */
.loading-more {
    text-align: center;
    padding: 20rpx 0;
    font-size: 28rpx;
    color: #999;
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

.order-btn.disabled {
    background-color: #ccc;
    color: #999;
    cursor: not-allowed;
}
</style>