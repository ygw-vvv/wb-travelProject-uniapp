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
.keyboard {
  padding: 20px 12px;
  background: #f8f8f8;
  border-top: 1px solid #e0e0e0;
}

.row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

.key {
  flex: 1;
  text-align: center;
  padding: 18px 0;
  margin: 0 8px;
  border-radius: 12px;
  background: #ffffff;
  font-size: 22px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  font-weight: 500;
}

.key.gray {
  background: #e9e9e9;
}

.key:active {
  background: #e0e0e0;
}
</style>