<template>
    <view class="reset-password-page">
        <view class="form-container">
            <!-- 页面标题 -->
            <view class="page-title">重置密码</view>

            <!-- 提示文字 -->
            <view class="hint-text">请输入验证码并修改您的新密码</view>
        </view>

        <!-- 手机号输入框 -->
        <view class="form-item">
            <input type="number" style="width: 380rpx;" placeholder="请输入您的手机号" class="input-field" v-model="phone" />
            <button class="get-verification-btn" :disabled="countdown > 0" @click="getVerificationCode">
                {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
            </button>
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
        <view class="submit-btn">更改密码</view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            phone: '',
            newPassword: '',
            confirmPassword: '',
            countdown: 0,
        };
    },
    methods: {
        getVerificationCode() {
            uni.showToast({
                title: '验证码已发送',
                icon: 'success',
            });

            // 倒计时60秒
            this.countdown = 60;
            const timer = setInterval(() => {
                this.countdown--;
                if (this.countdown <= 0) {
                    clearInterval(timer);
                    this.countdown = 0;
                }
            }, 1000);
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