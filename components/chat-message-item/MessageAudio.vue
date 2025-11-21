<template>
  <long-press-menu :items="menuItems" @select="$emit('select', $event)">
    <view :class="['message-audio', 'message-text', isMine ? 'mine' : '']" @click="$emit('play')">
      <text class="iconfont icon-voice-play"></text>
      <text class="chat-audio-text">{{ contentData.duration + '"' }}</text>
      <text v-if="audioPlayState == 'PAUSE'" class="iconfont icon-play"></text>
      <text v-if="audioPlayState == 'PLAYING'" class="iconfont icon-pause"></text>
    </view>
  </long-press-menu>
</template>
<script>
export default {
  name: 'MessageAudio',
  props: {
    menuItems: Array,
    contentData: Object,
    audioPlayState: String,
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
.message-audio {
  display: flex;
  align-items: center;
}
.message-audio .chat-audio-text {
  padding-right: 8px;
}
.message-audio .icon-voice-play {
  font-size: 18px;
  padding-right: 8px;
}
.message-audio.mine {
  flex-direction: row-reverse;
}
.message-audio.mine .chat-audio-text {
  padding-right: 0;
  padding-left: 8px;
}
.message-audio.mine .icon-voice-play {
  transform: rotateY(180deg);
}
</style>