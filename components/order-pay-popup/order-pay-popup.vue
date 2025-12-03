<template>
  <view>
    <uni-popup ref="payMethodPopup" type="bottom">
      <view class="pay-method-popup">
        <view class="popup-header">
          <text class="header-title">选择支付方式</text>
          <view class="close-btn" @click="closePayMethodPopup">
            <image src="/static/icon/close.png" mode="aspectFill" class="close-icon"></image>
          </view>
        </view>

        <!-- 需要支付的金额 -->
        <view class="balance-info">
          <text>当前需要支付金额：¥{{ paymentAmount }}</text>
        </view>

        <view class="pay-method-list">
          <view class="pay-method-item" :class="{ active: selectedPayMethod == '3' }" @click="selectPayMethod('3')">
            <view class="method-info">
              <image src="/static/icon/pay.png" mode="aspectFill" class="method-icon"></image>
              <view class="method-text">
                <text class="method-name">余额支付</text>
                <text class="method-desc">可用余额 ¥{{ balance / 100 }}</text>
              </view>                                                               
            </view>
            <view class="radio" :class="{ checked: selectedPayMethod == '3' }"></view>
          </view>

          <view class="pay-method-item" :class="{ active: selectedPayMethod == '2' }" @click="selectPayMethod('2')">
            <view class="method-info">
              <image src="/static/icon/pay-wechat.png" mode="aspectFill" class="method-icon"></image>
              <view class="method-text">
                <text class="method-name">微信支付</text>
                <!-- <text class="method-desc">微信支付</text> -->
              </view>
            </view>
            <view class="radio" :class="{ checked: selectedPayMethod === '2' }"></view>
          </view>
        </view>

        <view class="popup-footer">
          <button class="confirm-btn" @click="confirmPayMethod">确定</button>
        </view>
      </view>
    </uni-popup>

    <!-- 删除密码输入弹窗 -->
  </view>
</template>

<script>
export default {
  name: 'OrderPayPopup',
  props: {
    orderType: { type: String, default: 'SERVICE' },
    amount: { type: [Number, String], default: '' },
    paymentAmount: { type: [Number, String], default: '' },
    hasPayPassword: { type: Boolean, default: false },
    extendHours: { type: [Number, String], default: '' }
  },
  emits: ['paid'],
  
  data() {
    return {
      selectedPayMethod: '',
      orderOn: ''
      // 删除 payPassword 和 isPasswordFocus
    }
  },
  computed: {
    balance() {
      return this.userStore.userInfo.balance;
    }
  },
  methods: {
    open(orderOn) {
      this.orderOn = orderOn;
      this.userStore.loadUser();
      this.$refs.payMethodPopup.open()
    },
    closePayMethodPopup() {
      this.$refs.payMethodPopup.close()
      this.selectedPayMethod = ''
    },
    selectPayMethod(method) {
      this.selectedPayMethod = method
    },
    confirmPayMethod() {
      if (!this.selectedPayMethod) {
        uni.showToast({ title: '请选择支付方式', icon: 'none' })
        return
      }

      // 直接根据选择的支付方式进行支付
      if (this.selectedPayMethod === '3') {
        // 余额支付
        if (Number(this.balance) < Number(this.amount)) {
          uni.showToast({ title: '余额不足，请选择其他支付方式', icon: 'none' })
          return
        }
        this.balancePay()
      } else if (this.selectedPayMethod === '2') {
        // 汇付天下支付
        this.huifuPay()
      }
    },

    // 删除 showPasswordPopup 和 closePasswordPopup 方法

    // 修改 confirmPayPassword 方法为直接调用支付
    // confirmPayPassword() {
    //   if (!this.payPassword) {
    //     uni.showToast({ title: '请输入支付密码', icon: 'none' })
    //     return
    //   }
    //   this.balancePay()
    // },

    balancePay() {
      uni.showLoading({ title: '支付中...' })
      const isReward = this.orderType === 'REWARD'
      const req = isReward ? {
        url: '/order/reward',
        method: 'POST',
        data: {
          orderOn: this.orderOn,
          amount: Number(this.amount) || 0,
          payType: this.selectedPayMethod
          // 删除 password 字段
        }
      } : {
        url: '/order/pay',
        method: 'POST',
        data: {
          orderOn: this.orderOn,
          payType: this.selectedPayMethod,
          orderType: this.orderType,
          extendHours: this.orderType === 'RENEWAL' ? Number(this.extendHours) || undefined : undefined
          // 删除 password 字段
        }
      }
      this.$http(req).then(res => {
        uni.hideLoading()
        if (res.success) {
          // 不再关闭密码弹窗
          uni.showToast({ title: '支付成功', icon: 'success' })
          this.$emit('paid', { orderOn: this.orderOn, payType: this.selectedPayMethod, orderType: this.orderType });
          this.closePayMethodPopup()
        } else {
          uni.showToast({ title: res.message || '支付失败', icon: 'none' })
        }
      }).catch(err => {
        uni.hideLoading()
        uni.showToast({ title: err, icon: 'none' })
      })
    },
    huifuPay() {
      uni.showLoading({ title: '正在加载，请稍后...' })
      const isReward = this.orderType === 'REWARD'
      const req = isReward ? {
        url: '/payment/huifu/wechat/miniPay',
        method: 'POST',
        data: {
          orderId: null,
          orderNo: this.orderOn,
          amount: Number(this.amount) || 0,
          subject: "订单支付",
          body: "订单支付",
          openId: uni.getStorageSync('openId') || "",
          userId: null,
          expireTime: 30,
          attach: "订单支付"
        }
      } : {
        url: '/payment/huifu/wechat/miniPay',
        method: 'POST',
        data: {
          orderId: null,
          orderNo: this.orderOn,
          amount: Number(this.amount) || 0,
          subject: "订单支付",
          body: "订单支付",
          openId: uni.getStorageSync('openId') || "",
          userId: null,
          expireTime: 30,
          attach: "订单支付"
        }
      }
      
      // 先创建支付订单
      this.$http(req).then(res => {
        uni.hideLoading()
          console.log('支付订单创建成功，调起支付', res)
          const payInfo = res.miniPayInfo
          uni.requestPayment({
            appId: payInfo.appId,
            timeStamp: payInfo.timeStamp,
            nonceStr: payInfo.nonceStr,
            package: payInfo.packageValue,
            signType: payInfo.signType,
            paySign: payInfo.paySign,
            success: () => {
              this.$emit('paid', { orderOn: this.orderOn, payType: this.selectedPayMethod, orderType: this.orderType })
              this.closePayMethodPopup()
            },
            fail: (err) => {
              console.error('支付失败', err)
              uni.showToast({ title: '支付已取消', icon: 'none' })
            }
          })
      }).catch(err => {
        uni.hideLoading()
        uni.showToast({ title: '支付调起失败', icon: 'none' })
        console.error('支付请求失败', err)
      })
    }
  }
}
</script>

<style scoped>
.pay-method-popup {
  padding: 20rpx;
  border-radius: 20rpx 20rpx 0 0;
  background-color: #fff;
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

.balance-info {
  padding: 20rpx;
  background-color: #f8f8f8;
  border-radius: 12rpx;
  margin: 20rpx 0;
  text-align: center;
  color: #666;
  font-size: 28rpx;
}

.pay-method-list {
  margin: 20rpx 0;
}

.pay-method-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 20rpx;
  border-bottom: 1rpx solid #eee;
}

.pay-method-item:last-child {
  border-bottom: none;
}

.pay-method-item.active {
  background-color: #f8f8f8;
}

.method-info {
  display: flex;
  align-items: center;
}

.method-icon {
  width: 50rpx;
  height: 50rpx;
  margin-right: 20rpx;
}

.method-text {
  display: flex;
  flex-direction: column;
}

.method-name {
  font-size: 30rpx;
  color: #333;
  margin-bottom: 10rpx;
}

.method-desc {
  font-size: 24rpx;
  color: #999;
}

.radio {
  width: 36rpx;
  height: 36rpx;
  border: 2rpx solid #ddd;
  border-radius: 50%;
  position: relative;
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

.password-popup {
  width: 80vw;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 20rpx;
}

.amount-info {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30rpx 0;
}

.amount-label {
  font-size: 28rpx;
  color: #666;
}

.amount-value {
  font-size: 36rpx;
  color: #E12727;
  font-weight: bold;
  margin-left: 10rpx;
}

.password-input-container {
  padding: 20rpx 0;
  margin: 20rpx 0;
}

.password-input {
  width: 550rpx;
  height: 80rpx;
  border: 1rpx solid #ddd;
  border-radius: 12rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
  text-align: center;
}
</style>
