<template>
    <view class="balance-page">

        <!-- 账户余额模块 -->
        <view class="balance-container">
            <image class="balance-bg" src="/individual/static/img/balance.png" mode="aspectFill" />
            <view class="balance-content">
                <view class="balance-info">
                    <text class="balance-label">账户余额</text>
                    <text class="balance-amount">{{ balanceYuan }}</text>
                </view>
                <text class="balance-note">累积充值{{ rechargeCount }}次</text>
            </view>
        </view>

        <!-- 充值金额选项 -->
        <view class="recharge-options">
            <block v-for="(item, index) in rechargeList" :key="index">
                <view class="recharge-item" :class="{ 'selected': selectedIndex === index }"
                    @click="selectRecharge(index)">
                    <text class="amount">{{ item.amount }}</text>
                    <text class="gift">赠送{{ item.gift }}元</text>
                    <image v-if="selectedIndex === index" class="choice-icon" src="/individual/static/icon/choice.png"
                        mode="aspectFit" />
                </view>
            </block>
        </view>

        <!-- 立即充值按钮 -->
        <view class="submit-btn">
            <button class="btn-recharge" @click="submitRecharge">立即充值</button>
        </view>
    </view>
</template>

<script>
import request from '@/common/request.js'
import UNI_APP from '@/.env.js'
import STR from '@/common/str.js'

export default {
    data() {
        return {
            rechargeList: [
                { amount: '¥50', gift: '5' },
                { amount: '¥100', gift: '5' },
                { amount: '¥200', gift: '5' },
                { amount: '¥500', gift: '5' },
                { amount: '¥1000', gift: '5' }
            ],
            selectedIndex: 0,
            balanceFen: 0,
            rechargeCount: 0
        };
    },
    computed: {
        balanceYuan() {
            return STR.fenToYuan(this.balanceFen)
        }
    },
    onLoad() {
        this.fetchBalance()
        // 可选：拉取充值次数，如无接口则保持为0
    },
    methods: {
        selectRecharge(index) {
            this.selectedIndex = index;
        },
        async fetchBalance() {
            try {
                const res = await request({ url: '/user/wallet/balance' })
                this.balanceFen = Number(res)
            } catch (e) {
                console.log(e)
            }
        },
        async submitRecharge() {
            try {
                const amtStr = this.rechargeList[this.selectedIndex].amount.replace('¥','')
                const amountFen = Math.round(parseFloat(amtStr) * 100)
                const payload = {
                    amount: amountFen,
                    channel: 'ALIPAY',
                    notifyUrl: UNI_APP.BASE_URL + '/user/recharge/callback/ALIPAY'
                }
                const prepay = await request({ url: '/user/recharge/create', method: 'POST', data: payload })
                uni.showToast({ title: '发起充值成功', icon: 'success' })
                // 可选：根据返回的 payUrl 跳转支付页
                if (prepay && prepay.payUrl) {
                    // #ifdef H5
                    window.location.href = prepay.payUrl
                    // #endif
                }
            } catch (e) {
                console.log(e)
                uni.showToast({ title: '充值失败', icon: 'none' })
            }
        }
    }
};
</script>

<style scoped>
.balance-page {
    padding: 30rpx;
    background-color: #f8f8f8;
}

.page-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    text-align: center;
    margin-bottom: 20rpx;
}

.balance-container {
    position: relative;
    width: 100%;
    height: 189rpx;
    border-radius: 16rpx;
    overflow: hidden;
    margin-bottom: 30rpx;
}

.balance-bg {
    width: 100%;
    height: 100%;
    opacity: 0.9;
}

.balance-content {
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0 30rpx;
    color: white;
}
.balance-info{
    display: flex;
    flex-direction: column;
}
.balance-label {
    font-size: 24rpx;
    opacity: 0.8;
}

.balance-amount {
    font-size: 48rpx;
    font-weight: bold;
    margin: 8rpx 0;
}

.balance-note {
    font-size: 24rpx;
    opacity: 0.7;
}

.recharge-options {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;

    justify-content: flex-start;
    gap: 20rpx;
    margin-bottom: 50rpx;
}

.recharge-item {
    position: relative;
    width: 208rpx;
    height: 176rpx;
    background-color: white;
    border-radius: 20rpx;
    border: 2rpx solid #e5e5e5;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    position: relative;
}

.recharge-item.selected {
    border-color: #ff6b6b;
    background-color: #fff0f0;
}

.amount {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.gift {
    font-size: 24rpx;
    color: #999;
    margin-top: 4rpx;
}

.choice-icon {
    position: absolute;
    bottom: -2rpx;
    right: -12rpx;
    width: 67rpx;
    height: 38rpx;
    z-index: 10;
}

.submit-btn {
    margin-top: 20rpx;
}

.btn-recharge {
    width: 100%;
    height: 80rpx;
    background-color: #333;
    color: white;
    font-size: 32rpx;
    border-radius: 40rpx;
    line-height: 80rpx;
}
</style>