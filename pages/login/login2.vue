<template>
    <view class="login-page">
        <text class="brand">江语客</text>
        <!-- 全局loading组件 -->
        <loading :show="loggingIn" :text="'登录中...'"></loading>

        <view class="center">
            <view class="avatar">
                <image class="avatar" :src="userInfo.avatarUrl || '/static/image/defaultAvatar.png'" />
            </view>
            <view class="welcome-box">
                <text class="welcome">欢迎登录江语客</text>
                <view class="welcome-bg"></view>
            </view>

            <!-- 登录按钮 -->
            <button class="wx-btn" @click="handleLoginClick" @getphonenumber="onGetPhoneNumber"
                open-type="getPhoneNumber" :disabled="loggingIn">
                <view class="wx-inner">
                    <view class="wx-icon" aria-hidden>
                        <image class="wx-icon-image" src="/static/icon/weixin.png" />
                    </view>
                    <text class="wx-text">
                        {{ loggingIn ? '登录中...' : '微信授权登录' }}
                    </text>
                </view>
            </button>

            <view class="agreement" >
                <view class="chk" @click="toggleAgree">
                    <view :class="['box', { checked: agree }]">
                        <text class="tick" v-if="agree">✔</text>
                    </view>
                </view>
                <text class="agree-text">我已阅读并接受</text>
                <text class="link" @click="UserAgreement">《用户协议》</text>
                <text class="agree-text">与</text>
                <text class="link" @click="PrivacyPolicy">《隐私协议》</text>
            </view>
        </view>

        
    </view>
</template>

<script>
let p = [];

export default {
    name: 'login2',
    data() {
        return {
            agree: true,
            loggingIn: false,
            userInfo: {},
            loginTempData: null,
            showPhoneModal: false // 控制手机号授权弹窗显示
        };
    },
    methods: {
        toggleAgree() {
            this.agree = !this.agree;
        },
		UserAgreement(){
			//用户协议详情跳转
			uni.navigateTo({
			    url: "/pages/login/useragreement"
			})
		},
		PrivacyPolicy(){
			//隐私协议详情跳转
			uni.navigateTo({
			    url: "/pages/login/privacyPolicy"
			})
		},
        // 登录点击事件
        async handleLoginClick(e) {
            p = new Promise(async (resolve, reject) => {
                if (!this.agree) {
                    uni.showToast({ title: '请先同意协议', icon: 'none' });
                    return;
                }

                this.loggingIn = true;

                try {
                    // 1. 获取用户基本信息
                    const userInfo = await this.getUserProfile(e);
                    this.userInfo = userInfo;

                    // 2. 获取微信登录code
                    const loginCode = await this.getWechatCode();
                    const openId = await this.getOpenId(loginCode);

                    this.loginTempData = {
                        userInfo: userInfo,
                        openId: openId
                    };

                    this.showPhoneModal = false;
                    this.loggingIn = false;

                } catch (error) {
                    console.error('登录准备失败:', error);
                    uni.showToast({
                        title: error.message || '登录准备失败',
                        icon: 'none'
                    });
                    this.loggingIn = false;
                }

                resolve(this.loginTempData);
            })
			
			
			
        },

        // 取消手机号授权
        cancelPhoneAuth() {
            this.showPhoneModal = false;
            this.loginTempData = null;
            uni.showToast({
                title: '需要手机号才能登录',
                icon: 'none'
            });
        },

        // 获取手机号
        async onGetPhoneNumber(e) {
            p.then(res => {
                if (!this.loginTempData) {
                    uni.showToast({
                        title: '系统错误，请稍后再试',
                        icon: 'none'
                    });
                    this.loggingIn = false;
                    return;
                }

                this.showPhoneModal = false;
                this.loggingIn = true;

                try {
                    let phoneInfo = {
                        iv: '',
                        encryptedData: ''
                    };

                    if (e.detail.errMsg === 'getPhoneNumber:ok') {
                        // 成功获取手机号
                        phoneInfo = {
                            iv: e.detail.iv,
                            encryptedData: e.detail.encryptedData
                        };

                        // 完成登录流程
                        this.completeLogin(phoneInfo);
                    } else {
                        // 用户拒绝授权手机号
                        console.warn('用户拒绝授权手机号');
                        uni.showToast({
                            title: '未获取手机号',
                            icon: 'none'
                        });
                    }



                } catch (error) {
                    console.error('登录失败:', error);
                    uni.showToast({
                        title: error.message || '登录失败',
                        icon: 'none'
                    });
                } finally {
                    this.loggingIn = false;
                }
            })

        },

        // 完成登录流程
        async completeLogin(phoneInfo) {
            // 增加空值检查
            if (!this.loginTempData) {
                uni.showToast({
                    title: '系统错误，请稍后再试',
                    icon: 'none'
                });
                this.loggingIn = false;
                return;
            }

            try {
                const { userInfo, openId } = this.loginTempData;

                // 获取token
                const tokenResult = await this.login({
                    headimgurl: userInfo.avatarUrl,
                    nickname: userInfo.nickName,
                    iv: phoneInfo.iv,
                    encryptedData: phoneInfo.encryptedData,
                    openid: openId.openId || openId.openid,
                    sessionKey: openId.session_key || openId.sessionKey
                });

                this.handleLoginSuccess(tokenResult);
                // 登录成功后再清除临时数据
                this.loginTempData = null;

            } catch (error) {
                console.error('获取token失败:', error);
                uni.showToast({
                    title: error.message || '登录失败',
                    icon: 'none'
                });
            }
        },

        // 获取用户基本信息
        getUserProfile(e) {
            return new Promise((resolve, reject) => {
                wx.getUserProfile({
                    desc: '用于获取头像，昵称等信息',
                    success: (res) => {
                        console.log('用户基本信息:', res.userInfo);
                        resolve(res.userInfo);
                    },
                    fail: (err) => {
                        console.error('获取用户基本信息失败:', err);
                        reject(new Error('获取用户信息失败'));
                    }
                });
            });
        },

        // 获取微信登录code
        getWechatCode() {
            return new Promise((resolve, reject) => {
                uni.login({
                    provider: 'weixin',
                    success: (res) => {
                        console.log('获取微信code成功:', res.code);
                        resolve(res.code);
                    },
                    fail: (err) => {
                        console.error('获取微信code失败:', err);
                        reject(new Error('获取登录凭证失败'));
                    }
                });
            });
        },
        // 获取openid
        getOpenId(code) {
            const tryFetch = (retry = 0) => new Promise((resolve, reject) => {
                this.$http({
                    url: '/wx/getOpenId?code=' + code,
                    method: 'GET'
                }).then((res) => {
                    const data = res && res.data ? res.data : res;
                    uni.setStorageSync('openId', data.openid);
                    // console.log('获取openid响应:', data.openid);
                    if (data && (data.errcode && data.errcode !== 0)) {
                        console.warn('获取openid错误:', data);
                        if (retry < 1 && data.errcode === 40029) {
                            // invalid code，重新获取code后重试一次
                            uni.login({
                                provider: 'weixin',
                                success: (r) => {
                                    code = r.code;
                                    tryFetch(retry + 1).then(resolve).catch(reject);
                                },
                                fail: (e) => {
                                    reject(new Error('重新获取登录凭证失败'));
                                }
                            });
                        } else {
                            reject(new Error(data.errmsg || '获取openid失败'));
                        }
                        return;
                    }
                    resolve(data);
                }).catch((err) => {
                    console.error('获取openid失败:', err);
                    reject(new Error('获取openid失败'));
                });
            });
            return tryFetch(0);
        },

        // 获取用户token
        login(data) {
            return new Promise((resolve, reject) => {
                this.$http({
                    url: '/wx/login',
                    method: 'POST',
                    data: data
                }).then((res) => {
                    console.log('获取token响应:', res);
                    resolve(res);
                }).catch((err) => {
                    console.error('获取token失败:', err);
                    reject(new Error('获取token失败'));
                });
            });
        },

        // 登录成功处理
        handleLoginSuccess(result) {
            console.log("登录成功...")
            // uni.setStorageSync("userName", this.dataForm.userName);
            // uni.setStorageSync("password", this.dataForm.password);
            uni.setStorageSync("isAgree", 1);
            uni.setStorageSync("loginInfo", result);
            console.log(result, uni.getStorageSync("loginInfo"), 'loginingf');

            getApp().$vm.init()
            // 跳转到聊天页面   
            uni.switchTab({
                url: "/pages/index/index"
            })
            // 清理数据，防止缓存未失效
            getApp().$vm.unloadStore();
        }
    }
};
</script>

<style scoped>
.login-page {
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
    background: #14AD79;
    border-radius: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18rpx;
    border: none;
    box-shadow: 0 6rpx 18rpx rgba(18, 183, 106, 0.12);
    margin-top: 120rpx;
}

.wx-btn[disabled] {
    background: #a0d8c5;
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
    color: #ffffff;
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
    background: #12b76a;
    border-color: #12b76a;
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

/* 手机号授权弹窗样式 */
.phone-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
}

.modal-content {
    width: 540rpx;
    background: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
}

.modal-header {
    text-align: center;
    margin-bottom: 40rpx;
}

.modal-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    display: block;
    margin-bottom: 20rpx;
}

.modal-desc {
    font-size: 28rpx;
    color: #666;
    display: block;
}

.modal-buttons {
    display: flex;
    gap: 20rpx;
}

.cancel-btn,
.confirm-btn {
    flex: 1;
    height: 70rpx;
    border-radius: 35rpx;
    font-size: 30rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.cancel-btn {
    background: #f5f5f5;
    color: #666;
    border: none;
}

.confirm-btn {
    background: #14AD79;
    color: #fff;
    border: none;
}

/* 页面级loading组件样式 */
.loading-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;
}

.loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.3);
}

.loading-content {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.95);
    padding: 40rpx;
    border-radius: 20rpx;
    box-shadow: 0 0 20rpx rgba(0, 0, 0, 0.1);
}

.loading-image {
    width: 80rpx;
    height: 80rpx;
    margin-bottom: 20rpx;
}

.loading-text {
    font-size: 28rpx;
    color: #333;
    text-align: center;
}
</style>