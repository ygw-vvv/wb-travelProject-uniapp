<!-- CouponList.vue -->
<template>
    <view class="coupon-list-container">
        <!-- 筛选 tabs -->
        <view class="filter-tabs">
            <button v-for="tab in tabs" :key="tab.key" :class="{ active: currentTab === tab.key }"
                @click="switchTab(tab.key)">
                {{ tab.name }}
            </button>
        </view>

        <!-- 优惠券列表 -->
        <view class="coupon-list" v-if="filteredCoupons.length > 0">
            <view v-for="coupon in filteredCoupons" :key="coupon.id"
                :class="['coupon-item', getCouponStatusClass(coupon)]">
                <view class="coupon-left">
                    <view class="discount">
                        <text class="amount">{{ formatAmount(coupon) }}</text>
                        <text class="type">{{ getAmountType(coupon) }}</text>
                    </view>
                    <text class="description">{{ getConditionText(coupon) }}</text>
                </view>

                <view class="coupon-middle">
                    <text class="title">{{ coupon.couponName }}</text>
                    <text class="valid-date" v-if="isValidDateRange(coupon)">有效期: {{ formatDateRange(coupon) }}</text>
                    <text class="valid-date" v-else>有效期：{{ coupon.validityDays }}天</text>
                    <text class="usage-condition" v-if="coupon.minAmountType === 1">
                        满{{ coupon.minAmount }}元可用
                    </text>
                </view>

                <view class="coupon-right">
                    <button v-if="currentTab !== 'unclaimed'" :disabled="isCouponDisabled(coupon)"
                        :class="{ disabled: isCouponDisabled(coupon) }" @click="handleCouponAction(coupon)">
                        {{ getCouponButtonText(coupon) }}
                    </button>
                    <button v-else class="claim-btn" @click="claimCoupon(coupon)">
                        立即领取
                    </button>
                </view>
            </view>
        </view>

        <!-- 空状态 -->
        <view class="empty-state" v-else>
            <text>{{ getEmptyMessage() }}</text>
        </view>
    </view>
</template>

<script>
export default {
    name: 'CouponList',
    data() {
        return {
            currentTab: 'unused',
            tabs: [
                { key: 'unused', name: '未使用' },
                { key: 'used', name: '已使用' },
                { key: 'expired', name: '已过期' },
                { key: 'unclaimed', name: '待领取' }
            ],
            coupons: [],
            unclaimedCoupons: [] // 待领取优惠券
        }
    },
    computed: {
        filteredCoupons() {
            if (this.currentTab === 'unused') {
                // 未使用的优惠券：status为0且未过期
                return this.coupons.filter(coupon =>
                    coupon.status === 0 && !this.isExpired(coupon)
                );
            } else if (this.currentTab === 'used') {
                // 已使用的优惠券：status为1
                return this.coupons.filter(coupon =>
                    coupon.status === 1
                );
            } else if (this.currentTab === 'expired') {
                // 已过期的优惠券：status为2或已过期但状态不是已使用
                return this.coupons.filter(coupon =>
                    coupon.status === 2 || (this.isExpired(coupon) && coupon.status !== 1)
                );
            } else if (this.currentTab === 'unclaimed') {
                // 待领取的优惠券
                return this.unclaimedCoupons;
            }
            return [];
        }
    },
    mounted() {
        this.loadData();
    },
    methods: {
        // 加载数据
        loadData() {
            if (this.currentTab === 'unclaimed') {
                this.getUnclaimedCouponData();
            } else {
                this.getCouponData();
            }
        },

        // 获取我的优惠券数据
        getCouponData() {
            this.$http({
                url: '/template/mycouponList',
                method: 'GET',
            }).then((res) => {
                console.log('我的优惠券:', res);
                if (res.code === 200) {
                    this.coupons = res.rows;
                }
            }).catch((err) => {
                console.error('获取优惠券数据失败:', err);
            });
        },

        // 获取待领取优惠券数据
        getUnclaimedCouponData() {
            console.log('获取待领取优惠券数据');
            this.$http({
                url: '/template/list',
                method: 'GET',
            }).then(res => {
                console.log('待领取优惠券:', res);
                if (res.code === 200) {
                    this.unclaimedCoupons = res.rows;
                }
            });
        },

        // 切换筛选 tabs
        switchTab(tab) {
            this.currentTab = tab;
            this.$nextTick(() => {
                this.loadData();
            });
        },

        // 检查优惠券是否过期
        isExpired(coupon) {
            const now = new Date();
            const endTime = new Date(coupon.validEnd);
            return endTime < now;
        },

        // 获取优惠券状态class
        getCouponStatusClass(coupon) {
            if (this.currentTab === 'unclaimed') {
                return 'unclaimed';
            }

            if (coupon.status === 1) {
                return 'used';
            } else if (coupon.status === 2 || this.isExpired(coupon)) {
                return 'expired';
            } else {
                return 'unused';
            }
        },

        // 判断优惠券按钮是否禁用
        isCouponDisabled(coupon) {
            // 已使用、已过期、已作废的优惠券按钮禁用
            return coupon.status === 1 || coupon.status === 2 || coupon.status === 3 || this.isExpired(coupon);
        },

        // 格式化优惠券金额
        formatAmount(coupon) {
            // 如果是折扣券，显示折扣率
            if (coupon.discountRate && coupon.discountRate > 0) {
                return (coupon.discountRate * 10).toFixed(1);
            }
            // 如果是直减券，显示直减金额
            if (coupon.discountAmount && coupon.discountAmount > 0) {
                return coupon.discountAmount;
            }
            return 0;
        },

        // 获取金额类型（元/折）
        getAmountType(coupon) {
            // 如果是折扣券
            if (coupon.discountRate && coupon.discountRate > 0) {
                return '折';
            }
            // 如果是直减券
            if (coupon.discountAmount && coupon.discountAmount > 0) {
                return '元';
            }
            return '元';
        },

        // 获取使用条件文本
        getConditionText(coupon) {
            if (coupon.minAmountType === 0) {
                return '无门槛';
            } else {
                return '有门槛';
            }
        },

        // 检查日期范围是否有效
        isValidDateRange(coupon) {
            try {
                const startDate = new Date(coupon.validStart);
                const endDate = new Date(coupon.validEnd);

                // 检查日期是否有效
                if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
                    return false;
                }

                // 检查格式化后的结果是否有效
                const formatted = this.formatDateRange(coupon);
                return formatted && formatted !== 'NaN.NaN.NaN-NaN.NaN.NaN';
            } catch (e) {
                return false;
            }
        },

        // 格式化日期范围
        formatDateRange(coupon) {
            try {
                const startDate = new Date(coupon.validStart);
                const endDate = new Date(coupon.validEnd);

                // 检查日期是否有效
                if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
                    return '';
                }

                const format = (date) => {
                    const year = date.getFullYear();
                    const month = (date.getMonth() + 1).toString().padStart(2, '0');
                    const day = date.getDate().toString().padStart(2, '0');
                    return `${year}.${month}.${day}`;
                };

                return `${format(startDate)}-${format(endDate)}`;
            } catch (e) {
                return '';
            }
        },

        // 获取优惠券按钮文本
        getCouponButtonText(coupon) {
            if (coupon.status === 1) return '已使用';
            if (coupon.status === 2) return '已过期';
            if (coupon.status === 3) return '已作废';
            if (this.isExpired(coupon)) return '已过期';
            return '立即使用';
        },

        // 处理优惠券操作（使用等）
        handleCouponAction(coupon) {
            if (this.isCouponDisabled(coupon)) {
                return;
            }
            // 这里可以添加使用优惠券的逻辑
            uni.showToast({
                title: '使用优惠券',
                icon: 'none'
            });
        },

        // 领取优惠券
        claimCoupon(coupon) {
            console.log('领取优惠券:', coupon);
            this.$http({
                url: '/template/claimCoupon',
                method: 'POST',
                data: {
                    templateId: coupon.id
                }
            }).then(res => {
                if (res.code === 200) {
                    uni.showToast({
                        title: '领取成功',
                        icon: 'success'
                    });
                    // 重新加载数据
                    this.getUnclaimedCouponData();
                    this.getCouponData();
                } else {
                    uni.showToast({
                        title: res.msg || '领取失败',
                        icon: 'none'
                    });
                }
            }).catch(err => {
                uni.showToast({
                    title: '领取失败',
                    icon: 'none'
                });
            });
        },

        // 获取空状态文案
        getEmptyMessage() {
            switch (this.currentTab) {
                case 'unused':
                    return '暂无可用优惠券';
                case 'used':
                    return '暂无已使用优惠券';
                case 'expired':
                    return '暂无已过期优惠券';
                case 'unclaimed':
                    return '暂无待领取优惠券';
                default:
                    return '暂无优惠券';
            }
        }
    }
}
</script>

<style scoped>
.coupon-list-container {
    max-width: 750rpx;
    margin: 0 auto;
    padding: 20rpx;
    font-family: Arial, sans-serif;
}

.filter-tabs {
    display: flex;
    justify-content: center;
    gap: 15rpx;
    margin-bottom: 30rpx;
}

.filter-tabs button {
    padding: 15rpx 25rpx;
    border: 1rpx solid #ddd;
    background-color: #f5f5f5;
    border-radius: 30rpx;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 32rpx;
    font-weight: 500;
}

.filter-tabs button.active {
    background-color: #ff6b6b;
    color: white;
    border-color: #ff6b6b;
}

.coupon-list {
    display: flex;
    flex-direction: column;
    gap: 25rpx;
}

.coupon-item {
    display: flex;
    border: 1rpx dashed #ddd;
    border-radius: 15rpx;
    overflow: hidden;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
}

.coupon-item:hover {
    transform: translateY(-5rpx);
}

.coupon-item.unused {
    border-color: #ff6b6b;
}

.coupon-item.used {
    border-color: #4CAF50;
    opacity: 0.8;
}

.coupon-item.expired {
    border-color: #999;
    opacity: 0.6;
}

.coupon-item.unclaimed {
    border-color: #2196F3;
}

.coupon-left {
    width: 110rpx;
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
    color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 15rpx 8rpx;
    text-align: center;
}

.coupon-item.used .coupon-left {
    background: linear-gradient(135deg, #4CAF50, #8BC34A);
}

.coupon-item.expired .coupon-left {
    background: linear-gradient(135deg, #999, #ccc);
}

.coupon-item.unclaimed .coupon-left {
    background: linear-gradient(135deg, #2196F3, #03A9F4);
}

.discount .amount {
    font-size: 36rpx;
    font-weight: bold;
    line-height: 1;
}

.discount .type {
    font-size: 18rpx;
    margin-top: 5rpx;
}

.description {
    font-size: 24rpx;
    margin-top: 8rpx;
    opacity: 0.9;
}

.coupon-middle {
    flex: 1;
    padding: 15rpx;
    background-color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 10rpx;
}

.valid-date,
.usage-condition {
    font-size: 26rpx;
    color: #666;
    margin-bottom: 5rpx;
}

.usage-condition {
    color: #ff6b6b;
    font-weight: bold;
}

.coupon-right {
    width: 110rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f9f9f9;
}

.coupon-right button {
    padding: 12rpx 20rpx;
    background-color: #ff6b6b;
    color: white;
    border: none;
    border-radius: 8rpx;
    cursor: pointer;
    font-weight: bold;
    transition: background-color 0.3s ease;
    font-size: 26rpx;
}

.coupon-right button:hover:not(.disabled) {
    background-color: #ff5252;
}

.coupon-right button.disabled {
    background-color: #ccc;
    cursor: not-allowed;
}

.claim-btn {
    background-color: #2196F3 !important;
}

.claim-btn:hover:not(.disabled) {
    background-color: #03A9F4 !important;
}

.empty-state {
    text-align: center;
    padding: 60rpx 20rpx;
    color: #999;
    font-size: 32rpx;
}

@media (max-width: 768px) {
    .coupon-item {
        flex-direction: column;
    }

    .coupon-left {
        width: 100%;
        padding: 20rpx;
        flex-direction: row;
        justify-content: space-around;
    }

    .discount {
        display: flex;
        align-items: baseline;
    }

    .discount .amount {
        font-size: 32rpx;
    }

    .coupon-right {
        width: 100%;
        padding: 20rpx;
    }

    .coupon-right button {
        width: 100%;
        padding: 15rpx;
    }

    .filter-tabs {
        gap: 10rpx;
        flex-wrap: wrap;
    }

    .filter-tabs button {
        padding: 12rpx 20rpx;
        font-size: 28rpx;
    }
}
</style>