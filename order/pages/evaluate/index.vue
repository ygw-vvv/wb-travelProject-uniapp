<template>
    <view class="evaluate-page">
        <!-- 页面标题 -->
        <view class="evaluate-header">
            <text class="evaluate-title">和美食向导王小二同行感觉怎么样？</text>
            <view class="evaluate-info">
                <text>出发时间：2025/11/8</text>
                <text>目的地：翠屏山</text>
            </view>
        </view>

        <!-- 星级评分 -->
        <view class="star-rating">
            <view class="star-item" v-for="(star, index) in stars" :key="index" @click="selectStar(index)">
                <image
                    :src="star.selected ? '/order/static/ing/pentagram.png' : '/order/static/ing/pentagram_active.png'"
                    class="star-icon" mode="aspectFit"></image>
            </view>
        </view>

        <!-- 评论输入框 -->
        <view class="comment-box">
            <textarea v-model="comment" placeholder="请您对本次向导留言..." class="comment-input" maxlength="200" />
            <text class="comment-count">{{ comment.length }}/200</text>
        </view>

        <!-- 提交按钮 -->
        <button class="submit-btn" @click="submitEvaluation" :disabled="!selectedStar || !comment.trim()">
            提交
        </button>
    </view>
</template>

<script>
export default {
    data() {
        return {
            stars: Array(5).fill(null).map(() => ({ selected: false })),
            selectedStar: null,
            comment: '',
            orderId: '885533', // 假设订单ID
            guideId: '123456', // 假设向导ID
        }
    },
    methods: {
        selectStar(index) {
            // 点击哪个星星就点亮它和它前面的所有星星
            const newStars = [];
            for (let i = 0; i < this.stars.length; i++) {
                newStars.push({
                    selected: i <= index
                });
            }
            this.stars = newStars;
            this.selectedStar = index + 1;
        },
        submitEvaluation() {
            if (!this.selectedStar) {
                uni.showToast({
                    title: '请选择评分',
                    icon: 'none'
                });
                return;
            }

            if (!this.comment.trim()) {
                uni.showToast({
                    title: '请输入评价内容',
                    icon: 'none'
                });
                return;
            }

            // 发送评价请求
            this.$http({
                url: `/order/evaluate`,
                method: 'POST',
                data: {
                    orderId: this.orderId,
                    guideId: this.guideId,
                    rating: this.selectedStar,
                    comment: this.comment
                }
            }).then(() => {
                uni.showToast({
                    title: '评价成功',
                    icon: 'success'
                });
                // 跳转回上一页或首页
                setTimeout(() => {
                    uni.navigateBack();
                }, 1500);
            }).catch(() => {
                uni.showToast({
                    title: '评价失败，请重试',
                    icon: 'none'
                });
            });
        }
    }
}
</script>

<style>
.evaluate-page {
    padding: 30rpx;
    background-color: #f8f8f8;
    min-height: 100vh;
}

.evaluate-header {
    margin-bottom: 40rpx;
    text-align: center;
}

.evaluate-title {
    font-size: 36rpx;
    color: #333;
    margin-bottom: 10rpx;
}

.evaluate-info {
    font-size: 28rpx;
    color: #999;
    display: flex;
    justify-content: space-between;
}

.star-rating {
    display: flex;
    justify-content: center;
    margin: 40rpx 0;
}

.star-item {
    margin: 0 10rpx;
    width: 81rpx;
    height: 77rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}

.star-icon {
    width: 81rpx;
    height: 77rpx;
}

.comment-box {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 60rpx;
    position: relative;
}

.comment-input {
    width: 100%;
    height: 200rpx;
    font-size: 28rpx;
    line-height: 40rpx;
    color: #333;
    border: none;
    outline: none;
    resize: none;
    background-color: transparent;
}

.comment-count {
    position: absolute;
    right: 30rpx;
    bottom: 30rpx;
    font-size: 24rpx;
    color: #999;
}

.submit-btn {
    width: 100%;
    height: 80rpx;
    background-color: #333;
    color: #fff;
    font-size: 32rpx;
    border-radius: 40rpx;
    margin-top: 20rpx;
    border: none;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.submit-btn:disabled {
    background-color: #999;
    opacity: 0.7;
}
</style>