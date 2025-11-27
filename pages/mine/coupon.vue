<template>
    <view class="coupon-page">
        <!--tab选项 -->
        <view class="tab-bar">
            <view class="tab-item" v-for="(tab, index) in tabs" :key="index" :class="{ active: activeTab === index }"
                @click="switchTab(index)">
                {{ tab.name }}
            </view>
        </view>

        <!-- 优惠券列表 -->
        <view class="coupon-list">
            <!-- 下拉刷新和上拉加载 -->
            <scroll-view class="scroll-area" :scroll-y="true" @scrolltolower="onReachBottom" refresher-enabled
                :refresher-triggered="refreshing" @refresherrefresh="onPullDownRefresh" refresher-background="#f8f8f8">
                <!-- 待领取列表 -->
                <view class="coupon-claim" v-if="activeTab === 0">
                    <!-- 优惠券项 -->
                    <view class="coupon-item" v-for="(item, index) in couponListClaim" :key="index">
                        <!-- 背景 -->
                        <view class="bg-box">
                            <image class="coupon-bg" src="/static/image/coupon/coupon-claim.png" />
                        </view>
                        <!-- 内容 -->
                        <view class="coupon-content">
                            <view class="coupon-content-left">
                                <view class="coupon-content-left-top">
                                    <view class="coupon-price" v-if="item.discountRate">{{ `${item.discountRate}折` }}
                                    </view>
                                    <view class="coupon-price" v-else>{{ `￥${item.discountAmount / 100}` }}</view>

                                    <view class="coupon-desc">满{{ item.minAmount }}可用</view>
                                </view>
                            </view>
                            <view class="coupon-content-right">
                                <view class="coupon-name">{{ item.name }}</view>
                                <view class="coupon-tag">{{ item.useScene === 1 ? '仅限下单使用' : '通用优惠券' }}</view>
                                <view class="coupon-time" v-if="item.validityDays">{{ item.validityDays }}天</view>
                                <view class="coupon-time" v-else>有效期至{{
                                    formatCouponTime(item.validityStart).substring(0, 10) }} - {{
                                        formatCouponTime(item.validityEnd).substring(0, 10) }}</view>
                            </view>
                        </view>
                        <view class="claim-btn" @click="claimCoupon(item, index)"></view>
                    </view>


                </view>

                <!-- 已领取列表 -->
                <view class="coupon-received" v-if="activeTab === 0 || activeTab > 0">
                    <view v-if="couponListUse.length === 0 && !loading" class="no-data">
                        暂无优惠券
                    </view>
                    <!-- 优惠券项 -->
                    <view class="coupon-item" v-for="(item, index) in couponListUse" :key="index">
                        <!-- 背景 -->
                        <view class="bg-box">
                            <image class="coupon-bg" src="/static/image/coupon/coupon-unused.png"
                                v-if="item.status === 0" />
                            <image class="coupon-bg" src="/static/image/coupon/coupon-used.png"
                                v-if="item.status === 1" />
                            <image class="coupon-bg" src="/static/image/coupon/coupon-invalid.png"
                                v-if="item.status === 2" />
                        </view>

                        <!-- 内容 -->
                        <view class="coupon-content">
                            <view class="coupon-content-left">
                                <view class="coupon-content-left-top">
                                    <view class="coupon-price" v-if="item.discountRate">{{ `${item.discountRate}折` }}
                                    </view>
                                    <view class="coupon-price" v-else>{{ `￥${item.discountAmount / 100}` }}</view>
                                    <view class="coupon-desc">满{{ item.minAmount/100 }}可用</view>
                                </view>
                            </view>
                            <view class="coupon-content-right">
                                <view class="coupon-name">{{ item.couponName }}</view>
                                <view class="coupon-tag">{{ item.useScene === 1 ? '仅限下单使用' : '通用优惠券' }}</view>
                                <view class="coupon-time" v-if="item.validityDays">{{ item.validityDays }}天</view>
                                <view class="coupon-time" v-else>有效期至{{
                                    formatCouponTime(item.validityStart).substring(0, 10) }} - {{
                                        formatCouponTime(item.validityEnd).substring(0, 10) }}</view>
                            </view>
                        </view>
                        <view class="use-btn" v-if="item.status === 0" @click="useCoupon(item, index)">去使用</view>
                    </view>
                </view>

                <!-- 加载更多提示 -->
                <view class="load-more" v-if="loading && !refreshing">
                    <view class="loading-text">{{ loadingText }}</view>
                </view>
            </scroll-view>
        </view>
    </view>
</template>

<script>
import { formatDateTime } from '@/common/date.js'
export default {
    data() {
        return {
            tabs: [
                { name: '全部', status: null },
                { name: '未使用', status: 0 },
                { name: '已使用', status: 1 },
                { name: '已过期', status: 2 }
            ],
            activeTab: 0,
            couponListClaim: [],
            couponListUse: [],
            pageNum: 1,
            pageSize: 10,
            refreshing: false, // 下拉刷新状态
            loading: false,    // 上拉加载状态
            loadingText: '加载中...',
            hasMoreClaim: true,  // 待领取是否还有更多数据
            hasMoreUse: true     // 已领取是否还有更多数据
        };
    },

    onLoad(options) {
        this.loadData(true);
    },

    methods: {
        // 切换tab
        switchTab(index) {
            if (this.activeTab === index) return;

            this.activeTab = index;
            this.pageNum = 1;
            this.hasMoreClaim = true;
            this.hasMoreUse = true;
            this.loadData(true);
        },

        // 加载数据
        loadData(isRefresh = false) {
            if (isRefresh) {
                this.pageNum = 1;
                this.hasMoreClaim = true;
                this.hasMoreUse = true;
            }

            if (this.activeTab === 0) {
                this.getCouponList(isRefresh);
                this.getCouponListUse(isRefresh);
            } else {
                this.getCouponListUse(isRefresh);
            }
        },

        // 获取待领取优惠券列表
        getCouponList(isRefresh = false) {
            if (!isRefresh && !this.hasMoreClaim && this.couponListClaim.length > 0) {
                return;
            }
            if (isRefresh) {
                this.loading = true;
            } else if (this.pageNum > 1) {
                this.loading = true;
                this.loadingText = '加载中...';
            }

            const params = {
                pageNum: this.pageNum,
                pageSize: this.pageSize
            };

            if (this.activeTab !== 0) {
                params.status = this.tabs[this.activeTab].status;
            }

            this.$http({
                url: '/template/list',
                method: 'GET',
                data: params
            }).then(res => {
                if (res.code === 200) {
                    if (isRefresh || this.pageNum === 1) {
                        this.couponListClaim = res.rows;
                    } else {
                        this.couponListClaim = [...this.couponListClaim, ...res.rows];
                    }

                    // 判断是否还有更多数据
                    this.hasMoreClaim = res.rows.length === this.pageSize;
                }
            }).finally(() => {
                if (!this.loading) {
                    this.refreshing = false;
                }
            });
        },

        // 获取已领取优惠券列表
        getCouponListUse(isRefresh = false) {
            if (!isRefresh && !this.hasMoreUse && this.couponListUse.length > 0) {
                return;
            }

            if (isRefresh) {
                this.loading = true;
            } else if (this.pageNum > 1) {
                this.loading = true;
                this.loadingText = '加载中...';
            }

            const params = {
                pageNum: this.pageNum,
                pageSize: this.pageSize
            };
            if (this.activeTab !== 0) {
                params.status = this.tabs[this.activeTab].status;
            }

            this.$http({
                url: '/template/mycouponList',
                method: 'GET',
                data: params
            }).then(res => {
                if (res.code === 200) {
                    if (isRefresh || this.pageNum === 1) {
                        this.couponListUse = res.rows;
                    } else {
                        this.couponListUse = [...this.couponListUse, ...res.rows];
                    }

                    // 判断是否还有更多数据
                    this.hasMoreUse = res.rows.length === this.pageSize;
                }
            }).finally(() => {
                this.refreshing = false;
                this.loading = false;
            });
        },

        // 领取优惠券
        claimCoupon(item) {
            console.log(item, '领取优惠券')
            uni.showLoading({
                title: '领取中...'
            })
            this.$http({
                url: '/template/receive',
                method: 'GET',
                data: {
                    couponId: item.id
                }
            }).then(res => {
                uni.hideLoading()
                if (res.code === 200) {
                    uni.showToast({
                        title: '领取成功',
                        icon: 'success',
                        duration: 1000
                    });
                    setTimeout(() => {
                        this.loadData(true);
                    }, 500);
                } else {
                    uni.showToast({
                        title: res.msg || '领取失败',
                        icon: 'none'
                    });
                }
            }).catch(error => {
                uni.hideLoading()
                uni.showToast({
                    title: '领取失败',
                    icon: 'none'
                });
            })
        },


        // 去使用
        useCoupon(item, index) {
            console.log(item, '去使用优惠券')
            uni.switchTab({
                url: '/pages/classification/index'
            })
        },

        formatCouponTime(time) {
            if (!time) return '暂无';
            return formatDateTime(time);
        },

        // 下拉刷新
        onPullDownRefresh() {
            this.refreshing = true;
            this.pageNum = 1;
            this.hasMoreClaim = true;
            this.hasMoreUse = true;
            this.loadData(true);
        },

        // 上拉加载更多
        onReachBottom() {
            if (this.loading ||
                (this.activeTab === 0 && !this.hasMoreClaim && !this.hasMoreUse) ||
                (this.activeTab > 0 && !this.hasMoreUse)) {
                return;
            }

            this.pageNum++;
            this.loadData();
        }
    }
};
</script>

<style lang="scss" scoped>
.coupon-page {
    background-color: #f8f8f8;
    min-height: 100vh;
}

.tab-bar {
    display: flex;
    background-color: #fff;
    border-bottom: 1rpx solid #eee;
    padding: 20rpx 0;
    position: sticky;
    top: 0;
    z-index: 99;
}

.tab-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #666;
    margin: 0 10rpx;
    border-radius: 40rpx;
    line-height: 60rpx;
    width: 120rpx;
    height: 60rpx;
}

.tab-item.active {
    color: #fff;
    font-weight: bold;
    width: 120rpx;
    height: 60rpx;
    background: #333333;
    border-radius: 40rpx;
    line-height: 60rpx;
    margin: 0 auto;
}

.scroll-area {
    height: calc(100vh - 120rpx);
    /* 需要根据实际tab高度调整 */
}

.coupon-list {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 20rpx 0;
}

.coupon-item {
    width: 690rpx;
    height: 196rpx;
    position: relative;
    margin-bottom: 30rpx;
    padding: 5rpx 10rpx 0 10rpx;
}

.coupon-bg {
    width: 690rpx;
    height: 196rpx;
}

.coupon-content {
    position: absolute;
    z-index: 1;
    top: 0;
    display: flex;
    flex-direction: row;
}

.coupon-content-left {
    padding: 5rpx;
    margin-top: 10rpx;
}

.coupon-content-left-top {
    width: 139rpx;
    height: 176rpx;
    background: #FDEEEF;
    border-radius: 20rpx;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.coupon-price {
    color: #EB545E;
    font-size: 35rpx;
    font-weight: bold;
}

.coupon-desc {
    color: #999999;
    font-size: 26rpx;
}

.coupon-content-right {
    padding: 20rpx;
    margin-left: 20rpx;
}

.coupon-name {
    color: #333333;
    font-size: 30rpx;
}

.coupon-tag {
    width: 161rpx;
    color: #EB545E;
    font-size: 24rpx;
    font-weight: bold;
    border-radius: 15rpx;
    padding: 4rpx 8rpx;
    margin-top: 20rpx;
    border: 1px solid #EB545E;
    text-align: center;
}

.coupon-time {
    color: #999999;
    font-size: 26rpx;
    margin-top: 10rpx;
}

.load-more {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20rpx 0;
}

.loading-text {
    font-size: 28rpx;
    color: #999;
}

.no-data {
    text-align: center;
    padding: 40rpx 0;
    color: #999;
    font-size: 28rpx;
}

.claim-btn {
    position: absolute;
    right: 15rpx;
    top: 6rpx;
    background: rgba(0, 0, 0, 0);
    width: 56rpx;
    height: 190rpx;
}

.use-btn {
    position: absolute;
    right: 100rpx;
    top: 120rpx;
    background: #333333;
    width: 120rpx;
    height: 40rpx;
    border-radius: 20rpx;
    color: #fff;
    text-align: center;
    line-height: 40rpx;
    font-size: 20rpx;
}
</style>