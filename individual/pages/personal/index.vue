<template>
    <view class="personal-page">
        <!-- 头像区域 -->
        <view class="avatar-section">
            <view class="avatar-title">
                <text class="label">头像</text>
                <image-upload :maxCount="1" :thumbSize="60" :onSuccess="handleAvatarUpload">
                    <image class="avatar-img"
                        :src="formInfo.avatarUrl || userInfo.headImage || '/individual/static/img/defaultAvatar.png'"
                        mode="aspectFill" />
                </image-upload>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 姓名 -->
        <view class="info-item">
            <text class="label">姓名</text>
            <input class="value" v-model="formInfo.userName" placeholder="请输入姓名" />
        </view>

        <!-- 性别 -->
        <view class="info-item">
            <view class="avatar-title">
                <text class="label">性别</text>
                <view class="uni-list-cell-db">
                    <picker @change="bindGenderChange" :value="formInfo.sex" :range="genderArray">
                        <view class="uni-input">{{ genderArray[formInfo.sex] }}</view>
                    </picker>
                </view>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 年龄 -->
        <view class="info-item">
            <view class="avatar-title">
                <text class="label">年龄</text>
                <picker mode="date" :value="formInfo.birthday" :start="startDate" :end="endDate"
                    @change="bindDateChange">
                    <view class="uni-input">{{ formInfo.age }}岁</view>
                </picker>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 身高 -->
        <view class="info-item">
            <text class="label">身高</text>
            <input class="value" v-model="formInfo.height" placeholder="请输入身高" />
        </view>

        <!-- 体重 -->
        <view class="info-item">
            <text class="label">体重</text>
            <input class="value" v-model="formInfo.weight" placeholder="请输入体重" />
        </view>

        <!-- 自我介绍 -->
        <view class="info-item introduction-item">
            <text class="label">自我介绍</text>
            <textarea style="height: 200rpx;" class="value" v-model="formInfo.introduction" :maxlength="100"
                placeholder="请输入自我介绍"></textarea>
        </view>

        <!-- 向导标签 -->
        <view class="info-item">
            <view class="avatar-title">
                <text class="label">向导标签</text>
                <view class="uni-list-cell-db">
                    <picker @change="bindTagChange" :value="formInfo.tagIndex" :range="tagArray" range-key="label">
                        <view class="uni-input">{{ tagArray[formInfo.tagIndex]?.label || '' }}</view>
                    </picker>
                </view>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 我的相册 -->
        <view class="album-section">
            <text class="section-title">上传背景图</text>
            <view class="album-container">
                <!-- 已上传的图片 -->
                <view v-for="(image, index) in formInfo.albumImages" :key="index" class="album-item">
                    <image class="album-img" :src="image" mode="aspectFill" />
                    <view class="delete-btn" @click="removeAlbumImage(index)">
                        <text class="delete-text">×</text>
                    </view>
                </view>

                <!-- 上传按钮（根据剩余数量显示） -->
                <image-upload :maxCount="1" :thumbSize="120" :onSuccess="(file, res) => handleAlbumUpload(res)">
                    <view class="add-btn">
                        <text class="add-text">+</text>
                    </view>
                </image-upload>
            </view>
        </view>

        <!-- 提交 -->
        <button class="subBth" :class="{ active: isFormValid }" @click="submit()" :disabled="!isFormValid">
            提交
        </button>
    </view>
</template>

<script>
export default {
    data() {
        return {
            // 表单数据
            formInfo: {
                avatarUrl: '',
                userName: '',
                sex: 0,
                birthday: '',
                age: '',
                height: '',
                weight: '',
                introduction: '',
                tagIndex: 0,
                albumImages: []
            },
            genderArray: ['女', '男'],
            tagArray: []
        }
    },
    computed: {
        // 获取向导个人信息
        userInfo() {
            return this.userStore.userInfo;
        },
        startDate() {
            return '1950-01-01';
        },
        endDate() {
            const now = new Date();
            return `${now.getFullYear() - 18}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        },
        isFormValid() {
            return (
                (this.formInfo.avatarUrl || this.userInfo.headImage) &&
                this.formInfo.userName.trim() &&
                this.formInfo.height &&
                this.formInfo.weight &&
                this.formInfo.introduction.trim()
            );
        }
    },
    onLoad() {
        this.getGuideTypes();
        this.initFormData();
        console.log(this.userInfo);
        console.log('提交数据:', this.userInfo);
    },
    methods: {
        // 获取向导分类
        getGuideTypes() {
            this.$http({
                url: '/index/wizardType/page',
                method: 'GET',
                data: {
                    pageNum: 1,
                    pageSize: 100,
                }
            }).then(res => {
                console.log("获取向导分类成功：", res);
                if (res) {
                    this.tagArray = res.records.map(item => {
                        return {
                            label: item.typeName,
                            value: item.wizardTypeId
                        }
                    });
                    console.log('转换后的tagArray:', this.tagArray);
                    // 获取向导详情
                    this.getGuideInfo();
                }
            }).catch(e => {
                console.log("获取向导分类失败：", e);
            })
        },

        // 获取向导详情
        getGuideInfo() { 
            let guideId = this.userInfo.guideId;
            console.log('向导id：', guideId);
            this.$http({
                url: '/guide/' + guideId,
                method: 'GET',
            }).then(res => { 
                console.log("获取向导详情成功：", res);
                if (res) {
                    this.fillFormData(res);
                }
            }).catch(e => {
                console.log("获取向导详情失败：", e);
            })
        },

        // 填充表单数据
        fillFormData(data) {
            this.formInfo = {
                ...this.formInfo,
                avatarUrl: data.img || '',
                userName: data.wizardName || '',
                sex: data.sex !== undefined ? data.sex : 0,
                age: data.age || '',
                height: data.height || '',
                weight: data.weight || '',
                introduction: data.description || '',
                albumImages: data.backgroundImgs ? data.backgroundImgs.split(',') : []
            };
            
            // 设置生日日期（如果需要）
            if (data.age) {
                const currentYear = new Date().getFullYear();
                const birthYear = currentYear - data.age;
                this.formInfo.birthday = `${birthYear}-01-01`; // 默认设置为年初
            }
            
            // 设置向导标签
            if (data.wizardType && this.tagArray.length > 0) {
                const tagIndex = this.tagArray.findIndex(tag => tag.value === data.wizardType);
                this.formInfo.tagIndex = tagIndex >= 0 ? tagIndex : 0;
            }
        },

        initFormData() {
            // 根据userInfo初始化表单
            this.formInfo.avatarUrl = this.userInfo.headImage || '';
            this.formInfo.userName = this.userInfo.userName || '';
            this.formInfo.sex = this.userInfo.sex || 0;
        },

        handleAvatarUpload(file, res) {
            console.log('头像上传成功:', res);
            this.formInfo.avatarUrl = res.data.originUrl;
        },
        handleAlbumUpload(res) {
            console.log('相册上传成功:', res);
            const imageUrl = res.data.originUrl;
            if (imageUrl) {
                this.formInfo.albumImages.push(imageUrl);
            }
        },
        removeAlbumImage(index) {
            this.formInfo.albumImages.splice(index, 1);
        },
        bindGenderChange(e) {
            this.formInfo.sex = e.detail.value;
        },
        bindDateChange(e) {
            this.formInfo.birthday = e.detail.value;
            const birthYear = new Date(this.formInfo.birthday).getFullYear();
            const currentYear = new Date().getFullYear();
            this.formInfo.age = currentYear - birthYear;
        },
        bindTagChange(e) {
            this.formInfo.tagIndex = e.detail.value;
        },
        submit() {
            if (!this.isFormValid) {
                uni.showToast({
                    title: '请完善必填信息',
                    icon: 'none'
                });
                return;
            }
            
            // 构造提交数据
            const submitData = {
                id: this.userInfo.id,// 用户id
                img: this.formInfo.avatarUrl, // 头像
                wizardName: this.formInfo.userName, // 姓名
                sex: this.formInfo.sex, // 性别
                age: this.formInfo.age, // 年龄
                height: this.formInfo.height, // 身高
                weight: this.formInfo.weight, // 体重
                description: this.formInfo.introduction,// 简介
                wizardType: this.tagArray[this.formInfo.tagIndex].value,// 向导标签
                backgroundImgs: this.formInfo.albumImages.join(','),// 相册图片
            };

            this.$http({
                url: '/authen/update',
                data: submitData,
                method: 'POST'
            }).then(res => {
                console.log(res);
                if (res) {
                    uni.showToast({
                        title: '提交成功',
                        icon: 'success'
                    });

                   setTimeout(() => {
                        uni.navigateBack({delta: 1,});
                    }, 1000);
                } else {
                    uni.showToast({
                        title: '提交失败',
                        icon: 'none'
                    });
                }
            })
        }
    }
}
</script>

<style scoped>
.personal-page {
    background-color: white;
    padding: 30rpx;
}

.avatar-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20rpx;
    border-bottom: 1px solid #EEEEEE;
}

.avatar-title {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.avatar-img {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    margin-left: 50rpx;
}

.arrow-icon {
    width: 13rpx;
    height: 22rpx;
    margin-left: 110rpx;
}

.info-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 0;
    border-bottom: 1px solid #EEEEEE;
}

.label {
    width: 170rpx;
    font-size: 32rpx;
    color: #333;
}

.value {
    font-size: 32rpx;
    color: #999999;
    flex: 1;
    margin-left: 50rpx;
}

.uni-input {
    font-size: 32rpx;
    color: #999999;
    flex: 1;
    margin-left: 50rpx;
    text-align: right;
}

.album-section {
    margin-top: 40rpx;
    margin-bottom: 40rpx;
}

.section-title {
    font-size: 32rpx;
    color: #333;
    margin-bottom: 20rpx;
}

.album-container {
    margin-top: 20rpx;
    display: flex;
    gap: 20rpx;
    flex-wrap: wrap;
}

.album-item {
    position: relative;
}

.album-img {
    width: 160rpx;
    height: 160rpx;
    border-radius: 16rpx;
}

.add-btn {
    position: relative;
    width: 160rpx;
    height: 160rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2rpx dashed #ccc;
    border-radius: 8rpx;
}

.add-text {
    font-size: 48rpx;
    color: #999;
}

.delete-btn {
    position: absolute;
    top: -15rpx;
    right: -15rpx;
    width: 40rpx;
    height: 40rpx;
    background-color: #ff4d4f;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
}

.delete-text {
    color: white;
    font-size: 40rpx;
    font-weight: bold;
    line-height: 1;
}

.popup-content {
    padding: 40rpx;
    text-align: center;
}

.popup-title {
    font-size: 32rpx;
    color: #333;
    margin-bottom: 30rpx;
}

.popup-option {
    font-size: 32rpx;
    color: #333;
    padding: 20rpx 0;
    border-bottom: 1px solid #eee;
}

.subBth {
    width: 588rpx;
    height: 80rpx;
    border-radius: 40rpx;
    background: #999999;
    margin: 20rpx auto;
    line-height: 80rpx;
    text-align: center;
    color: #FFFFFF;
    border: 1px solid #999999;
}

.subBth.active {
    background: #333333;
}

.subBth:disabled {
    opacity: 0.6;
}

.introduction-item {
    display: flex;
    flex-direction: row;
    align-items: start !important;
}
</style>