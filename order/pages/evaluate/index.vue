<template>
    <view class="order-page">
        <!-- Tab栏 -->
        <view class="tab-bar">
            <view class="tab-item" v-for="(tab, index) in tabs" :key="index" :class="{ active: activeTab === index }"
                @click="switchTab(index)">
                {{ tab.name }}
            </view>
        </view>

        <!-- 订单列表 -->
        <scroll-view class="order-list" scroll-y @scrolltolower="onReachBottom" :refresher-enabled="true"
            :refresher-triggered="refreshing" @refresherrefresh="onPullDownRefresh">
            <view v-for="(order, index) in orderList" :key="index" class="order-item" @click="navigateToDetail(order)">
                <view class="order-header">
                    <text class="order-title">订单编号：{{ order.orderNo || '暂无' }}</text>
                    <text class="order-status" :class="getStatusClass(order.isComment)">
                        {{ order.isComment == 1 ? '已评价' : '待评价' }}
                    </text>
                </view>
                <view class="order-info">
                    <text class="info-label">订单日期：</text>
                    <text class="info-value">{{ formatTime(order.createTime) }}</text>
                </view>

                <view class="order-info">
                    <text class="info-label">订单金额：</text>
                    <text class="info-value">¥{{ order.price / 100 }}</text>
                </view>

                <view class="order-info">
                    <text class="info-label">打赏金额：</text>
                    <text class="info-value">¥{{ order.refundAmount / 100 }}</text>
                </view>


                <view class="order-info">
                    <text class="info-label">车费：</text>
                    <text class="info-value">¥{{ order.fare / 100 }}</text>
                </view>

                <view class="order-info">
                    <text class="info-label">目的地：</text>
                    <text class="info-value">{{ order.destination }}</text>
                </view>
            </view>
                <image class="loading-icon" src="/static/icon/loading_icon.gif" />
            <!-- 加载更多提示 -->
            <view class="loading-more" v-if="orderList.length > 0">
                <text v-if="loadingMore">
                    <image class="loading-icon" src="/static/icon/loading_icon.gif" />
                    <view class="loading-text">
                        正在加载更多...
                    </view>
                </text>
                <text v-else-if="noMoreData">没有更多数据了</text>
                <text v-else>上拉加载更多</text>
            </view>

            <!-- 空状态 -->
            <view v-if="orderList.length === 0 && !loadingMore" class="empty-state">
                <text class="empty-text">暂无订单</text>
            </view>
        </scroll-view>
    </view>
</template>

<script>
import { formatDateTime } from '@/common/date.js'
export default {
    data() {
        return {
            activeTab: 0,
            tabs: [
                { name: '全部', status: null },
                { name: '待评价', status: 0 },
                { name: '已评价', status: 1 }
            ],
            orderList: [],
            pageNum: 1,
            pageSize: 10,
            total: 0,
            refreshing: false, // 下拉刷新状态
            loadingMore: false, // 上拉加载状态
            noMoreData: false // 是否没有更多数据
        }
    },
    onLoad(options) {
        this.getEvaluateList()
    },
    methods: {

        // 时间格式化
        formatTime(time) {
            if (!time) return '暂无';
            return formatDateTime(time);
        },

        // 获取评价列表
        getEvaluateList(isRefresh = false) {
            const currentPage = isRefresh ? 1 : this.pageNum;

            // 设置加载状态
            if (isRefresh) {
                this.refreshing = true;
            } else {
                this.loadingMore = true;
            }

            const requestData = {
                pageNum: currentPage,
                pageSize: this.pageSize
            };

            if (this.tabs[this.activeTab].status !== null) {
                requestData.isComment = this.tabs[this.activeTab].status;
            }

            this.$http({
                url: '/order/my/complete/list',
                method: 'GET',
                data: requestData
            }).then(res => {
                if (isRefresh) {
                    this.refreshing = false;
                } else {
                    this.loadingMore = false;
                }

                if (res) {
                    console.log('评价列表', res)
                    if (isRefresh) {
                        this.orderList = res.rows || [];
                        this.noMoreData = false;
                    } else {
                        // 加载更多时追加数据
                        this.orderList = [...this.orderList, ...(res.rows || [])];
                    }

                    this.total = res.total || 0;
                    this.pageNum = currentPage;
                    if (this.orderList.length >= this.total) {
                        this.noMoreData = true;
                    }
                } else {
                    uni.showToast({
                        title: res.message || '查询评价失败',
                        icon: 'none'
                    });
                }
            }).catch(err => {
                if (isRefresh) {
                    this.refreshing = false;
                } else {
                    this.loadingMore = false;
                }
                uni.showToast({
                    title: '网络请求异常',
                    icon: 'none'
                });
            })
        },

        // 下拉刷新
        onPullDownRefresh() {
            this.getEvaluateList(true);
        },

        // 上拉加载更多
        onReachBottom() {
            if (this.noMoreData || this.loadingMore) {
                return;
            }
            this.pageNum++;
            this.getEvaluateList();
        },

        switchTab(index) {
            this.activeTab = index;
            this.pageNum = 1;
            this.noMoreData = false;
            this.orderList = []; // 清空当前列表
            this.getEvaluateList(true);
        },

        getStatusClass(status) {
            const statusValue = typeof status === 'number' ? status : parseInt(status);
            switch (statusValue) {
                case 0:
                    return 'status-pending-eval';
                case 1:
                    return 'status-evaluated';
                default:
                    return '';
            }
        },

        navigateToDetail(order) {
            console.log(order);
            uni.navigateTo({
                url: '/order/pages/evaluate/detailed?orderNo=' + order.orderNo + '&status=' + order.isComment + '&guideId=' + order.guideId + '&order=' + JSON.stringify(order)
            });
        }
    }
}
</script>

<style>
.order-page {
    background-color: #f8f8f8;
    min-height: 100vh;
}

.tab-bar {
    display: flex;
    background-color: #fff;
    border-bottom: 1rpx solid #eee;
    padding: 20rpx 20rpx;
}

.tab-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #666;
    margin: 0 10rpx;
    border-radius: 40rpx;
    line-height: 60rpx;
    width: 120rpx;
    height: 60rpx;
}

.tab-item.active {
    color: #fff;
    font-weight: bold;
    width: 120rpx;
    height: 60rpx;
    background: #333333;
    border-radius: 40rpx;
    line-height: 60rpx;
    margin: 0 auto;
}

.order-list {
    min-height: calc(100vh - 120rpx);
}

.order-item {
    background-color: white;
    margin: 20rpx;
    padding: 30rpx;
    border-radius: 20rpx;
    position: relative;
}

.order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
}

.order-title {
    font-size: 28rpx;
    color: #333;
    font-weight: bold;
    font-family: Microsoft YaHei;
    padding: 5rpx 13rpx;
}

.order-status {
    padding: 8rpx 16rpx;
    border-radius: 12rpx;
    font-size: 24rpx;
    border-radius: 0rpx 20rpx 0rpx 20rpx;
    text-align: center;
    line-height: 40rpx;
    position: absolute;
    top: 0;
    right: 0;
    width: 80rpx;
    height: 40rpx;
}

.status-unpaid {
    background-color: #EB545E;
    color: #fff;
}

.status-processing {
    background-color: #14AD79;
    color: #fff;
}

.status-completed {
    background-color: #EEEEEE;
    color: #333333;
}

.status-cancelled {
    background-color: #EEEEEE;
    color: #333333;
}

.status-pending-eval {
    background-color: #EB545E;
    color: #fff;
}

.status-evaluated {
    background-color: #EEEEEE;
    color: #333;
}

.order-info {
    display: flex;
    margin-bottom: 10rpx;
}

.info-label {
    color: #999;
    font-size: 26rpx;
}

.info-value {
    color: #333;
    font-size: 26rpx;
}

.empty-state {
    text-align: center;
    padding: 100rpx 0;
}

.empty-text {
    color: #999;
    font-size: 28rpx;
}

.loading-more {
    text-align: center;
    padding: 20rpx;
    color: #999;
    font-size: 26rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.loading-icon {
    width: 332rpx;
    height: 332rpx;
    margin-bottom: 10rpx;
}

.loading-text {
    font-size: 26rpx;
}
</style>