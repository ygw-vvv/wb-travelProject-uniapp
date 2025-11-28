<template>
  <uni-popup ref="couponPopup" type="bottom">
    <view class="coupon-popup">
      <view class="popup-header">
        <text class="header-title">选择优惠券</text>
        <view class="close-btn" @click="close">
          <image src="/static/icon/close.png" mode="aspectFill" class="close-icon"></image>
        </view>
      </view>

      <scroll-view class="coupon-list" scroll-y="true" style="max-height: 600rpx;">
        <view class="coupon-item" v-for="(item, index) in coupons" :key="index" @click="select(item)">
          <view class="bg-box">
            <image class="coupon-bg" src="/static/image/coupon/coupon-coupon.png" />
          </view>
          <view class="coupon-content">
            <view class="coupon-content-left">
              <view class="coupon-content-left-top">
                <view class="coupon-price" v-if="item.discountRate">{{ `${item.discountRate}折` }}</view>
                <view class="coupon-price" v-else>{{ `￥${item.discountAmount / 100}` }}</view>
                <view class="coupon-desc">满{{ item.minAmount / 100 }}可用</view>
              </view>
            </view>
            <view class="coupon-content-right">
              <view class="coupon-name">{{ item.couponName }}</view>
              <view class="coupon-tag">{{ item.useScene === 1 ? '仅限下单使用' : '通用' }}</view>
              <view class="coupon-time" v-if="item.validityDays">{{ item.validityDays }}天</view>
              <view class="coupon-time" v-else>有效期{{ formatCouponTime(item.validStart).substring(0, 10) }} - {{
                formatCouponTime(item.validEnd).substring(0, 10) }}</view>
            </view>
          </view>
          <view class="radio" :class="{ checked: tempSelectedId === item.id }"></view>
        </view>

        <view class="coupon-item no-coupon" @click="select(null)">
          <view class="no-coupon-text">不使用优惠券</view>
          <view class="radio" :class="{ checked: tempSelectedId === null }"></view>
        </view>
      </scroll-view>

      <view class="popup-footer">
        <button class="confirm-btn" @click="confirm">确定</button>
      </view>
    </view>
  </uni-popup>
</template>

<script>
import { formatDateTime } from '@/common/date.js'
export default {
  name: 'CouponSelector',
  props: {
    coupons: { type: Array, default: () => [] },
    selectedId: { type: [Number, String, null], default: null }
  },
  emits: ['confirm'],
  data() {
    return { tempSelectedId: null }
  },
  methods: {
    open() {
      this.tempSelectedId = this.selectedId
      this.$refs.couponPopup.open()
    },
    close() {
      this.$refs.couponPopup.close()
    },
    select(item) {
      if (item) {
        this.tempSelectedId = item.id
      } else {
        this.tempSelectedId = null
      }
    },
    confirm() {
      this.$emit('confirm', this.tempSelectedId)
      this.close()
    },
    formatCouponTime(time) {
      if (!time) return ''
      return formatDateTime(time)
    }
  }
}
</script>

<style scoped>
.coupon-popup {
  padding: 20rpx;
  border-radius: 20rpx 20rpx 0 0;
  background-color: #fff;
  max-height: 80vh;
}

.popup-header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20rpx 0;
  position: relative;
}

.header-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.close-btn {
  position: absolute;
  right: 20rpx;
  width: 40rpx;
  height: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-icon {
  width: 28rpx;
  height: 28rpx;
}

.coupon-list {
  margin: 20rpx 0;
}

.coupon-item {
  width: 100%;
  height: 196rpx;
  position: relative;
  margin: 0 auto 30rpx;
  padding: 5rpx 10rpx 0 10rpx;
  border-bottom: 1rpx solid #eee;
}

.coupon-bg {
  width: 100%;
  height: 196rpx;
}

.coupon-content {
  position: absolute;
  z-index: 1;
  top: 0;
  display: flex;
  flex-direction: row;
  width: calc(100% - 20rpx);
}

.coupon-content-left {
  padding: 0 10rpx;
  margin-top: 14rpx;
}

.coupon-content-left-top {
  width: 150rpx;
  height: 176rpx;
  background: #FDEEEF;
  border-radius: 20rpx;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.coupon-price {
  color: #EB545E;
  font-size: 48rpx;
  font-weight: bold;
}

.coupon-desc {
  color: #999999;
  font-size: 26rpx;
}

.coupon-content-right {
  padding: 20rpx;
  margin-left: 20rpx;
}

.coupon-name {
  color: #333333;
  font-size: 30rpx;
}

.coupon-tag {
  width: 161rpx;
  color: #EB545E;
  font-size: 24rpx;
  font-weight: bold;
  border-radius: 15rpx;
  padding: 4rpx 8rpx;
  margin-top: 20rpx;
  border: 1px solid #EB545E;
  text-align: center;
}

.coupon-time {
  color: #999999;
  font-size: 26rpx;
  margin-top: 10rpx;
}

.radio {
  position: absolute;
  right: 30rpx;
  top: 50%;
  transform: translateY(-50%);
  width: 36rpx;
  height: 36rpx;
  border: 2rpx solid #ddd;
  border-radius: 50%;
}

.radio.checked {
  border-color: #333;
  background-color: #333;
}

.radio.checked::after {
  content: '';
  position: absolute;
  width: 16rpx;
  height: 16rpx;
  background-color: #fff;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.no-coupon {
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1rpx solid #eee;
  border-radius: 12rpx;
}

.no-coupon-text {
  font-size: 30rpx;
  color: #333;
}

.popup-footer {
  padding: 20rpx 0;
  margin-top: 20rpx;
}

.confirm-btn {
  width: 100%;
  height: 80rpx;
  background-color: #333;
  color: white;
  font-size: 32rpx;
  border-radius: 40rpx;
  border: none;
  line-height: 80rpx;
}
</style>
