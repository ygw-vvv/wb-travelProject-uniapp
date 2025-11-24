<template>
  <view>
    <view class="message-tip" style="text-align: center;">{{ msgInfo.sendNickName }}发送订单详情</view>
    <view class="order-card">
      <view class="order-header">
        <view class="order-title">{{ contentData.serviceName || '订单详情' }}</view>
        <view v-if="contentData.statusText" class="order-status">{{ contentData.statusText }}</view>
      </view>
      <view class="order-info">
        <view class="order-info-item">订单号：{{ contentData.orderNo }}</view>
        <view class="order-info-item">订单金额：{{ (contentData.price / 100).toFixed(2) }}</view>
        <view class="order-info-item">出发时间：{{ $date.formatDateTime(contentData.departTime).substr(0, 10) }}</view>
        <view class="order-info-item">目的地：{{ contentData.destination }}</view>
        <view class="order-info-item" v-if="contentData.serviceTime">服务时长：{{ contentData.serviceTime }}小时</view>
        <view class="order-info-item" v-if="contentData.wizardName">向导：{{ contentData.wizardName }}</view>
      </view>
      <!-- <view class="order-contact">
        <view class="order-contact-item" v-if="contentData.userPhone" @click="$emit('dial', contentData.userPhone)">客户电话
        </view>
        <view class="order-contact-item" v-if="contentData.wizardPhone" @click="$emit('dial', contentData.wizardPhone)">
          向导电话</view>
        <view class="order-contact-item" v-if="contentData.customerPhone"
          @click="$emit('dial', contentData.customerPhone)">客服电话</view>
      </view> -->
    </view>
  </view>
</template>
<script>
export default {
  name: 'MessageOrderCard',
  props: {
    msgInfo: Object
  },
  computed: {
    contentData() {
      return JSON.parse(this.msgInfo.content)
    }
  }
}
</script>
<style scoped lang="scss">
.message-tip {
  line-height: 60rpx;
  text-align: center;
  color: $im-text-color-lighter;
  font-size: $im-font-size-smaller-extra;
  padding: 10rpx;
}

.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.order-title {
  font-size: 30rpx;
  color: #333333;
  font-weight: bold;
}

.order-status {
  font-size: 24rpx;
  background: #333;
  border-radius: 35rpx 0rpx 35rpx 0rpx;
  padding: 10rpx 20rpx;
  color: #fff;
}

.order-card {
  background: #FFFFFF;
  box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.order-card .order-info {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.order-card .order-info-item {
  width: 48%;
  font-size: 28rpx;
  padding: 10rpx 0;
  color: #333333;
  word-wrap: break-word;
  word-break: break-all;
}

.order-card .order-contact {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  margin-top: 20rpx;
}

.order-card .order-contact-item {
  width: 160rpx;
  height: 60rpx;
  background: #333333;
  border-radius: 30rpx;
  color: #fff;
  line-height: 60rpx;
  text-align: center;
}
</style>