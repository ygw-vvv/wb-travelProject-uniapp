<template>
  <view class="message-tip">
    <view class="reward-prompt-card">
      <image class="reward-avatar" :src="contentData.wizardAvatar" mode="aspectFill"></image>
      <view class="reward-info">
        <view class="reward-title">订单已完成，请对向导打赏</view>
        <view class="reward-wizard">{{ contentData.wizardName || '向导' }}</view>
        <button class="reward-btn" :disabled="!isOwnerOfOrder" @click="$emit('reward', msgInfo)">给TA打赏</button>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'MessageRewardPromptCard',
  props: {
    msgInfo: Object,
    isOwnerOfOrder: {
      type: Boolean,
      default: false
    }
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
.reward-prompt-card {
  background: #FFFFFF;
  box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
  border-radius: 20rpx;
  padding: 20rpx;
  display: flex;
  align-items: center;
}
.reward-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 10rpx;
  margin-right: 20rpx;
}
.reward-info {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}
.reward-title {
  font-size: 28rpx;
  color: #333;
  font-weight: 600;
}
.reward-wizard {
  font-size: 24rpx;
  color: #666;
}
.reward-btn {
  width: 200rpx;
  height: 60rpx;
  line-height: 60rpx;
  background: #333;
  color: #fff;
  border-radius: 30rpx;
}
</style>