<template>
  <view class="page">
    <view class="title">设置支付密码</view>
    <view class="section" v-if="step===2">
      <text class="label">请输入6位数字密码</text>
      <pay-password v-model="pwd1" @confirm="onConfirm1" />
    </view>
    <view class="section" v-if="step===2">
      <text class="label">请再次输入以确认</text>
      <pay-password v-model="pwd2" @confirm="onConfirm2" />
    </view>
  </view>
</template>

<script>
import PayPassword from '@/components/pay-password.vue'
import request from '@/common/request.js'
export default {
  components: { PayPassword },
  data() {
    return { step:1, pwd1:'', pwd2:'' }
  },
  methods: {
    onConfirm1() {
      if (this.pwd1.length !== 6) return
      this.step = 2
    },
    async onConfirm2() {
      if (this.pwd2 !== this.pwd1) {
        uni.showToast({ title:'两次输入不一致', icon:'none' })
        this.pwd2=''
        return
      }
      try {
        await request({ url:'/user/wallet/password/set', method:'POST', data:{ password:this.pwd1 } })
        uni.showToast({ title:'设置成功', icon:'success' })
        setTimeout(()=>{ uni.navigateBack() }, 800)
      } catch(e) {}
    }
  }
}
</script>

<style scoped>
.page { padding: 16px; }
.title { font-size: 18px; font-weight: 600; margin-bottom: 12px; }
.label { color:#666; margin-bottom: 8px; display:block; }
.section { margin-bottom: 12px; }
</style>