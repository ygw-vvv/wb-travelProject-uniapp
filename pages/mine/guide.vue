<template>
    <view class="page">
        <loading :show="loading" :text="loadingText"></loading>
        <view class="header">
            <view class="header-left" @click="navigateBack">
                <image class="back-icon" style="width: 13rpx; height: 23rpx;" src="/static/icon/back.png" />
            </view>
            <view class="header-title">
                <text class="title">江语客</text>
            </view>
        </view>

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
                    <text class="wx-text">{{ btnText }}</text>

                    <view class="wx-icon" v-if="status == 1">
                        <image class="wx-icon-image" src="/static/icon/btnRight.png" />
                    </view>
                </view>

                
            </button>

            <view class="agreement" @click="toggleAgree">
                <view class="chk">
                    <view :class="['box', { checked: agree }]">
                        <text class="tick" v-if="agree">✔</text>
                    </view>
                </view>
                <text class="agree-text">我已阅读并接受</text>
                <text class="link" @click="navigateToSettleBox">《入驻协议》</text>
                <!-- <text class="agree-text">与</text>
                <text class="link">《隐私协议》</text> -->
            </view>
        </view>
    </view>
</template>

<script>
export default {
    name: 'login2',
    data() {
        return {
            loading: false,
            loadingText: '加载中...',
            agree: true,
            status: '',
            btnText: '向导入驻'
        };
    },

    onLoad(options) {
        this.getGuideStatus();
    },
    onShow() {
        this.getGuideStatus();
    },

    methods: {

        navigateToSettleBox() {
            uni.navigateTo({
                url: '/pages/mine/settleBox'
            });
        },

        getGuideStatus() {
            this.loading = true;
            this.loadingText = '加载中...';
            this.$http({
                url: '/guide/review',
                method: 'POST',
            }).then(res => {
                console.log('获取审核状态成功', res);
                if (res.status === 0) {
                    this.status = 0;
                    this.btnText = '申请正在审核中~~，请耐心等待';
                } else if (res.status == 2) {
                    this.status = 2;
                    this.btnText = '审核被拒，点击重试';
                } else if (res.status == 1) { 
                    this.status = 1;
                    this.btnText = '已入驻，前往编辑个人信息';

                } else if (res.data == null) { 
                    this.status = 3;
                }
                this.loading = false;
            }).catch(err => {
                this.status = 3;
                this.loading = false;
            })
        },

        toggleAgree() {
            this.agree = !this.agree;
        },

        navigateBack() {
            uni.navigateBack({
                delta: 1
            });
        },
        guideSettle() {
            console.log(this.status);
            if (this.status === 0) {
                uni.showToast({ title: '您的申请正在审核中，请耐心等待', icon: 'none' });
                return;
            }
            if (this.status == 1) {
                this.loading = true;
                this.loadingText = '跳转中...';
                uni.navigateTo({
                    url: '/individual/pages/personal/index'
                });
                this.loading = false;
                return;
            }
            if (this.status == 3 || this.status == 2) {
                this.loading = true;
                this.loadingText = '跳转中...';
                uni.navigateTo({
                    url: '/pages/mine/guideSettle'
                });
                this.loading = false;
            }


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

/* 修改或添加以下样式 */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 88rpx;
    padding: 0 20rpx;
    box-sizing: border-box;
}

.header-left {
    width: 40rpx;
    height: 40rpx;
    display: flex;
    align-items: center;
    justify-content: flex-start;
}

.back-icon {
    width: 40rpx;
    height: 40rpx;
}

.header-title {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}

.title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.header-right {
    width: 40rpx;
    height: 40rpx;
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