<template>
  <view class="message-extend-service-card">
    <view class="order-card">
      <view class="order-info">
        <view class="order-info-item">订单号：{{ contentData.orderNo }}</view>
        <view class="order-info-item">续费时长：{{ contentData.extendHours }}小时</view>
        <view class="order-info-item">续费金额：¥{{ toYuan(contentData.extendFee) }}</view>
        <view class="order-info-item">状态：{{ statusText }}</view>
      </view>
      <view class="order-contact" v-if="isOwnerOfOrder">
        <view class="order-contact-item" @click="$emit('payExtendService', contentData)">续费支付</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'MessageExtendServiceCard',
  props: {
    msgInfo: Object,
    isOwnerOfOrder: Boolean
  },
  computed: {
    contentData() {
      return JSON.parse(this.msgInfo.content)
    },
    statusText() {
      const s = this.contentData.status
      if (s === 'PENDING') return '待支付'
      if (s === 'ACCEPTED') return '可支付'
      if (s === 'REJECTED') return '已拒绝'
      return '已生成'
    }
  },
  methods: {
    toYuan(val) {
      if (!val) return '0.00'
      return (Number(val) / 100).toFixed(2)
    }
  }
}
</script>
<style scoped lang="scss">
.order-card {
  width: 520rpx;
  background: #FFFFFF;
  box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
  border-radius: 20rpx;
  padding: 20rpx;
}
.order-info {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
.order-info-item {
  width: 48%;
  font-size: 28rpx;
  padding: 10rpx 0;
	word-break: break-all;

  color: #333333;
}
.order-contact {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  margin-top: 20rpx;
}
.order-contact-item {
  width: 160rpx;
  height: 60rpx;
  background: #333333;
  border-radius: 30rpx;
  color: #fff;
  line-height: 60rpx;
  text-align: center;
}
</style>
