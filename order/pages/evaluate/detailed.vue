<template>
    <view class="evaluate-page">
        <!-- 页面标题 -->
        <view class="evaluate-header">
            <text class="evaluate-title">和向导{{ orderDetail.guideName }}同行感觉怎么样？</text>
            <view class="evaluate-info">
                <text>出发时间：{{ formatCouponTime(orderDetail.serviceStartTime) }}</text>
                <text>目的地：{{ orderDetail.destination }}</text>
            </view>
        </view>

        <!-- 星级评分 -->
        <view class="star-rating">
            <!-- 已评价订单：只读显示 -->
            <view v-if="isEvaluated" class="stars-read-only">
                <uni-rate :readonly="true" :value="selectedStar" :max="5" :size="60" />
            </view>

            <!-- 待评价订单：可编辑 -->
            <view v-else class="stars-editable">
                <uni-rate :readonly="false" :value="selectedStar" :max="5" :size="60" @change="onStarChange"
                    allow-half />
            </view>
        </view>

        <!-- 评论输入框 -->
        <view class="comment-box">
            <textarea v-model="comment" :disabled="isEvaluated" placeholder="请您对本次向导留言..." class="comment-input"
                maxlength="200" />
            <text class="comment-count">{{ comment.length }}/200</text>
        </view>

        <!-- 提交按钮 -->
        <button class="submit-btn" @click="submitEvaluation" :disabled="isEvaluated || !selectedStar || !comment.trim()"
            v-if="!isEvaluated">
            提交
        </button>

        <!-- 已评价提示 -->
        <view v-if="isEvaluated" class="evaluated-tip">
            您已完成评价
        </view>
    </view>
</template>

<script>
import { formatDateTime } from '@/common/date.js'
export default {
    data() {
        return {
            selectedStar: 0,
            comment: '',
            sn: '',
            isEvaluated: false, // 标识是否已评价
            orderStatus: '',    // 订单状态
            orderId: '',        // 订单ID
            guideId: '',       // 向导ID
            orderDetail: {},
        }
    },
    onLoad(options) {
        this.orderDetail = JSON.parse(options.order);
        this.sn = options.orderNo;
        console.log('订单编号:', this.sn);
        this.orderStatus = options.status;
        this.guideId = options.guideId;
        console.log('向导ID:', this.guideId);

        // 判断是否已评价
        this.isEvaluated = this.orderStatus == 1
        // 获取评价详情
        this.getEvaluateDetail();
    },
    methods: {

        formatCouponTime(time) {
            if (!time) return ''
            return formatDateTime(time)
        },


        // 星级改变事件
        onStarChange(e) {
            this.selectedStar = e.value;
        },

        // 获取评价详情
        getEvaluateDetail() {
            this.$http({
                url: `/tripEvaluation/BySn/${this.sn}`,
                method: 'POST'
            }).then(res => {
                console.log('获取评价详情成功:', res);
                if (res) {
                    const evaluate = res;
                    this.selectedStar = evaluate.avgScore;
                    this.comment = evaluate.content || '';
                } else {
                    uni.showToast({
                        title: res.message || '获取评价详情失败',
                        icon: 'none'
                    });
                }
            }).catch(() => {
                uni.showToast({
                    title: '获取评价详情失败，请重试',
                    icon: 'none'
                });
            });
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
            console.log(this.sn)
            // 发送评价请求
            this.$http({
                url: `/tripEvaluation/addEvaluation`,
                method: 'POST',
                data: {
                    sn: this.sn,
                    targetUid: this.guideId,
                    targetRole: 2,
                    score: this.selectedStar,
                    content: this.comment
                }
            }).then(res => {
                if (res) {
                    uni.showToast({
                        title: '评价成功',
                        icon: 'success'
                    });
                    // 返回上一页
                    setTimeout(() => {
                        uni.navigateBack();
                    }, 1500);
                } else {
                    uni.showToast({
                        title: res.message || '评价失败，请重试',
                        icon: 'none'
                    });
                }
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
    padding: 20rpx 0;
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

.comment-input[disabled] {
    background-color: #f5f5f5;
    color: #666;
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

.evaluated-tip {
    text-align: center;
    color: #666;
    font-size: 28rpx;
    margin-top: 20rpx;
}
</style>