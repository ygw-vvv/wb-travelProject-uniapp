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
                                <view class="coupon-price" v-if="item.discountRate">{{ `${item.discountRate}折` }}</view>
                                <view class="coupon-price" v-else>{{ `￥${item.discountAmount}` }}</view>

                                <view class="coupon-desc">满{{ item.minAmount }}可用</view>
                            </view>
                        </view>
                        <view class="coupon-content-right">
                            <view class="coupon-name">{{ item.name }}</view>
                            <view class="coupon-tag">仅限车费使用</view>
                            <view class="coupon-time" v-if="item.validityDays">{{ item.validityDays }}天</view>
                            <view class="coupon-time" v-else>有效期至{{ formatCouponTime(item.validityStart).substring(0, 10) }} - {{
                                formatCouponTime(item.validityEnd).substring(0, 10) }}</view>
                        </view>

                    </view>
                </view>
            </view>


            <!-- 已领取列表 -->
            <view class="coupon-received">
                <!-- 优惠券项 -->
                <view class="coupon-item" v-for="(item, index) in couponListUse" :key="index">
                    <!-- 背景 -->
                    <view class="bg-box">
                        <image class="coupon-bg" src="/static/image/coupon/coupon-unused.png"
                            v-if="item.status === 0" />
                        <image class="coupon-bg" src="/static/image/coupon/coupon-used.png" v-if="item.status === 1" />
                        <image class="coupon-bg" src="/static/image/coupon/coupon-invalid.png"
                            v-if="item.status === 2" />
                    </view>

                    <!-- 内容 -->
                    <view class="coupon-content">
                        <view class="coupon-content-left">
                            <view class="coupon-content-left-top">
                                <view class="coupon-price" v-if="item.discountRate">{{ `${item.discountRate}折` }}</view>
                                <view class="coupon-price" v-else>{{ `￥${item.discountAmount}` }}</view>
                                <view class="coupon-desc">满{{ item.fullPrice }}可用</view>
                            </view>
                        </view>
                        <view class="coupon-content-right">
                            <view class="coupon-name">{{ item.couponName }}</view>
                            <view class="coupon-tag">仅限车费使用</view>
                            <view class="coupon-time" v-if="item.validityDays">{{ item.validityDays }}天</view>
                            <view class="coupon-time" v-else>有效期至{{ formatCouponTime(item.validityStart).substring(0, 10) }} - {{
                                formatCouponTime(item.validityEnd).substring(0, 10) }}</view>
                        </view>
                    </view>
                </view>
            </view>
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
            pageSize: 10
        };
    },

    onLoad(options) {
        this.getCouponList();
        this.getCouponListUse();
    },
    methods: {
        // 切换tab
        switchTab(index) {
            this.activeTab = index;
            this.pageNum = 1;
        },

        // 获取待领取优惠券列表
        getCouponList() {
            this.$http({
                url: '/template/list',
                method: 'GET',
                params: {
                    pageNum: this.pageNum,
                    pageSize: 10,
                    status: this.tabs[this.activeTab].status
                }
            }).then(res => {
                console.log(res)
                if (res.code === 200) {
                    this.couponListClaim = res.rows
                }
            })
        },

        // 获取已领取优惠券列表
        getCouponListUse() {
            this.$http({
                url: '/template/mycouponList',
                method: 'GET',
                params: {
                    pageNum: this.pageNum,
                    pageSize: 10,
                    status: this.tabs[this.activeTab].status
                }
            }).then(res => {
                console.log(res)
                if (res.code === 200) {
                    this.couponListUse = res.rows
                }
            })
        },

        formatCouponTime(time) {
            console.log(time);

            if (!time) return '暂无';
            return formatDateTime(time);
        },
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

.coupon-list {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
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
    font-size: 48rpx;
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
</style>