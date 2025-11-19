<template>
    <view class="reset-password-page">
        <view class="form-container">
            <!-- 页面标题 -->
            <view class="page-title">支付密码</view>

            <!-- 提示文字 -->
            <view class="hint-text">请输入您的支付密码并修改您的新密码</view>
        </view>
        <!-- 旧密码输入框 -->
        <view class="form-item">
            <input type="password" placeholder="请输入您的旧密码" class="input-field" v-model="oldPassword" />
        </view>

        <!-- 新密码输入框 -->
        <view class="form-item">
            <input type="password" placeholder="请输入您的新密码" class="input-field" v-model="newPassword" />
        </view>

        <!-- 确认密码输入框 -->
        <view class="form-item">
            <input type="password" placeholder="请确认您的新密码" class="input-field" v-model="confirmPassword" />
        </view>

        <!-- 提交按钮（可后续添加） -->
        <view class="submit-btn" @click="setPayPassword">更改密码</view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            oldPassword: '',
            newPassword: '',
            confirmPassword: '',
            countdown: 0,
        };
    },
    methods: {
        //   设置支付密码
        setPayPassword() {
            if (!this.oldPassword) {
                uni.showToast({
                    title: '请输入旧密码',
                    icon: 'none',
                });
                return;
            }
            if (!this.newPassword) {
                uni.showToast({
                    title: '请输入新密码',
                    icon: 'none',
                });
                return;
            }
            if (!this.confirmPassword) {
                uni.showToast({
                    title: '请确认新密码',
                    icon: 'none',
                });
                return;
            }
            if (this.newPassword !== this.confirmPassword) {
                uni.showToast({
                    title: '两次输入的新密码不一致',
                    icon: 'none',
                });
                return;
            }

            this.$http({
                url: '/wallet/password/set',
                method: 'POST',
                data: {
                    oldPassword: this.oldPassword,
                    newPassword: this.newPassword,
                }
            })
        },
    },
};
</script>

<style scoped>
.reset-password-page {
    padding: 40rpx;
    background-color: #ffffff;
    min-height: 100vh - calc(var(--status-bar-height));
}

.form-container {
    padding: 40rpx;
}

.page-title {
    font-size: 38rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.hint-text {
    font-size: 26rpx;
    color: #999;
    margin-bottom: 50rpx;
}

.form-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 40rpx;
}

.input-field {
    width: 650rpx;
    height: 70rpx;
    border-radius: 35rpx;
    padding: 0 30rpx;
    font-size: 28rpx;
    color: #333;
    background-color: #f5f5f5;
    border: none;
}

.get-verification-btn {
    width: 218rpx;
    height: 70rpx;
    line-height: 70rpx;
    background-color: #333;
    color: white;
    border-radius: 35rpx;
    font-size: 28rpx;
    margin-left: 20rpx;
    border: 1px solid #333;
}

.submit-btn {
    width: 588rpx;
    height: 80rpx;
    line-height: 80rpx;
    background-color: #333;
    color: white;
    border-radius: 40rpx;
    font-size: 28rpx;
    text-align: center;
    margin: 120rpx auto;
}
</style>