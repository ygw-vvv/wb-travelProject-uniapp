<template>
  <view class="message-file">
    <long-press-menu :items="menuItems" @select="$emit('select', $event)">
      <view class="file-box">
        <view class="file-info">
          <uni-link class="file-name" :text="contentData.name" showUnderLine="true" color="#007BFF" :href="contentData.url"></uni-link>
          <view class="file-size">{{ fileSize }}</view>
        </view>
        <view class="file-icon iconfont icon-file"></view>
        <loading v-if="sending"></loading>
      </view>
    </long-press-menu>
  </view>
</template>
<script>
export default {
  name: 'MessageFile',
  props: {
    menuItems: Array,
    contentData: Object,
    fileSize: String,
    sending: Boolean,
    isMine: Boolean
  }
}
</script>
<style scoped lang="scss">
.message-file {
  display: flex;
  flex-wrap: nowrap;
  flex-direction: row;
  align-items: center;
  cursor: pointer;
}
.message-file .file-box {
  position: relative;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  min-height: 60px;
  border-radius: 4px;
  padding: 10px 15px;
  box-shadow: $im-box-shadow-dark;
}
.message-file .file-info {
  flex: 1;
  height: 100%;
  text-align: left;
  font-size: 14px;
  width: 300rpx;
}
.message-file .file-name {
  font-weight: 600;
  margin-bottom: 15px;
  word-break: break-all;
}
.message-file .file-icon {
  font-size: 80rpx;
  color: #d42e07;
}
.message-file .send-fail {
  color: #e60c0c;
  font-size: 50rpx;
  cursor: pointer;
  margin: 0 20rpx;
}
</style>