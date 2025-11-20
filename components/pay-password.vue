<template>
  <view class="container">
    <view class="input-section">
      <view class="boxes">
        <view class="box" v-for="(item, index) in 6" :key="index" @click="focusIndex = index">
          <input class="box-input" :value="value[index] || ''" :focus="focusIndex === index" maxlength="1"
            @input="onInput($event, index)" type="number" :password="isPassword" />
        </view>
      </view>
    </view>
    <pay-keyboard @input="onKeyboardInput" @delete="onDelete" @confirm="onConfirm" />
  </view>
</template>

<script>
import PayKeyboard from './pay-keyboard.vue'
export default {
  components: { PayKeyboard },
  props: {
    modelValue: { type: String, default: '' },
    isPassword: { type: Boolean, default: true } // 是否显示为密码（加密）
  },
  emits: ['update:modelValue', 'confirm'],
  data() {
    return {
      focusIndex: 0 // 当前聚焦的输入框索引
    }
  },
  computed: {
    value() {
      return this.modelValue.split('').slice(0, 6)
    }
  },
  methods: {
    onInput(e, index) {
      const value = e.detail.value
      if (value && index < 5) {
        // 如果当前输入框有值且不是最后一个，则聚焦到下一个输入框
        this.focusIndex = index + 1
      }

      // 更新值
      const newValue = this.modelValue.split('')
      newValue[index] = value
      this.$emit('update:modelValue', newValue.join('').slice(0, 6))
    },

    onKeyboardInput(n) {
      // 通过键盘输入数字
      if (this.modelValue.length >= 6) return

      const newValue = this.modelValue + n
      this.$emit('update:modelValue', newValue)

      // 聚焦到下一个输入框
      if (this.focusIndex < 5) {
        this.focusIndex = this.focusIndex + 1
      }
    },

    onDelete() {
      // 删除当前聚焦输入框的值
      if (this.modelValue.length > 0) {
        const newValue = this.modelValue.split('')
        newValue[this.focusIndex] = ''
        this.$emit('update:modelValue', newValue.join(''))
      }

      // 聚焦到上一个输入框
      if (this.focusIndex > 0) {
        this.focusIndex = this.focusIndex - 1
      }
    },

    onConfirm() {
      if (this.modelValue.length === 6) this.$emit('confirm', this.modelValue)
    }
  }
}
</script>

<style scoped>
.container {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  background: #fff;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  box-sizing: border-box;
}

.input-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: -100px; /* 向上偏移，使输入框位于页面中间偏上位置 */
}

.boxes {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 300px;
  margin-bottom: 12px;
}

.box {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  position: relative;
}

.box-input {
  width: 100%;
  height: 100%;
  text-align: center;
  border: none;
  outline: none;
  font-size: 24px;
  background: transparent;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
}
</style>