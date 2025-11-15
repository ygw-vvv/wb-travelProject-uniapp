<template>
    <view class="page">
        <text class="brand">江语客</text>

        <view class="center">
            <view class="avatar">
                <image class="avatar" src="#" />
            </view>
            <view class="welcome-box">
                <text class="welcome">欢迎入驻江语客</text>
                <view class="welcome-bg"></view>
            </view>

            <button class="wx-btn" @click="guideSettle">
                <view class="wx-inner">
                    <view class="wx-icon" aria-hidden>
                        <image class="wx-icon-image" src="/static/icon/guide-icon.png" />
                    </view>
                    <text class="wx-text">向导入驻</text>
                </view>
            </button>

            <view class="agreement" @click="toggleAgree">
                <view class="chk">
                    <view :class="['box', { checked: agree }]">
                        <text class="tick" v-if="agree">✔</text>
                    </view>
                </view>
                <text class="agree-text">我已阅读并接受</text>
                <text class="link">《用户协议》</text>
                <text class="agree-text">与</text>
                <text class="link">《隐私协议》</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    name: 'login2',
    data() {
        return {
            agree: true
        };
    },
    methods: {
        toggleAgree() {
            this.agree = !this.agree;
        },
        guideSettle() {
            uni.navigateTo({
                url: '/pages/mine/guideSettle'
            });
        },

        showAuthDialog() {

        },

        getUserInfo() {

        }
    }
}
</script>

<style scoped>
.page {
    background: #ffffff;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.brand {
    margin-top: 44rpx;
    font-size: 36rpx;
    font-weight: 700;
    color: #333;
    text-align: center;
}

.center {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 251rpx;
}

.avatar {
    width: 190rpx;
    height: 190rpx;
    background: #333333;
    border-radius: 18rpx;
    box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.08);
    margin-bottom: 28rpx;
}

.welcome-box {
    position: relative;
}

.welcome {
    font-size: 36rpx;
    font-weight: bold;
    color: #222;
    margin-bottom: 46rpx;
    position: relative;
    padding-bottom: 6rpx;
    z-index: 1;
}

.welcome-bg {
    position: absolute;
    bottom: -12rpx;
    left: 2rpx;
    width: 180rpx;
    height: 30rpx;
    background: linear-gradient(to right, #9FAAB7, #fff);
    border-radius: 3rpx;
    z-index: 0;
}

.wx-btn {
    width: 620rpx;
    height: 86rpx;
    background: #EEE8F0;
    border-radius: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18rpx;
    border: none;
    box-shadow: 0 6rpx 18rpx rgba(18, 183, 106, 0.12);
    margin-top: 120rpx;
}

.wx-inner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18rpx;
    padding: 0 10rpx;
}

.wx-icon {
    margin-top: -24rpx;
    width: 44rpx;
    height: 36rpx;
}

.wx-icon-image {
    width: 44rpx;
    height: 36rpx;
}

.wx-text {
    color: #8960A6;
    font-size: 30rpx;
    font-weight: 600;
}

.agreement {
    display: flex;
    align-items: center;
    gap: 12rpx;
    margin-top: 6rpx;
    user-select: none;
}

.chk {
    display: flex;
    align-items: center;
}

.box {
    width: 28rpx;
    height: 28rpx;
    border-radius: 6rpx;
    border: 1.5rpx solid #d9d9d9;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fff;
}

.box.checked {
    background: #8960A6;
    border-color: #8960A6;
}

.tick {
    color: #fff;
    font-size: 20rpx;
    line-height: 20rpx;
}

/* 协议文字 */
.agree-text {
    color: #9aa0a6;
    font-size: 22rpx;
}

.link {
    /* color: #2b6eff; */
    font-size: 22rpx;
    /* text-decoration: underline; */
}
</style>