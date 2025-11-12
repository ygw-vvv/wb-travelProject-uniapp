<template>
  <view class="order-page">
    <!-- 订单列表 -->
    <scroll-view class="order-list" scroll-y>
      <view v-for="(order, index) in orderList" :key="index" class="order-item">
        <view class="order-header">
          <text class="order-title">{{ order.destination }}</text>
          <!-- <text class="order-status" :class="order.status === '进行中' ? 'status-processing' : 'status-completed'">
            {{ order.status }}
          </text> -->
        </view>
        <view class="order-info">
          <text class="info-label">订单日期：</text>
          <text class="info-value">{{ order.date }}</text>
        </view>
        <view class="order-info">
          <text class="info-label">订单金额：</text>
          <text class="info-value">¥{{ order.amount }}</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      orderList: [
        {
          destination: '目的地名称',
          date: '2025/11/07',
          amount: 199,
          status: '进行中'
        },
        {
          destination: '目的地名称',
          date: '2025/11/07',
          amount: 199,
          status: '已完成'
        }
      ]
    }
  }
}
</script>

<style>
.order-page {
  background-color: #f8f8f8;
}

.order-list {
  height: 100vh;
}

.order-item {
  background-color: white;
  margin: 20rpx;
  padding: 30rpx;
  border-radius: 16rpx;
  position: relative;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.order-title {
  width: 157rpx;
  height: 31rpx;
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  font-family: Microsoft YaHei;
}

.order-status {
  width: 150rpx;
  height: 60rpx;
  position: absolute;
  top: 0;
  right: 0;
  padding: 8rpx 16rpx;
  border-radius: 12rpx;
  font-size: 24rpx;
  border-radius: 0rpx 20rpx 0rpx 20rpx;
  text-align: center;
  line-height: 60rpx;
}

.status-processing {
  background-color: #333;
  color: #fff;
}

.status-completed {
  background-color: #EEEEEE;
  color: #333333;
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
</style>