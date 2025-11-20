<template>
  <view class="page">
    <view class="header">
      <view class="title">设置支付密码</view>
    </view>

    <view class="section" v-if="userInfo.hasPayPassword && step === 1">
      <text class="label">请输入原密码</text>
      <pay-password v-model="oldPwd" :is-password="true" @confirm="onOldPwdConfirm" />
    </view>

    <view class="section" v-if="(!userInfo.hasPayPassword && step === 1) || (userInfo.hasPayPassword && step === 2)">
      <text class="label">请输入6位数字密码</text>
      <pay-password v-model="newPwd" :is-password="true" @confirm="onNewPwdConfirm" />
    </view>

    <view class="section" v-if="(!userInfo.hasPayPassword && step === 2) || (userInfo.hasPayPassword && step === 3)">
      <text class="label">请再次输入以确认</text>
      <pay-password v-model="confirmPwd" :is-password="true" @confirm="onConfirmPwd" />
    </view>
  </view>
</template>

<script>
import PayPassword from '@/components/pay-password.vue'
import request from '@/common/request.js'
export default {
  components: { PayPassword },
  data() {
    return {
      step: 1,
      oldPwd: '',
      newPwd: '',
      confirmPwd: '',
      userInfo: {}
    }
  },

  onLoad() {
    this.userInfo = this.userStore.userInfo;
  },

  methods: {
    // 验证旧密码（只是确认输入了6位数字）
    onOldPwdConfirm() {
      if (this.oldPwd.length !== 6) return;
      this.step = 2;
    },

    // 新密码输入确认
    onNewPwdConfirm() {
      if (this.newPwd.length !== 6) return;
      this.step = this.userInfo.hasPayPassword ? 3 : 2;
    },

    // 确认新密码
    async onConfirmPwd() {
      if (this.confirmPwd !== this.newPwd) {
        uni.showToast({ title: '两次输入不一致', icon: 'none' });
        this.confirmPwd = '';
        return;
      }

      try {
        let res;
        if (this.userInfo.hasPayPassword) {
          // 如果已有支付密码，调用更新接口
          res = await request({
            url: '/wallet/password/update',
            method: 'POST',
            data: {
              oldPassword: this.oldPwd,
              password: this.newPwd
            }
          });
        } else {
          // 如果没有支付密码，调用设置接口
          res = await request({
            url: '/user/wallet/password/set',
            method: 'POST',
            data: {
              password: this.newPwd
            }
          });
        }

        uni.showToast({ title: '设置成功', icon: 'success' });
        setTimeout(() => {
          uni.navigateBack({
            delta: 1
          });
        }, 800);
      } catch (e) {
        // 根据错误类型显示不同的提示信息
        if (e && e.message) {
          uni.showToast({ title: e.message, icon: 'none' });
        } else {
          uni.showToast({ title: '设置失败', icon: 'none' });
        }
      }
    }
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #fff;
  padding: 20px;
  padding-bottom: 0;
  box-sizing: border-box;
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-top: 20px;
}

.label {
  color: #666;
  margin-bottom: 30px;
  display: block;
  text-align: center;
  font-size: 16px;
  position: absolute;
  z-index: 100000;
  font-size: 30rpx;
  right: 0;
  left: 0;
  top: 100rpx;
}
</style>