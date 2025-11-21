<template>
  <view class="message-image">
    <long-press-menu :items="menuItems" @select="$emit('select', $event)">
      <view class="image-box">
        <image class="send-image" :style="imageStyle" mode="aspectFill" :src="contentData.thumbUrl" lazy-load="true" @click.stop="$emit('preview')"></image>
        <loading v-if="sending"></loading>
      </view>
    </long-press-menu>
  </view>
</template>
<script>
export default {
  name: 'MessageImage',
  props: {
    menuItems: Array,
    contentData: Object,
    imageStyle: String,
    sending: Boolean,
    isMine: Boolean
  }
}
</script>
<style scoped lang="scss">
.message-image {
  display: flex;
  flex-wrap: nowrap;
  flex-direction: row;
  align-items: center;
}
.message-image .image-box {
  position: relative;
}
.message-image .send-image {
  cursor: pointer;
  border-radius: 10rpx;
  background: $im-bg;
  border: 6rpx solid $im-color-primary-light-5;
}
.message-image .send-fail {
  color: $im-color-danger;
  font-size: $im-font-size;
  cursor: pointer;
  margin: 0 20px;
}
</style>