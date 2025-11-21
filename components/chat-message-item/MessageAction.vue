<template>
  <long-press-menu :items="menuItems" @select="$emit('select', $event)">
    <view :class="['chat-realtime', 'message-text', isMine ? 'mine' : '']" @click="$emit('call')">
      <text v-if="msgInfo.type == $enums.MESSAGE_TYPE.ACT_RT_VOICE" class="iconfont icon-chat-voice"></text>
      <text v-if="msgInfo.type == $enums.MESSAGE_TYPE.ACT_RT_VIDEO" class="iconfont icon-chat-video"></text>
      <text>{{ msgInfo.content }}</text>
    </view>
  </long-press-menu>
</template>
<script>
export default {
  name: 'MessageAction',
  props: {
    menuItems: Array,
    msgInfo: Object,
    isMine: Boolean
  }
}
</script>
<style scoped lang="scss">
.message-text {
  position: relative;
  line-height: 1.6;
  margin-top: 10rpx;
  padding: 16rpx 24rpx;
  background-color: $im-bg;
  border-radius: 20rpx;
  color: $im-text-color;
  font-size: $im-font-size;
  text-align: left;
  display: block;
  word-break: break-word;
  white-space: pre-line;
}
.message-text:after {
  content: "";
  position: absolute;
  left: -20rpx;
  top: 26rpx;
  width: 6rpx;
  height: 6rpx;
  border-style: solid dashed dashed;
  border-color: $im-bg transparent transparent;
  overflow: hidden;
  border-width: 18rpx;
}
.message-text.mine {
  margin-left: 10px;
  background-color: $im-color-primary-light-2;
  color: #fff;
}
.message-text.mine:after {
  left: auto;
  right: -9px;
  border-top-color: $im-color-primary-light-2;
}
.chat-realtime {
  display: flex;
  align-items: center;
}
.chat-realtime .iconfont {
  font-size: 20px;
  padding-right: 8px;
}
.chat-realtime.mine {
  display: flex;
  flex-direction: row-reverse;
}
.chat-realtime.mine .iconfont {
  transform: rotateY(180deg);
}
</style>