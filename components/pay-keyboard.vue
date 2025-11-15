<template>
  <view class="keyboard">
    <view class="row">
      <view class="key" @click="tap('1')">1</view>
      <view class="key" @click="tap('2')">2</view>
      <view class="key" @click="tap('3')">3</view>
    </view>
    <view class="row">
      <view class="key" @click="tap('4')">4</view>
      <view class="key" @click="tap('5')">5</view>
      <view class="key" @click="tap('6')">6</view>
    </view>
    <view class="row">
      <view class="key" @click="tap('7')">7</view>
      <view class="key" @click="tap('8')">8</view>
      <view class="key" @click="tap('9')">9</view>
    </view>
    <view class="row">
      <view class="key gray" @click="del">删除</view>
      <view class="key" @click="tap('0')">0</view>
      <view class="key gray" @click="confirm">确定</view>
    </view>
  </view>
</template>

<script>
export default {
  emits: ['input', 'delete', 'confirm'],
  methods: {
    tap(n) { this.$emit('input', n) },
    del() { this.$emit('delete') },
    confirm() { this.$emit('confirm') }
  }
}
</script>

<style scoped>
.keyboard { padding: 12px; }
.row { display: flex; justify-content: space-between; margin-bottom: 8px; }
.key { flex: 1; text-align: center; padding: 12px 0; margin: 0 6px; border-radius: 8px; background: #f5f5f5; font-size: 18px; }
.key.gray { background: #e9e9e9; }
</style>