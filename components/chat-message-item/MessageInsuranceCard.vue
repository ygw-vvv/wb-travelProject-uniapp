<template>
  <view class="message-tip">
    <view class="order-card">
      <view class="order-header">
        <view class="order-title">{{ contentData.action === 'ISSUE' ? '保险投保' : '保险退保' }}</view>
        <view class="order-status">{{ contentData.success ? '成功' : '失败' }}</view>
      </view>
      <view class="order-info">
        <view class="order-info-item">订单号：{{ contentData.orderNo }}</view>
        <view class="order-info-item" v-if="contentData.insuranceName">保险产品：{{ contentData.insuranceName }}</view>
        <view class="order-info-item" v-if="contentData.policyNo">保单号：{{ contentData.policyNo }}</view>
        <view class="order-info-item" v-if="contentData.detail">{{ contentData.success ? '备注' : '原因' }}：{{ contentData.detail }}</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'MessageInsuranceCard',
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
.order-card {
  margin-bottom: 20rpx;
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
  line-height: 40rpx;
}

.order-card {
  background: #FFFFFF;
  box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
  border-radius: 20rpx;
  padding: 20rpx;
}

.order-info-item {
  font-size: 28rpx;
  color: #333333;
  text-align: left;
  word-wrap: break-word;
  word-break: break-all;
}
</style>