<template>
  <view class="message-order-modify-card">
    <view class="top">
      <text>123123</text>
    </view>
    <view class="order-card">
      <view class="order-info">
        <view class="order-info-item">订单号：{{ contentData.orderNo }}</view>
        <view class="order-info-item" v-if="contentData.oldPrice">原金额：{{ (contentData.oldPrice / 100).toFixed(2) }}
        </view>
        <view class="order-info-item" v-if="contentData.newPrice">新金额：{{ (contentData.newPrice / 100).toFixed(2) }}
        </view>
        <view class="order-info-item" v-if="contentData.oldServiceTime">原时长：{{ contentData.oldServiceTime }}分钟</view>
        <view class="order-info-item" v-if="contentData.newServiceTime">新时长：{{ contentData.newServiceTime }}分钟</view>
        <view class="order-info-item" v-if="contentData.reason">原因：{{ contentData.reason }}</view>
      </view>
      <view class="order-contact">
        <view class="order-contact-item" @click="$emit('approve', contentData.modifyId)">确认</view>
        <view class="order-contact-item" @click="$emit('reject', contentData.modifyId)">拒绝</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'MessageOrderModifyCard',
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
  width: 520rpx;
  background: #FFFFFF;
  box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
  border-radius: 20rpx;
  padding: 20rpx;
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