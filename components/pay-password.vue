<template>
  <view class="container">
    <view class="boxes">
      <view class="box" v-for="i in 6" :key="i">{{ value[i-1] ? '•' : '' }}</view>
    </view>
    <pay-keyboard @input="onInput" @delete="onDelete" @confirm="onConfirm" />
  </view>
</template>

<script>
import PayKeyboard from './pay-keyboard.vue'
export default {
  components: { PayKeyboard },
  props: { modelValue: { type: String, default: '' } },
  emits: ['update:modelValue','confirm'],
  computed: {
    value() { return this.modelValue }
  },
  methods: {
    onInput(n) {
      if (this.modelValue.length >= 6) return
      this.$emit('update:modelValue', this.modelValue + n)
    },
    onDelete() {
      if (!this.modelValue) return
      this.$emit('update:modelValue', this.modelValue.slice(0,-1))
    },
    onConfirm() {
      if (this.modelValue.length === 6) this.$emit('confirm', this.modelValue)
    }
  }
}
</script>

<style scoped>
.container { position: fixed; left: 0; right: 0; bottom: 0; padding: 16px; background: #fff; z-index: 9999; box-shadow: 0 -6px 12px rgba(0,0,0,0.06); }
.boxes { display:flex; justify-content: space-between; margin-bottom: 12px; }
.box { width: 40px; height: 40px; border-radius: 8px; border:1px solid #e5e5e5; display:flex; align-items:center; justify-content:center; font-size:24px; }
</style>