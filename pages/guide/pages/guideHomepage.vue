<template>
    <view class="guide-homepage">
        <!-- 页面标题 -->
        <view class="fixed-title">
            <!-- 返回按钮 -->
            <view class="back-btn" @click="navigateBack">
                <image src="/static/icon/back.png" mode="aspectFill" class="back-icon"></image>
            </view>

            <view class="title">
                向导详情
            </view>
        </view>

        <!-- 轮播图 -->
        <swiper class="swiper" autoplay interval="3000" duration="500">
            <swiper-item v-for="(item, index) in swiperImages" :key="index">
                <image :src="item" mode="aspectFill" class="swiper-image"></image>
            </swiper-item>
        </swiper>

        <!-- 向导信息区域 -->
        <view class="guide-info-container">
            <!-- 头像和基本信息 -->
            <view class="guide-header">
                <image :src="guide.avatar" mode="aspectFill" class="avatar"></image>
                <view class="" style="display: flex; flex-direction: column;">
                    <view class="guide-name">{{ guide.name }}</view>
                    <view class="guide-tags">
                        <text class="tag">已认证</text>
                        <text class="tag">五级美食向导</text>
                    </view>
                </view>
            </view>

            <!-- 个人资料 -->
            <view class="personal-info">
                <view class="info-title">个人资料</view>
                <view class="info-item">
                    <view class="info-content">
                        <view class="info-row">
                            <text class="label">性别：</text>
                            <text class="value">{{ guide.gender }}</text>
                        </view>
                        <view class="info-row">
                            <text class="label">身高：</text>
                            <text class="value">{{ guide.height }}cm</text>
                        </view>
                        <view class="info-row">
                            <text class="label">电话：</text>
                            <text class="value">{{ guide.phone }}</text>
                        </view>
                    </view>
                    <view class="info-content" style="margin-left: 80rpx;">
                        <view class="info-row">
                            <text class="label">年龄：</text>
                            <text class="value">{{ guide.age }}</text>
                        </view>
                        <view class="info-row">
                            <text class="label">体重：</text>
                            <text class="value">{{ guide.weight }}kg</text>
                        </view>
                    </view>
                </view>
            </view>

            <!-- 自我介绍 -->
            <view class="self-introduction">
                <view class="info-title">自我介绍</view>
                <text class="introduction-text">{{ guide.introduction }}</text>
            </view>

            <!-- 我的相册 -->
            <view class="photo-album">
                <view class="info-title">我的相册</view>
                <scroll-view class="album-grid" scroll-x="true" show-scrollbar="false">
                    <image v-for="(photo, index) in guide.photos" :key="index" :src="photo" mode="aspectFill"
                        class="album-photo" @click="previewPhoto(index)"></image>
                </scroll-view>
            </view>

            <!-- 立即下单按钮 -->
            <view class="order-button">
                <view class="btn-order" @click="placeOrder">立即下单</view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    name: "GuideHomepage",
    data() {
        return {
            // 轮播图数据
            swiperImages: [
                '/static/test/1.jpg',
                '/static/test/2.jpg',
                '/static/test/3.jpg'
            ],

            // 向导信息
            guide: {
                avatar: 'https://example.com/images/avatar.jpg',
                name: '王小二',
                gender: '女',
                age: 30,
                height: 168,
                weight: 60,
                phone: '14725836999',
                introduction: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线路。我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线路。我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线路。',
                photos: [
                    '/static/test/4.jpg',
                    '/static/test/5.jpg',
                    '/static/test/1.jpg',
                    '/static/test/1.jpg',
                    '/static/test/1.jpg',
                    '/static/test/1.jpg',
                    '/static/test/1.jpg',
                    '/static/test/1.jpg',
                    '/static/test/1.jpg',
                ]
            }
        }
    },
    methods: {
        previewPhoto(index) {
            uni.previewImage({
                current: index,
                urls: this.guide.photos
            });
        },

        placeOrder() {
            uni.showToast({
                title: '即将跳转到订单页面',
                icon: 'success'
            });
        },
        navigateBack() {
            uni.navigateBack({
                delta: 1
            })
        }
    }
}
</script>

<style scoped>
.guide-homepage {
    background-color: #fff;
    min-height: 100vh;
}

.fixed-title {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 180rpx;
    line-height: 80rpx;
    text-align: center;
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    background-color: #fff;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
}

.back-btn {
    position: absolute;
    left: 10rpx;
    top: 130rpx;
    transform: translateY(-50%);
    width: 80rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.back-icon {
    width: 18rpx;
    height: 31rpx;
}

.title {
    margin-top: 90rpx;
}

/* 轮播图样式 */
.swiper {
    margin-top: 180rpx;
    width: 100%;
    height: 600rpx;
    border-radius: 20rpx;
    margin-bottom: 20rpx;
    overflow: hidden;
}

.swiper-image {
    width: 100%;
    height: 100%;
}

/* 向导信息容器 */
.guide-info-container {
    position: relative;
    top: -162rpx;
    padding: 20rpx;
    background-color: white;
    border-radius: 40rpx;
    margin-bottom: 20rpx;
}

/* 头像和基本信息 */
.guide-header {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
}

.avatar {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    margin-right: 20rpx;
    border: 2rpx solid #ddd;
}

.guide-name {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.guide-tags {
    display: flex;
    gap: 10rpx;
    margin-top: 10rpx;
}

.tag {
    padding: 4rpx 10rpx;
    background-color: #f0f0f0;
    border-radius: 10rpx;
    font-size: 24rpx;
    color: #666;
}

/* 个人资料 */
.personal-info {
    margin-bottom: 30rpx;
}

.info-item {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
}

.info-content {
    display: flex;
    flex-direction: column;
}

.info-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 15rpx;
}

.info-row {
    display: flex;
    margin-bottom: 15rpx;
}

.label {
    font-size: 28rpx;
    color: #666;
    width: 120rpx;
}

.value {
    font-size: 28rpx;
    color: #333;
    flex: 1;
}

/* 自我介绍 */
.self-introduction {
    margin-bottom: 30rpx;
}

.introduction-text {
    font-size: 28rpx;
    color: #666;
    line-height: 1.5;
}

/* 我的相册 */
.photo-album {
    margin-bottom: 30rpx;
}

.album-grid {
    display: flex;
    flex-direction: row;
    margin-top: 15rpx;
    white-space: nowrap;
}

.album-photo {
    width: 250rpx;
    height: 300rpx;
    border-radius: 10rpx;
    margin-right: 10rpx;
}

.order-button {
    text-align: center;
    margin-top: 20rpx;
}

.btn-order {
    width: 350rpx;
    height: 70rpx;
    background-color: #333;
    color: white;
    font-size: 32rpx;
    border-radius: 40rpx;
    line-height: 70rpx;
    border: none;
    margin: 20rpx auto;
}
</style>