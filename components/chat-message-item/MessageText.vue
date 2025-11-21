<template>
  <view>
    <long-press-menu :items="menuItems" @select="$emit('select', $event)">
      <up-parse v-if="$url.containUrl(msgInfo.content)&&!$emo.containEmoji(msgInfo.content)" :class="['message-text', isMine ? 'mine' : '']" :showImgMenu="false" :content="nodesText"></up-parse>
      <rich-text v-else :class="['message-text', isMine ? 'mine' : '']" :nodes="nodesText"></rich-text>
    </long-press-menu>
  </view>
</template>
<script>
export default {
  name: 'MessageText',
  props: {
    menuItems: Array,
    nodesText: [String, Array],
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
</style>