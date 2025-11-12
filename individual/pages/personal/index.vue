<template>
    <view class="personal-page">
        <!-- 头像区域 -->
        <view class="avatar-section">
            <view class="avatar-title">
                <text class="label">头像</text>
                <image-upload :maxCount="1" :thumbSize="60" :onSuccess="handleAvatarUpload">
                    <image class="avatar-img" :src="avatarUrl || '/individual/static/img/photo1.jpg'"
                        mode="aspectFill" />
                </image-upload>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 姓名 -->
        <view class="info-item">
            <text class="label">姓名</text>
            <input class="value" v-model="name" placeholder="请输入姓名" />
        </view>

        <!-- 性别 -->
        <view class="info-item">
            <view class="avatar-title">
                <text class="label">性别</text>
                <view class="uni-list-cell-db">
                    <picker @change="bindGenderChange" :value="genderIndex" :range="genderArray">
                        <view class="uni-input">{{ genderArray[genderIndex] }}</view>
                    </picker>
                </view>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 年龄 -->
        <view class="info-item">
            <view class="avatar-title">
                <text class="label">年龄</text>
                <picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
                    <view class="uni-input">{{ age }}岁</view>
                </picker>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 身高 -->
        <view class="info-item">
            <text class="label">身高</text>
            <input class="value" v-model="height" placeholder="请输入身高" />
        </view>

        <!-- 体重 -->
        <view class="info-item">
            <text class="label">体重</text>
            <input class="value" v-model="weight" placeholder="请输入体重" />
        </view>

        <!-- 自我介绍 -->
        <view class="info-item">
            <text class="label">自我介绍</text>
            <textarea style="height: 200rpx;" class="value" v-model="introduction" :maxlength="100"
                placeholder="请输入自我介绍"></textarea>
        </view>

        <!-- 向导标签 -->
        <view class="info-item">
            <view class="avatar-title">
                <text class="label">向导标签</text>
                <view class="uni-list-cell-db">
                    <picker @change="bindTagChange" :value="tagIndex" :range="tagArray">
                        <view class="uni-input">{{ tagArray[tagIndex] }}</view>
                    </picker>
                </view>
            </view>
            <image class="arrow-icon" src="/individual/static/icon/right.png" />
        </view>

        <!-- 我的相册 -->
        <view class="album-section">
            <text class="section-title">我的相册</text>
            <view class="album-container">
                <!-- 已上传的图片 -->
                <view v-for="(image, index) in albumImages" :key="index" class="album-item">
                    <image class="album-img" :src="image" mode="aspectFill" />
                    <view class="delete-btn" @click="removeAlbumImage(index)">
                        <text class="delete-text">×</text>
                    </view>
                </view>

                <!-- 上传按钮（根据剩余数量显示） -->
                <image-upload  :maxCount="1" :thumbSize="120"
                    :onSuccess="(file, res) => handleAlbumUpload(res)">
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
            avatarUrl: '',
            name: '王小二',
            genderArray: ['男', '女'],
            genderIndex: 1, // 默认选中"女"
            date: '1994-11-10',
            age: 30,
            height: '160',
            weight: '60',
            introduction: '这是一段自我介绍这是一段自我介绍这是一段自我介绍这是一段自我介绍这是一段自我介绍这是一段自我介绍这是一段自我介绍这是一段自我介绍',
            tagArray: ['景点向导', '美食向导', '娱乐向导'],
            tagIndex: 1, // 默认选中"美食向导"
            albumImages: [] // 相册图片数组
        }
    },
    computed: {
        startDate() {
            return '1950-01-01';
        },
        endDate() {
            const now = new Date();
            return `${now.getFullYear() - 18}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        },
        // 计算还可以上传的图片数量（最多5张）
        remainingUploads() {
            return Math.max(0, 5 - this.albumImages.length);
        },
        // 表单验证：检查必填项是否完整
        isFormValid() {
            return (
                this.avatarUrl && 
                this.name.trim() && 
                this.height && 
                this.weight && 
                this.introduction.trim()
            );
        }
    },
    methods: {
        handleAvatarUpload(file, res) {
            console.log('头像上传成功:', res);
            this.avatarUrl = res.data.originUrl;
        },
        handleAlbumUpload(res) {
            console.log('相册上传成功:', res);
            const imageUrl = res.data.originUrl;
            if (imageUrl) {
                this.albumImages.push(imageUrl);
            }
        },
        removeAlbumImage(index) {
            // 删除指定索引的图片
            this.albumImages.splice(index, 1);
        },
        bindGenderChange(e) {
            this.genderIndex = e.detail.value;
        },
        bindDateChange(e) {
            this.date = e.detail.value;
            // 计算年龄
            const birthYear = new Date(this.date).getFullYear();
            const currentYear = new Date().getFullYear();
            this.age = currentYear - birthYear;
        },
        bindTagChange(e) {
            this.tagIndex = e.detail.value;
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
                avatarUrl: this.avatarUrl,
                name: this.name,
                gender: this.genderArray[this.genderIndex],
                age: this.age,
                height: this.height,
                weight: this.weight,
                introduction: this.introduction,
                guideTag: this.tagArray[this.tagIndex],
                albumImages: this.albumImages
            };

            console.log('提交数据:', submitData);
            
            // 这里可以调用实际的提交接口
            uni.showToast({
                title: '提交成功',
                icon: 'success'
            });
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
</style>