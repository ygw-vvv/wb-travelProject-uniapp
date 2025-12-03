<template>
  <view>
    <loading :show="loading" :text="loadingText"></loading>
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
      loading: false,
      loadingText: '支付中...',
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

      // 统一调用支付接口
      this.handlePay()
    },

    handlePay() {
      // 余额支付前置校验
      if (this.selectedPayMethod === '3') {
        if (Number(this.balance) < Number(this.amount)) {
          uni.showToast({ title: '余额不足，请选择其他支付方式', icon: 'none' })
          return
        }
      }
      this.loading = true;
      this.loadingText = '支付中...';
      // 映射支付类型
      let payType = 'HUIFU'
      if (this.selectedPayMethod === '3') {
        payType = 'BALANCE'
      } else if (this.selectedPayMethod === '2') {
        payType = 'HUIFU'
      }

      const req = {
        url: '/order/payment/pay',
        method: 'POST',
        data: {
          orderNo: this.orderOn,
          orderType: this.orderType,
          payType: payType,
          amount: Number(this.amount) || 0,
          subject: "订单支付",
          openId: uni.getStorageSync('openId') || "",
          extra: {
            // 如果有额外参数可以在这里添加
            extendHours: this.orderType === 'RENEWAL' ? Number(this.extendHours) || undefined : undefined
          }
        }
      }
      this.loading = true;
      this.loadingText = '正在加载，请稍后...';
      this.$http(req).then(res => {
        this.loading = false;
        uni.showToast({ title: err, icon: 'none' })
        if (res.code === 200 && res.data && res.data.success) {
          const payData = res.data

          // 余额支付直接成功
          if (payType === 'BALANCE') {
             this.onPaySuccess(payType)
             return
          }

          // 微信/汇付支付需要调起小程序支付
          if (payData.data && payData.data.pay_info) {
             const payInfo = payData.data.pay_info
             // 适配 pay_info 结构，有些时候是 JSON 对象，有些时候可能是字符串
             const paymentParams = typeof payInfo === 'string' ? JSON.parse(payInfo) : payInfo

             uni.requestPayment({
               provider: 'wxpay',
               timeStamp: paymentParams.timeStamp || String(Date.now() / 1000),
               nonceStr: paymentParams.nonceStr,
               package: paymentParams.package || paymentParams.packageValue,
               signType: paymentParams.signType || 'RSA',
               paySign: paymentParams.paySign,
               success: () => {
                 this.onPaySuccess(payType)
               },
               fail: (err) => {
                 console.error('支付失败', err)
                 if (err.errMsg.indexOf('cancel') > -1) {
                   uni.showToast({ title: '支付已取消', icon: 'none' })
                 } else {
                   uni.showToast({ title: '支付失败', icon: 'none' })
                 }
               }
             })
          } else {
             // 可能是预支付成功但没有 pay_info (例如不需要前端拉起，或者数据结构不一致)
             // 检查是否有 prepay_id 等
             if (payData.data.prepay_id) {
                // 这里的逻辑已经在后端处理成 pay_info 了，如果还是没有，说明有问题
                uni.showToast({ title: '获取支付参数失败', icon: 'none' })
             } else {
                // 可能是其他情况，直接提示成功? 不，通常 WECHAT 必须拉起支付
                uni.showToast({ title: payData.msg || '支付发起失败', icon: 'none' })
             }
          }

        } else {
          uni.showToast({ title: res.msg || '支付请求失败', icon: 'none' })
        }
      }).catch(err => {
        this.loading = false;
        uni.showToast({ title: '支付调起失败', icon: 'none' })
      })
    },

    onPaySuccess(payType) {
       uni.showToast({ title: '支付成功', icon: 'success' })
       this.$emit('paid', {
         orderOn: this.orderOn,
         payType: this.selectedPayMethod, // 保持原来的 '2', '3' 格式回传，以免影响父组件逻辑
         orderType: this.orderType
       });
       this.closePayMethodPopup()
    },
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
