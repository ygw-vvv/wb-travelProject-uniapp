<!-- settle.vue -->
<template>
    <view class="settle-container">
        <view class="form-title">向导入驻申请</view>

        <view class="form-item">
            <view class="label required">姓名</view>
            <input class="input" type="text" placeholder="请输入真实姓名" v-model="formData.wizardName" />
        </view>

        <view class="form-item">
            <view class="label required">手机号码</view>
            <input class="input" type="number" placeholder="请输入手机号码" v-model="formData.phone" />
        </view>

        <view class="form-item">
            <view class="label required">性别</view>
            <view class="radio-group">
                <label class="radio-item" v-for="item in genderOptions" :key="item.value">
                    <radio :value="item.value" :checked="formData.sex === item.value"
                        @click="formData.sex = item.value" /> {{ item.label }}
                </label>
            </view>
        </view>

        <view class="form-item">
            <view class="label required">向导类型</view>
            <picker mode="selector" :range="guideTypeOptions" range-key="label" @change="onGuideTypeChange">
                <view class="picker-input">
                    <view class="placeholder" v-if="!selectedGuideType.label">
                        请选择向导类型
                    </view>
                    <view v-else>
                        {{ selectedGuideType.label }}
                    </view>
                    <uni-icons type="arrowdown" size="14" color="#999"></uni-icons>
                </view>
            </picker>
        </view>

        <view class="form-item">
            <view class="label required">个人介绍</view>
            <textarea class="textarea" placeholder="请简单介绍一下自己，包括向导经验等" v-model="formData.description" maxlength="500" />
            <view class="textarea-count">
                {{ formData.description.length }}/500
            </view>
        </view>

        <view class="form-item">
            <view class="label required">身份证号码</view>
            <input class="input" type="text" placeholder="请输入身份证号码" v-model="formData.idcardno" />
        </view>

        <view class="form-item">
            <view class="label required">身份证正面</view>
            <view class="id-card-upload">
                <image-upload :maxCount="1" :isPermanent="true" :thumbSize="100"
                    :onSuccess="(file, res) => onIdCardUploadSuccess('front', file, res)"
                    :onError="onIdCardUploadError">
                    <view class="upload-area" :class="{ uploaded: idCardImages.idcardfront }">
                        <image v-if="idCardImages.idcardfront" :src="idCardImages.idcardfront" class="uploaded-image"
                            mode="aspectFill" />
                        <view v-else class="upload-placeholder">
                            <uni-icons type="plusempty" size="40" color="#ccc"></uni-icons>
                            <view class="upload-text">上传身份证正面</view>
                        </view>
                    </view>
                </image-upload>
            </view>
        </view>

        <view class="form-item">
            <view class="label required">身份证反面</view>
            <view class="id-card-upload">
                <image-upload :maxCount="1" :isPermanent="true" :thumbSize="100"
                    :onSuccess="(file, res) => onIdCardUploadSuccess('back', file, res)" :onError="onIdCardUploadError">
                    <view class="upload-area" :class="{ uploaded: idCardImages.idcardback }">
                        <image v-if="idCardImages.idcardback" :src="idCardImages.idcardback" class="uploaded-image"
                            mode="aspectFill" />
                        <view v-else class="upload-placeholder">
                            <uni-icons type="plusempty" size="40" color="#ccc"></uni-icons>
                            <view class="upload-text">上传身份证反面</view>
                        </view>
                    </view>
                </image-upload>
            </view>
        </view>

        <button class="submit-btn" @tap="submitForm">提交申请</button>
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
            formData: {
                wizardName: '',
                phone: '',
                sex: '1',
                description: '',
                idcardno: '',
                wizardType: ''
            },
            genderOptions: [
                { label: '男', value: '1' },
                { label: '女', value: '2' }
            ],
            guideTypeOptions: [
                { label: '景色向导', value: '景色向导' },
                { label: '娱乐向导', value: '娱乐向导' },
                { label: '美食向导', value: '美食向导' }
            ],
            selectedGuideType: {},
            idCardImages: {
                idcardfront: '',
                idcardback: ''
            },
            currentCity: {
                name: '',
                code: ''
            },
            cityCode: '',
            location: {
                latitude: '',
                longitude: ''
            }
        }
    },
    mounted() {
        // 页面加载时获取定位
        this.getCurrentLocation();
    },
    methods: {

        // 处理向导类型选择
        onGuideTypeChange(e) {
            const selectedIndex = e.detail.value;
            this.selectedGuideType = this.guideTypeOptions[selectedIndex];
            this.formData.wizardType = this.selectedGuideType.value;
        },

        // 处理图片
        onIdCardUploadSuccess(side, file, res) {
            if (res.code === 200) {
                if (side === 'front') {
                    this.idCardImages.idcardfront = res.data.originUrl;
                } else {
                    this.idCardImages.idcardback = res.data.originUrl;
                }
                uni.showToast({ title: `${side === 'front' ? '正面' : '反面'}上传成功`, icon: 'success' });
            } else {
                uni.showToast({ title: res.message || '上传失败', icon: 'none' });
            }
        },

        // TUP: 图片上传失败处理
        onIdCardUploadError(file, error) {
            console.error('图片上传失败:', error);
            uni.showToast({ title: '图片上传失败', icon: 'none' });
        },

        // 处理性别
        mapGender(sex) {
            return sex === 1 ? 'female' : 'male';
        },

        // 获取当前位置
        getCurrentLocation() {
            // 检查权限状态
            uni.getSetting({
                success: (res) => {
                    if (!res.authSetting['scope.userLocation']) {
                        // 未授权，请求授权
                        this.requestLocationPermission();
                    } else {
                        // 已授权，直接获取位置
                        this.doGetLocation();
                    }
                },
                fail: () => {
                    // 获取设置失败，默认尝试获取位置
                    this.doGetLocation();
                }
            });
        },

        // 请求位置权限
        requestLocationPermission() {
            uni.authorize({
                scope: 'scope.userLocation',
                success: () => {
                    this.doGetLocation();
                },
                fail: () => {
                    // 用户拒绝授权，引导用户手动开启
                    uni.showModal({
                        title: '权限申请',
                        content: '需要获取您的位置信息以提供更好的服务，请在设置中开启定位权限',
                        showCancel: true,
                        confirmText: '去设置',
                        success: (res) => {
                            if (res.confirm) {
                                uni.openSetting({
                                    success: (setting) => {
                                        if (setting.authSetting['scope.userLocation']) {
                                            this.doGetLocation();
                                        }
                                    }
                                });
                            }
                        }
                    });
                }
            });
        },

        // 实际获取位置的方法
        doGetLocation() {
            uni.getLocation({
                type: 'gcj02',
                success: (res) => {
                    console.log('定位成功', res);
                    this.location.latitude = res.latitude;
                    this.location.longitude = res.longitude;
                    this.getCityCode(res.latitude, res.longitude);
                },
                fail: (err) => {
                    console.error('定位失败', err);
                    uni.showToast({
                        title: '定位失败，请检查定位权限',
                        icon: 'none'
                    });
                }
            });
        },

        // 调用后端接口获取城市编码
        getCityCode(latitude, longitude) {
            console.log('getCityCode', latitude, longitude);
            this.$http({
                url: '/system/geocoder',
                method: 'GET',
                data: {
                    lat: latitude,
                    lng: longitude
                }
            }).then((res) => {
                console.log('获取城市编码成功', res);
                if (res.result && res.result.ad_info && res.result.ad_info.adcode) {
                    this.cityCode = res.result.ad_info.adcode;
                    console.log('城市编码', this.cityCode);
                }
            }).catch((err) => {
                console.error('获取城市编码失败', err);
                uni.showToast({
                    title: '获取城市编码失败',
                    icon: 'none'
                });
            })
        },

        validateForm() {
            if (!this.formData.wizardName) {
                uni.showToast({ title: '请输入姓名', icon: 'none' });
                return false;
            }

            if (!this.formData.phone) {
                uni.showToast({ title: '请输入手机号码', icon: 'none' });
                return false;
            }

            if (!/^1[3-9]\d{9}$/.test(this.formData.phone)) {
                uni.showToast({ title: '手机号格式不正确', icon: 'none' });
                return false;
            }

            if (!this.formData.wizardType) {
                uni.showToast({ title: '请选择向导类型', icon: 'none' });
                return false;
            }

            if (!this.formData.description) {
                uni.showToast({ title: '请输入个人介绍', icon: 'none' });
                return false;
            }

            if (!this.formData.idcardno) {
                uni.showToast({ title: '请输入身份证号码', icon: 'none' });
                return false;
            }

            if (!this.idCardImages.idcardfront) {
                uni.showToast({ title: '请上传身份证正面', icon: 'none' });
                return false;
            }

            if (!this.idCardImages.idcardback) {
                uni.showToast({ title: '请上传身份证反面', icon: 'none' });
                return false;
            }

            return true;
        },

        submitForm() {
            if (!this.validateForm()) {
                return;
            }

            // 添加身份证图片URL到表单数据
            const submitData = {
                ...this.formData,
                idcardfront: this.idCardImages.idcardfront,
                idcardback: this.idCardImages.idcardback,
                cityCode: this.cityCode,
                latitude: this.location.latitude,
                longitude: this.location.longitude
            };

            // 调用实际的提交接口
            this.$http({
                url: '/guide/apply',
                method: 'POST',
                data: submitData
            }).then(res => {
                console.log('提交成功', res);
                uni.showToast({ title: '提交成功', icon: 'success' });
            }).catch(err => {
                console.error('提交失败', err);
                uni.showToast({ title: '提交失败，请稍后重试', icon: 'none' });
            });
        }
    }
}
</script>

<style scoped>
.settle-container {
    padding: 30rpx;
    background-color: #f5f5f5;
    min-height: 100vh;
}

.form-title {
    text-align: center;
    font-size: 36rpx;
    font-weight: bold;
    margin-bottom: 40rpx;
    padding: 20rpx 0;
}

.form-item {
    background-color: #fff;
    border-radius: 10rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
}

.label {
    font-size: 28rpx;
    margin-bottom: 20rpx;
    font-weight: bold;
}

.label.required::after {
    content: "*";
    color: #ff4d4f;
    margin-left: 10rpx;
}

.input {
    height: 80rpx;
    border: 1rpx solid #e0e0e0;
    border-radius: 10rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
}

.radio-group {
    display: flex;
    gap: 40rpx;
}

.radio-item {
    display: flex;
    align-items: center;
    font-size: 28rpx;
}

.picker-input {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 80rpx;
    border: 1rpx solid #e0e0e0;
    border-radius: 10rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
    color: #333;
}

.placeholder {
    color: #999;
}

.textarea {
    width: 100%;
    height: 200rpx;
    border: 1rpx solid #e0e0e0;
    border-radius: 10rpx;
    padding: 20rpx;
    font-size: 28rpx;
    box-sizing: border-box;
}

.textarea-count {
    text-align: right;
    font-size: 24rpx;
    color: #999;
    margin-top: 10rpx;
}

.id-card-upload {
    display: flex;
    justify-content: center;
}

.upload-area {
    width: 300rpx;
    height: 200rpx;
    border: 1rpx dashed #ccc;
    border-radius: 10rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}

.upload-area.uploaded {
    border: none;
}

.uploaded-image {
    width: 100%;
    height: 100%;
}

.upload-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.upload-text {
    font-size: 24rpx;
    color: #999;
    margin-top: 10rpx;
}

.city-info {
    font-size: 28rpx;
    color: #333;
    padding: 10rpx 0;
}

.submit-btn {
    background-color: #007AFF;
    color: white;
    border-radius: 10rpx;
    margin-top: 50rpx;
    font-size: 32rpx;
}
</style>