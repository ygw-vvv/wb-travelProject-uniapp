<template>
    <view class="container">
        <!-- 固定标题栏 -->
        <view class="fixed-title">
            <!-- 返回按钮 -->
            <view class="back-btn" @click="navigateBack">
                <image src="/static/icon/back.png" mode="aspectFill" class="back-icon"></image>
            </view>

            <view class="title">
                {{ pageTitle }}
            </view>
        </view>

        <!-- 内容区域 -->
        <view class="content-wrapper">
            <!-- 向导列表 -->
            <view class="guide-list-container">
                <scroll-view class="guide-scroll-container" scroll-y="true">
                    <view class="guide-list">
                        <view class="guide-item" v-for="(item, index) in guideList" :key="index" @click="handleClick(item)">
                            <view class="guide-avatar">
                                <image :src="item.avatar" mode="aspectFill" class="avatar-img"></image>
                            </view>
                            <view class="guide-content">
                                <view class="guide-header">
                                    <text class="guide-name">{{ item.wizardName }}</text>
                                </view>
                                <view class="guide-description">
                                    <text class="description-text">{{ item.description }}</text>
                                </view>
                                <view class="guide-actions">
                                    <view class="order-btn" @click.stop="handleOrder(item)">
                                        立即下单
                                    </view>
                                </view>
                            </view>
                        </view>
                    </view>
                </scroll-view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            pageTitle: '',
            guideList: [],
            loading: false
        }
    },
    onLoad(options) {
        // 获取传入的参数
        this.pageTitle = options.title || '景点向导';

        // 使用模拟数据
        this.guideList = [
            {
                avatar: '/static/test/1.jpg',
                wizardName: '王小二',
                description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                id: 1
            },
            {
                avatar: '/static/test/2.jpg',
                wizardName: '王小二',
                description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                id: 2
            },
            {
                avatar: '/static/test/3.jpg',
                wizardName: '王小二',
                description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                id: 3
            },
            {
                avatar: '/static/test/4.jpg',
                wizardName: '王小二',
                description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                id: 4
            },
            {
                avatar: '/static/test/5.jpg',
                wizardName: '王小二',
                description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                id: 5
            },
            {
                avatar: '/static/test/1.jpg',
                wizardName: '王小二',
                description: '我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...',
                id: 6
            }
        ];
    },
    methods: {
        handleSearch(value) {
            console.log('搜索:', value);
            // 可以在这里实现搜索功能
        },
        handleOrder(item) {
            console.log('下单:', item);
            // 跳转到订单页面
            uni.navigateTo({
                url: `/pages/guide/pages/appointment?guideId=${item.id}&name=${item.wizardName}`
            });
        },
        // 点击向导项
        handleClick(item) {
            console.log('点击:', item);
            // 跳转到向导详情页
            uni.navigateTo({
                url: `/pages/guide/pages/guideHomepage?guideId=${item.id}&name=${item.wizardName}`
            });
        },
        // 返回上一页
        navigateBack() {
            uni.navigateBack({
                delta: 1
            });
        }
    }
}
</script>

<style>
.container {
    background: #fff;
    display: flex;
    flex-direction: column;
}

/* 固定标题样式 */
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
.back-icon{
    width: 18rpx;
    height: 31rpx;
}
.title {
    margin-top: 90rpx;
}

.content-wrapper {
    margin-top: 140rpx;
    background: #fff;
    flex: 1;
    overflow: hidden;
}


.guide-list-container {
    margin-top: 20rpx;
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding: 0 20rpx;
}

.guide-scroll-container {
    height: auto;
    flex: 1;
    overflow-y: auto;
}

.guide-list {
    padding: 20rpx 0;
}

.guide-item {
    display: flex;
    padding: 20rpx 0;
}

.guide-item:last-child {
    border-bottom: none;
}

.guide-avatar {
    width: 228rpx;
    height: 211rpx;
    border-radius: 20rpx;
    overflow: hidden;
    margin-right: 20rpx;
}

.avatar-img {
    width: 100%;
    height: 100%;
    border-radius: 10rpx;
}

.guide-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.guide-header {
    display: flex;
    align-items: center;
}

.guide-name {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.guide-description {
    margin: 10rpx 0;
}

.description-text {
    font-size: 26rpx;
    color: #666;
    line-height: 1.5;
}

.guide-actions {
    margin-top: 10rpx;
}

.order-btn {
    width: 180rpx;
    height: 60rpx;
    background-color: #333;
    color: white;
    border-radius: 30rpx;
    font-size: 24rpx;
    line-height: 60rpx;
    text-align: center;
}
</style>