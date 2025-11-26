<template>
  <view class="message-fare-info">
    <view class="fare-card">
      <view class="fare-header">
        <text class="fare-title">{{ isTaxiFee ? '车费信息' : '续费信息' }}</text>
        <text class="fare-status" :class="{'paid': fareData.paid}">{{ fareData.paid ? '已支付' : '待支付' }}</text>
      </view>
      
      <view class="fare-content">
        <view class="fare-item">
          <text class="fare-label">{{ isTaxiFee ? '车费金额' : '续费时长' }}</text>
          <text class="fare-value">{{ isTaxiFee ? `¥${(fareData.amount / 100).toFixed(2)}` : `${fareData.hours}小时` }}</text>
        </view>
        
        <view v-if="fareData.reason" class="fare-item">
          <text class="fare-label">说明</text>
          <text class="fare-value">{{ fareData.reason }}</text>
        </view>
      </view>
      
      <view v-if="!msgInfo.selfSend && !fareData.paid" class="fare-actions">
        <button 
          v-if="isTaxiFee" 
          class="pay-btn" 
          @click="$emit('pay', fareData)">
          支付车费
        </button>
        <button 
          v-else 
          class="pay-btn" 
          @click="$emit('renewal', fareData)">
          支付续费
        </button>
      </view>
      
      <view v-if="msgInfo.selfSend && !fareData.paid" class="fare-actions">
        <text class="reminder-text">等待对方支付</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'MessageFareInfo',
  props: {
    msgInfo: {
      type: Object,
      required: true
    },
    isMine: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    fareData() {
      try {
        return JSON.parse(this.msgInfo.content);
      } catch (e) {
        return {};
      }
    },
    isTaxiFee() {
      // 判断是否为车费信息（根据type字段）
      return this.fareData.type === 'taxi';
    }
  }
}
</script>

<style scoped lang="scss">
.message-fare-info {
  position: relative;
  margin-bottom: 22rpx;
  min-height: 80rpx;
}

.fare-card {
  width: 520rpx;
  background: #FFFFFF;
  box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
  border-radius: 20rpx;
  padding: 20rpx;
}

.fare-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  padding-bottom: 15rpx;
  border-bottom: 1rpx solid #eee;
}

.fare-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.fare-status {
  font-size: 24rpx;
  color: #E12727;
  
  &.paid {
    color: #07c160;
  }
}

.fare-content {
  margin-bottom: 20rpx;
}

.fare-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10rpx 0;
}

.fare-label {
  font-size: 28rpx;
  color: #666;
}

.fare-value {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
}

.fare-actions {
  display: flex;
  justify-content: center;
  align-items: center;
}

.pay-btn {
  width: 200rpx;
  height: 60rpx;
  background: #333;
  color: #fff;
  border-radius: 30rpx;
  font-size: 28rpx;
  border: none;
}

.reminder-text {
  font-size: 26rpx;
  color: #999;
}
</style>