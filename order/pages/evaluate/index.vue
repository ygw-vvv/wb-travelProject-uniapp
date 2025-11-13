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
        <scroll-view class="order-list" scroll-y>
            <view v-for="(order, index) in filteredOrderList" :key="index" class="order-item">
                <view class="order-header">
                    <text class="order-title">订单编号：{{ order.orderCode || '暂无' }}</text>
                    <text class="order-status" :class="getStatusClass(order.status)">
                        {{ order.status }}
                    </text>
                </view>
                <view class="order-info">
                    <text class="info-label">订单日期：</text>
                    <text class="info-value">{{ order.date }}</text>
                </view>
                <view class="order-info">
                    <text class="info-label">订单金额：</text>
                    <text class="info-value">¥{{ order.amount }}</text>
                </view>

                <view class="order-info">
                    <text class="info-label">目的地：</text>
                    <text class="info-value">{{ order.destination }}</text>
                </view>
            </view>

            <!-- 空状态 -->
            <view v-if="filteredOrderList.length === 0" class="empty-state">
                <text class="empty-text">暂无订单</text>
            </view>
        </scroll-view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            activeTab: 0,
            tabs: [
                { name: '全部', status: 0 },
                { name: '待评价', status: 1 },
                { name: '已评价', status: 2 }
            ],
            orderList: [
                {
                    orderCode: "12345678",
                    destination: '目的地名称1',
                    date: '2025/11/07',
                    amount: 199,
                    status: '待评价'
                },
                {
                    orderCode: "12345680",
                    destination: '目的地名称3',
                    date: '2025/10/28',
                    amount: 399,
                    status: '已评价'
                }
            ]
        }
    },
    computed: {
        filteredOrderList() {
            if (this.activeTab === 0) {
                // 全部订单
                return this.orderList;
            } else {
                // 根据tab筛选订单
                const statusMap = {
                    1: '待评价',
                    2: '已评价'
                };

                if (this.activeTab === 1) {
                    return this.orderList.filter(order => order.status === '待评价');
                } else if (this.activeTab === 2) {
                    return this.orderList.filter(order => order.status === '已评价');
                }

                return [];
            }
        }
    },
    methods: {
        switchTab(index) {
            this.activeTab = index;
        },
        getStatusClass(status) {
            switch (status) {
                case '待评价':
                    return 'status-pending-eval';
                case '已评价':
                    return 'status-evaluated';
                default:
                    return '';
            }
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
    font-size: 32rpx;
    color: #333;
    font-weight: bold;
    font-family: Microsoft YaHei;
}

.order-status {
    padding: 8rpx 16rpx;
    border-radius: 12rpx;
    font-size: 24rpx;
    border-radius: 0rpx 20rpx 0rpx 20rpx;
    text-align: center;
    line-height: 60rpx;
    position: absolute;
    top: 0;
    right: 0;
    width: 150rpx;
    height: 60rpx;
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
</style>