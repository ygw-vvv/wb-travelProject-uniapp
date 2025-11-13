<template>
    <view class="bind-bank-card-page">

        <!-- 银行卡信息表单 -->
        <view class="form-item">
            <text class="label">银行卡卡号</text>
            <input type="number" placeholder="请输入银行卡卡号" class="input-field" />
        </view>

        <view class="form-item">
            <text class="label">银行名称</text>
            <input type="text" placeholder="请输入银行名称" class="input-field" />
        </view>

        <view class="form-item">
            <text class="label">预留手机号</text>
            <input type="number" placeholder="请输入预留手机号" class="input-field" />
        </view>

        <!-- 验证码输入框 -->
        <view class="form-item">
            <text class="label">验证码</text>
            <input v-model="verificationCode" style="width: 200rpx;" type="number" placeholder="请输入验证码" class="input-field" />
            <button class="get-verification-btn" :disabled="countdown > 0" @click="getVerificationCode">
                {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
            </button>
        </view>

        <!-- 完成认证按钮 -->
        <button class="complete-auth-btn" @click="completeAuth">
            完成认证
        </button>
    </view>
</template>

<script>
export default {
    data() {
        return {
            verificationCode: '',
            countdown: 0, // 倒计时秒数
        };
    },
    methods: {
        getVerificationCode() {
            // 模拟发送验证码请求
            uni.showToast({
                title: '验证码已发送',
                icon: 'success',
            });

            // 设置倒计时60秒
            this.countdown = 60;
            const timer = setInterval(() => {
                this.countdown--;
                if (this.countdown <= 0) {
                    clearInterval(timer);
                    this.countdown = 0;
                }
            }, 1000);
        },
        completeAuth() {
            if (!this.verificationCode) {
                uni.showToast({
                    title: '请输入验证码',
                    icon: 'none',
                });
                return;
            }
            // 模拟完成认证逻辑
            uni.showToast({
                title: '认证成功',
                icon: 'success',
            });
        },
    },
};
</script>

<style scoped>
.bind-bank-card-page {
    padding: 40rpx;
    background-color: #ffffff;
    min-height: 100vh - calc(var(--status-bar-height));
}

.page-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    text-align: center;
    margin-bottom: 60rpx;
}

.form-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #eee;
}

.form-item:last-child {
    border-bottom: none;
}

.label {
    font-size: 28rpx;
    color: #333;
    width: 160rpx;
}

.input-field {
    width: 450rpx;
    height: 60rpx;
    /* border: 1rpx solid #ddd; */
    border-radius: 8rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
    color: #333;
}

.get-verification-btn {
    /* width: 188rpx; */
    height: 70rpx;
    line-height: 67rpx;
    background-color: #333;
    color: white;
    border-radius: 35rpx;
    border: 1px solid #333;
    font-size: 28rpx;
    margin-left: 20rpx;
    
}

.complete-auth-btn {
    width: 588rpx;
    height: 80rpx;
    margin-top: 200rpx;
    background-color: #333;
    color: white;
    border-radius: 40rpx;
    font-size: 32rpx;
}
</style>