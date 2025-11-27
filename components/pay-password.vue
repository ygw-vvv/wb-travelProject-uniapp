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
  </view>
</template>

<script>
export default {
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
  watch: {
    modelValue(newVal) {
      // 当输入满6位时自动触发确认事件
      if (newVal.length === 6) {
        this.$nextTick(() => {
          this.$emit('confirm', newVal)
        })
      }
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
      const finalValue = newValue.join('').slice(0, 6)
      this.$emit('update:modelValue', finalValue)

      // 如果输入的是第6位，自动触发确认
      if (finalValue.length === 6) {
        this.$nextTick(() => {
          this.$emit('confirm', finalValue)
        })
      }
    }
  }
}
</script>

<style scoped>
.container {
  position: relative;
  background: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  margin: 50% 0;
}

.input-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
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