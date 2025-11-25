<template>
    <view class="guide-page">
        <!-- 头像 -->
        <view class="avatar-wrap">
            <image-upload :maxCount="1" :thumbSize="120" :onSuccess="handleAvatarUpload">
                <view class="avatar-box">
                    <image class="avatar" :src="avatarUrl || '/static/image/defaultAvatar.png'" mode="aspectFill" />
                    <image class="edit-icon" src="/static/icon/edit.png" />
                </view>
            </image-upload>
        </view>

        <!-- 表单列表 -->
        <view class="list">
            <view class="list-item">
                <text class="label">昵称</text>
                <input class="value" v-model="name" placeholder="请输入昵称" />
            </view>

            <view class="list-item">
                <text class="label">联系电话</text>
                <input class="value" v-model="phone" placeholder="请输入联系电话" />
            </view>

            <view class="list-item" @click.stop>
                <view class="item-content">
                    <text class="label">性别</text>
                    <picker @change="bindGenderChange" :value="genderIndex !== '' ? parseInt(genderIndex) : -1"
                        :range="genderArray" range-key="label">
                        <view class="value">{{ (genderIndex !== '' && genderArray[genderIndex] &&
                            genderArray[genderIndex].label) || '请选择性别' }}</view>
                    </picker>
                </view>
                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>
            <view class="list-item" @click.stop>
                <view class="item-content">
                    <text class="label">年龄</text>
                    <picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
                        <view class="value">{{ (date && age) ? age + '岁' : '请选择年龄' }}</view>
                    </picker>
                </view>
                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>

            <view class="list-item">
                <text class="label">身高</text>
                <input class="value" v-model="height" placeholder="请输入身高" />
            </view>

            <view class="list-item">
                <text class="label">体重</text>
                <input class="value" v-model="weight" placeholder="请输入体重" />
            </view>

            <view class="list-item multiline">
                <text class="label">自我介绍</text>
                <textarea class="value textarea" v-model="introduction" :maxlength="200"
                    placeholder="请输入自我介绍"></textarea>
            </view>

            <!-- 向导标签 -->
            <view class="list-item" @click.stop>
                <view class="item-content">
                    <text class="label">向导标签</text>
                    <picker @change="bindTagChange" :value="tagIndex" :range="tagArray" range-key="label">
                        <view class="value">{{ tagArray.length > 0 && tagArray[tagIndex] ? tagArray[tagIndex].label :
                            '请选择向导标签' }}</view>
                    </picker>
                </view>
                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>

            <view class="list-item" @click="openLocation">
                <view class="item-content">
                    <text class="label">我的位置</text>
                    <view class="value location">
                        <image class="loc-icon" src="/static/icon/location.png" />
                        <text>{{ locationText }}</text>
                    </view>
                </view>
                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>

            <!-- 上传营业执照 -->
            <view class="list-item-img upload-row">
                <text class="label">上传营业执照</text>
                <view class="bg-list">
                    <view v-for="(img, idx) in businessLicenseImages" :key="'license' + idx" class="bg-item">
                        <image class="bg-img" :src="img" mode="aspectFill" />
                        <view class="del" @click.stop="removeBusinessLicenseImage(idx)">×</view>
                    </view>

                    <image-upload :maxCount="1" :thumbSize="200"
                        :onSuccess="(file, res) => handleBusinessLicenseUpload(res)">
                        <view class="add-box">
                            <text class="plus">+</text>
                        </view>
                    </image-upload>
                </view>
            </view>

            <!-- 上传背景图 / 相册 -->
            <view class="list-item-img upload-row">
                <text class="label">上传背景图</text>
                <view class="bg-list">
                    <view v-for="(img, idx) in albumImages" :key="'album' + idx" class="bg-item">
                        <image class="bg-img" :src="img" mode="aspectFill" />
                        <view class="del" @click.stop="removeAlbumImage(idx)">×</view>
                    </view>

                    <image-upload :maxCount="5" :thumbSize="200" :onSuccess="(file, res) => handleAlbumUpload(res)">
                        <view class="add-box">
                            <text class="plus">+</text>
                        </view>
                    </image-upload>
                </view>
            </view>
        </view>

        <!-- 底部提交 -->
        <view class="footer">
            <button class="submit" @click="submit">立即入驻</button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            avatarUrl: '',
            name: '',
            genderArray: [{
                value: '0',
                label: '男'
            }, {
                value: '1',
                label: '女'
            }],
            genderIndex: "",
            date: '',
            age: "",
            height: '',
            weight: '',
            introduction: '',
            tagArray: [],
            tagIndex: 0,
            albumImages: [], // 背景图数组
            businessLicenseImages: [], // 营业执照数组
            locationText: '',
            phone: '',
            locationLng: '',
            locationLat: ''
        }
    },
    computed: {
        startDate() {
            return '1950-01-01';
        },
        endDate() {
            const now = new Date();
            return `${now.getFullYear() - 18}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        }
    },
    mounted() {
        this.getCurrentLocation()
        this.getGuideCategories()
    },
    methods: {
        // 获取向导分类
        getGuideCategories() {
            this.$http({
                url: '/guide/categories/list',
                method: 'GET',
            }).then(res => {
                console.log(res, '向导分类')
                if (res) {
                    this.tagArray = res.map(item => ({
                        value: item.wizardTypeId,
                        label: item.typeName
                    }));
                    console.log('转换后的tagArray:', this.tagArray);
                }
            }).catch(err => {
                console.error('获取向导分类失败', err);
                uni.showToast({ title: '获取向导分类失败，请稍后重试', icon: 'none' });
            })
        },

        // 获取当前经纬度
        getCurrentLocation() {
            uni.getLocation({
                type: 'wgs84',
                success: (res) => {
                    this.locationLng = res.longitude
                    this.locationLat = res.latitude
                    // 调用后端逆解析地址接口
                    this.$http({
                        url: "/system/geocoder",
                        method: "GET",
                        data: {
                            lat: res.latitude,
                            lng: res.longitude,
                        }
                    }).then(res => {
                        console.log(res, '逆解析地址')
                        this.locationText = res.result.address
                    })
                }
            });
        },

        // 上传头像
        handleAvatarUpload(file, res) {
            if (res && res.data && res.data.originUrl) {
                this.avatarUrl = res.data.originUrl;
            }
        },

        // 上传营业执照
        handleBusinessLicenseUpload(res) {
            if (res && res.data && res.data.originUrl) {
                if (this.businessLicenseImages.length < 1) {
                    this.businessLicenseImages.push(res.data.originUrl);
                } else {
                    uni.showToast({ title: '只能上传一张营业执照', icon: 'none' });
                }
            }
        },

        // 删除营业执照
        removeBusinessLicenseImage(index) {
            this.businessLicenseImages.splice(index, 1);
        },

        // 上传背景图
        handleAlbumUpload(res) {
            if (res && res.data && res.data.originUrl) {
                if (this.albumImages.length < 5) {
                    this.albumImages.push(res.data.originUrl);
                } else {
                    uni.showToast({ title: '最多上传5张背景图', icon: 'none' });
                }
            }
        },

        // 删除背景图
        removeAlbumImage(index) {
            this.albumImages.splice(index, 1);
        },

        // 选择性别
        bindGenderChange(e) {
            this.genderIndex = e.detail.value;
        },

        // 选择出生日期
        bindDateChange(e) {
            this.date = e.detail.value;
            const birthYear = new Date(this.date).getFullYear();
            this.age = new Date().getFullYear() - birthYear;
        },

        // 选择标签
        bindTagChange(e) {
            this.tagIndex = e.detail.value;
        },

        // 打开地图选择位置
        openLocation() {
            uni.chooseLocation({
                success: (res) => {
                    this.locationText = res.name || (res.address || '已选位置');
                    this.locationLng = res.longitude
                    this.locationLat = res.latitude
                }
            })
        },

        // 验证手机号格式
        validatePhone(phone) {
            const phoneRegex = /^1[3-9]\d{9}$/;
            return phoneRegex.test(phone);
        },
        // 提交
        submit() {
            // 基本非空验证
            if (!this.avatarUrl) {
                uni.showToast({ title: '请上传头像', icon: 'none' });
                return;
            }

            if (!this.name.trim()) {
                uni.showToast({ title: '请输入昵称', icon: 'none' });
                return;
            }

            if (!this.phone) {
                uni.showToast({ title: '请输入联系电话', icon: 'none' });
                return;
            }

            if (!this.validatePhone(this.phone)) {
                uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
                return;
            }

            if (this.genderIndex === '') {
                uni.showToast({ title: '请选择性别', icon: 'none' });
                return;
            }

            if (this.age === '') {
                uni.showToast({ title: '请选择年龄', icon: 'none' });
                return;
            }

            if (this.businessLicenseImages.length === 0) {
                uni.showToast({ title: '请上传营业执照', icon: 'none' });
                return;
            }

            if (!this.locationText) {
                uni.showToast({ title: '请选择位置', icon: 'none' });
                return;
            }

            // 检查向导标签是否已选择
            if (!this.tagArray[this.tagIndex]) {
                uni.showToast({ title: '请选择向导标签', icon: 'none' });
                return;
            }

            const payload = {
                img: this.avatarUrl,
                wizardName: this.name,
                phone: this.phone,
                sex: this.genderArray[this.genderIndex].value,
                age: this.age,
                height: this.height,
                weight: this.weight,
                description: this.introduction,
                wizardTypeId: this.tagArray[this.tagIndex].value,
                locationName: this.locationText,
                backgroundImages: this.albumImages.join(','),
                businessLicense: this.businessLicenseImages.join(','), // 添加营业执照字段
                locationLng: this.locationLng,
                locationLat: this.locationLat
            };

            console.log('提交数据', payload);
            this.$http({
                url: '/guide/apply',
                method: 'POST',
                data: payload
            }).then(res => {
                console.log('提交成功', res);
                uni.showToast({ title: '提交成功，等待审核', icon: 'success' });
                setTimeout(() => {
                    uni.navigateBack({
                        delta: 2,
                    });
                }, 1500);
            }).catch(err => {
                console.error('提交失败', err);
                uni.showToast({ title: '提交失败，请稍后重试', icon: 'none' });
            })
        }
    }
}
</script>

<style scoped>
.guide-page {
    background: #fff;
    min-height: 100vh;
    padding-bottom: 120rpx;
}

.avatar-wrap {
    display: flex;
    justify-content: center;
    padding: 20rpx 0 10rpx;
}

.avatar-box {
    position: relative;
    width: 160rpx;
    height: 160rpx;
    border-radius: 80rpx;
    overflow: hidden;
}

.avatar {
    width: 100%;
    height: 100%;
}

.edit-icon {
    position: absolute;
    right: 26rpx;
    bottom: 21rpx;
    width: 44rpx;
    height: 44rpx;
}

.list {
    margin-top: 10rpx;
    background: #fff;
}

.list-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 26rpx 30rpx;
    border-bottom: 1px solid #f0f0f0;
}

.list-item-img {
    display: flex;
    flex-direction: column;
    padding: 26rpx 30rpx;
    border-bottom: 1px solid #f0f0f0;
}

.item-content {
    display: flex;
    flex-direction: row;
    align-content: center;
}

.label {
    width: 210rpx;
    color: #333;
    font-size: 28rpx;
}

.value {
    flex: 1;
    color: #999;
    font-size: 30rpx;
}

.value input,
.value textarea,
.value .uni-input {
    text-align: right;
}

.arrow {
    width: 14rpx;
    height: 22rpx;
    margin-left: 10rpx;
}

.multiline {
    align-items: flex-start;
}

.textarea {
    width: 64%;
    height: 200rpx;
    font-size: 28rpx;
    color: #666;
    text-align: left;
    border: none;
    resize: none;
}

.location {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10rpx;
}

.loc-icon {
    width: 28rpx;
    height: 28rpx;
    margin-right: 8rpx;
}

.upload-row .bg-list {
    display: flex;
    align-items: center;
    gap: 18rpx;
    margin-top: 20rpx;
    flex: 1;
}

.bg-item {
    position: relative;
    width: 160rpx;
    height: 120rpx;
    border-radius: 8rpx;
    overflow: hidden;
}

.bg-img {
    width: 100%;
    height: 100%;
}

.del {
    position: absolute;
    top: 0;
    right: 0;
    width: 40rpx;
    height: 40rpx;
    background: #ff4d4f;
    color: #fff;
    border-radius: 20rpx;
    text-align: center;
    line-height: 40rpx;
    font-size: 34rpx;
    z-index: 10;
}

.add-box {
    width: 160rpx;
    height: 160rpx;
    border: 2rpx dashed #e6e6e6;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.plus {
    font-size: 56rpx;
    color: #ccc;
}

.footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 28rpx;
    padding: 0 30rpx;
}

.submit {
    width: 100%;
    height: 86rpx;
    border-radius: 43rpx;
    background: #333;
    color: #fff;
    font-size: 32rpx;
    border: none;
}

.submit.disabled {
    opacity: 0.6;
    background: #e6e6e6;
}
</style>