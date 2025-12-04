<template>
    <view class="realname-container">
        <loading :show="loading" :text="loadingText"></loading>
        <!-- 页面标题 -->
        <view class="title">请上传身份证正面与反面</view>

        <!-- 身份证人像面上传区域 -->
        <view class="upload-area">
            <image v-if="!frontImageUrl && !isAuthenticated" class="bg-image"
                src="/individual/static/img/identitycard.png" mode="aspectFill" />
            <image-upload v-if="!isAuthenticated" :on-success="handleFrontSuccess" :on-error="handleUploadError"
                sourceType="album" maxCount="1" ref="frontImageUpload">
                <view class="camera-wrapper">
                    <image class="camera-icon" src="/individual/static/icon/camera.png" />
                </view>
                <text class="upload-text">请上传身份证人像面</text>
            </image-upload>
            <image v-if="frontImageUrl || isAuthenticated" class="preview-img"
                :src="frontImageUrl || authentication.idCardFont" mode="aspectFill" @click="reuploadFront" />
        </view>

        <!-- 身份证国徽面上传区域 -->
        <view class="upload-area">
            <image v-if="!backImageUrl && !isAuthenticated" class="bg-image"
                src="/individual/static/img/identificationcard.png" mode="aspectFill" />
            <image-upload v-if="!isAuthenticated" :on-success="handleBackSuccess" :on-error="handleUploadError"
                sourceType="album" maxCount="1" ref="backImageUpload">
                <view class="camera-wrapper">
                    <image class="camera-icon" src="/individual/static/icon/camera.png" />
                </view>
                <text class="upload-text">请上传身份证国徽面</text>
            </image-upload>
            <image v-if="backImageUrl || isAuthenticated" class="preview-img"
                :src="backImageUrl || authentication.idCardBack" mode="aspectFill" @click="reuploadBack" />
        </view>

        <!-- 姓名输入框 -->
        <view class="input-group">
            <text class="label">姓名</text>
            <input class="input" v-model="name" :disabled="isAuthenticated" placeholder="请输入您的姓名" />
        </view>

        <!-- 身份证号输入框 -->
        <view class="input-group">
            <text class="label">身份证号</text>
            <input class="input" v-model="idCard" :disabled="isAuthenticated" placeholder="请输入您的身份证号码" maxlength="18"
                @blur="validateIdCard" />
            <text v-if="idCardError" class="error-text">{{ idCardError }}</text>
        </view>

        <!-- 提交按钮 -->
        <button v-if="!isAuthenticated" @click="submitForm" class="next-btn"
            :disabled="!name || !idCard || !frontImageUrl || !backImageUrl">
            提交
        </button>

        <button v-else class="next-btn" disabled>
            已完成实名认证
        </button>
    </view>
</template>

<script>
import imageUpload from '@/components/image-upload/image-upload.vue';

export default {
    components: {
        imageUpload
    },
    data() {
        return {
            loading: false,
            loadingText: '加载中...',
            name: '',
            idCard: '',
            frontImageUrl: '', // 存储上传后的人像面图片 URL
            backImageUrl: '',   // 存储上传后的国徽面图片 URL
            authentication: {
                status: 0,
                name: '',
                idNumber: '',
                idCardFont: '',
                idCardBack: '',
            },
            idCardError: ''
        };
    },

    computed: {
        // 判断是否已完成实名认证
        isAuthenticated() {
            return this.authentication.status === 1;
        },

        userInfo() {
            return this.userStore.userInfo;
        }
    },

    onLoad() {
        this.getRealNameInfo();
    },

    methods: {
        validateIdCard() {
            if (this.idCard && this.idCard.length !== 18) {
                this.idCardError = '身份证号必须为18位';
            } else {
                this.idCardError = '';
            }
        },

        // 获取用户实名信息
        getRealNameInfo() {
            this.loading = true;
            this.loadingText = '加载中...';
            this.$http({
                url: '/user/self',
                method: 'GET',
            }).then(res => {
                console.log('获取用户实名信息成功', res)
                this.authentication = res?.authentication;

                // 如果已经实名，则回显数据
                if (this.isAuthenticated) {
                    this.name = this.authentication.userRealName;
                    this.idCard = this.authentication.idNumber;
                }
                this.loading = false;
            }).catch(err => {
                console.error('获取用户实名信息失败', err);
                this.loading = false;
            });
        },

        // 处理正面上传成功
        handleFrontSuccess(file, res) {
            this.frontImageUrl = res.data.originUrl;
            console.log('正面上传成功:', res.data.originUrl);
        },

        // 处理反面上传成功
        handleBackSuccess(file, res) {
            this.backImageUrl = res.data.originUrl;
            console.log('反面上传成功:', res.data.originUrl);
        },

        // 上传失败处理
        handleUploadError(file, err) {
            uni.showToast({
                icon: 'none',
                title: '上传失败，请重试'
            });
        },

        // 重新上传正面图片
        reuploadFront() {
            if (this.isAuthenticated) return; // 已实名不允许重新上传

            // 清除已上传的图片
            this.frontImageUrl = '';
            // 调用子组件的上传方法
            this.$nextTick(() => {
                if (this.$refs.frontImageUpload) {
                    this.$refs.frontImageUpload.selectAndUpload();
                }
            });
        },

        // 重新上传反面图片
        reuploadBack() {
            if (this.isAuthenticated) return; // 已实名不允许重新上传

            this.backImageUrl = '';
            this.$nextTick(() => {
                if (this.$refs.backImageUpload) {
                    this.$refs.backImageUpload.selectAndUpload();
                }
            });
        },

        // 提交表单
        submitForm() {
            if (!this.name || !this.idCard || !this.frontImageUrl || !this.backImageUrl) {
                uni.showToast({
                    icon: 'none',
                    title: '请完善信息'
                });
                return;
            }

            if (this.idCardError) {
                uni.showToast({
                    icon: 'none',
                    title: '请正确填写身份证号'
                });
                return;
            }

            let data = {
                userId: this.userInfo.id,
                userRealName: this.name,
                idNumber: this.idCard,
                idCardFont: this.frontImageUrl,
                idCardBack: this.backImageUrl
            };

            // 提交表单数据
            console.log('提交表单数据:', data);
            this.loading = true;
            this.loadingText = '提交中...';
            this.$http({
                url: '/authen/upload',
                method: 'POST',
                data: data
            }).then(res => {
                console.log('提交成功', res);
                this.loading = false;
                uni.showToast({ title: '提交成功，等待审核', icon: 'success' });
                setTimeout(() => {
                    uni.navigateBack({
                        delta: 1,
                    });
                }, 1500);
            }).catch(err => {
                console.error('提交失败', err);
                this.loading = false;
                uni.showToast({ title: '提交失败，请稍后重试', icon: 'none' });
            })
        }
    }
};
</script>

<style scoped>
.realname-container {
    padding: 30rpx;
    background-color: #f5f5f5;
    min-height: 100vh;
}

.title {
    font-size: 40rpx;
    font-weight: bold;
    margin-bottom: 60rpx;
    text-align: center;
}

.input-group {
    margin-bottom: 40rpx;
}

.label {
    display: block;
    font-size: 32rpx;
    color: #333;
    margin-bottom: 10rpx;
}

.input {
    width: 100%;
    height: 80rpx;
    border: 1px solid #ccc;
    border-radius: 10rpx;
    padding: 0 20rpx;
    font-size: 32rpx;
    box-sizing: border-box;
}

.upload-area {
    position: relative;
    width: 100%;
    height: 300rpx;
    margin-bottom: 40rpx;
    border: 2rpx dashed #ccc;
    border-radius: 10rpx;
    overflow: hidden;
}

.bg-image {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0.3;
}

.camera-wrapper {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, 100%);
    width: 80rpx;
    height: 80rpx;
    background: #606060;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0rpx 0rpx 21rpx 0rpx rgba(17, 17, 17, 0.44);
}

.camera-icon {
    width: 80rpx;
    height: 80rpx;
}

.upload-text {
    position: absolute;
    bottom: 30rpx;
    left: 50%;
    transform: translateX(-50%);
    color: #666;
    font-size: 32rpx;
    text-align: center;
}

.preview-img {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    opacity: 1;
}

.next-btn {
    width: 588rpx;
    height: 80rpx;
    background-color: #333;
    color: white;
    font-size: 32rpx;
    border-radius: 40rpx;
    border: 1px solid #999;
    margin-top: 40rpx;
}
</style>