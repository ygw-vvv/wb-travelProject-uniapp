<template>
    <view class="withdraw-page">
        <!-- 提现至 -->
        <view class="withdraw-header">
            <text class="header-text">提现至</text>
            <view class="withdraw-info" @click="openBankPopup">
                <text class="bank-info">{{ selectedBank.name }}({{ selectedBank.number }})</text>
                <image class="right-icon" src="/static/icon/rigth.png" />
            </view>
        </view>

        <view class="mian">
            <!-- 钱包余额与赏金余额切换 -->
            <view class="balance-tabs">
                <view class="tab-item" :class="{ active: currentTab === 1 }" @click="switchTab(1)">
                    钱包余额
                </view>
                <view class="tab-item" :class="{ active: currentTab === 2 }" @click="switchTab(2)">
                    赏金余额
                </view>
				<view class="tab-item" :class="{ active: currentTab === 3 }" @click="switchTab(3)">
				    车费余额
				</view>
            </view>

            <!-- 提现金额区域 -->
            <view class="withdraw-amount-section">
                <text class="amount-label">提现金额</text>
                <view class="amount-input-container">
                    <view class="amount-container">
                        <text class="currency-symbol">¥</text>
                        <input class="amount-value" type="digit" v-model="withdrawAmount" placeholder="请输入金额" />
                    </view>
                    <text class="all-withdraw-btn" @click="selectAllWithdraw">全部提现</text>
                </view>
                <text class="available-balance" v-if="currentTab===1" >可提现余额 ¥{{ formatAmount( walletBalance)}}</text>
				<text class="available-balance" v-if="currentTab===2" >可提现余额 ¥{{ formatAmount(  rewardBalance )}}</text>
				<text class="available-balance" v-if="currentTab===3" >可提现余额 ¥{{ formatAmount(  free )}}</text>
            </view>
        </view>

        <!-- 确定提现按钮 -->
        <view class="confirm-withdraw-btn" @click="doWithdraw">确定提现</view>

        <!-- 提现记录 -->
        <view class="withdraw-record" @click="viewWithdrawRecord">提现记录</view>

        <!-- 银行卡选择弹窗 -->
        <uni-popup ref="bankPopup" type="bottom" safe-area="false">
            <view class="bank-popup" style="padding-bottom: 0;">
                <view class="popup-header">
                    <text class="popup-title">选择提现银行卡</text>
                </view>
                <view class="bank-list">
                    <view class="bank-item" v-for="(bank, index) in bankList" :key="index" @click="selectBank(bank)">
                        <image class="bank-icon" :src="bank.icon" mode="aspectFit"></image>
                        <text class="bank-name">{{ bank.name }}</text>
                        <radio class="bank-radio" :checked="selectedBank.id === bank.id" color="#333"></radio>
                    </view>
                    <!-- 修改添加银行卡项 -->
                    <view class="bank-item add-bank-item" @click="addBankCard">
                        <view class="add-bank-item-left">
                            <image class="bank-icon" src="/individual/static/icon/addBank.png" mode="aspectFit"></image>
                            <text class="add-bank-text">添加银行卡</text>
                        </view>
                        <view class="add-bank-item-right">
                            <image class="right-icon" src="/static/icon/rigth.png" />
                        </view>
                    </view>
                </view>
            </view>
        </uni-popup>
    </view>
</template>

<script>
import request from '@/common/request.js'
export default {
    data() {
        return {
            withdrawAmount: '',
            currentTab: 1, // 默认选中钱包余额
            selectedBank: {
                id: 1,
                name: '中国银行',
                number: '8888',
                icon: '/static/icon/bank-zg.png'
            },
            bankList: [
                {
                    id: 1,
                    name: '中国银行',
                    number: '8888',
                    icon: '/static/icon/bank-zg.png'
                },
                {
                    id: 2,
                    name: '工商银行',
                    number: '1234',
                    icon: '/static/icon/bank-gs.png'
                },
                {
                    id: 3,
                    name: '建设银行',
                    number: '5678',
                    icon: '/static/icon/bank-js.png'
                }
            ],
            walletBalance: 0,
            rewardBalance: 0
        };
    },
    onLoad(option) {
        console.log(option);
        // 接收上个页面传递的参数
        if (option.tab) {
            this.currentTab = parseInt(option.tab);
        }
    },
    onShow() {
        this.loadBalances();
    },
    methods: {
        openBankPopup() {
            this.$refs.bankPopup.open();
        },
        selectBank(bank) {
            this.selectedBank = bank;
            this.$refs.bankPopup.close();
        },
        addBankCard() {
            // 添加银行卡逻辑
            console.log('添加银行卡');
            this.$refs.bankPopup.close();
        },
        selectAllWithdraw() {
            const bal = this.currentTab === 1 ? this.walletBalance : this.rewardBalance;
            this.withdrawAmount = (bal || 0).toFixed(2);
        },
        viewWithdrawRecord() {
            // 查看提现记录逻辑
            console.log('查看提现记录');
        },
        switchTab(tabIndex) {
            this.currentTab = tabIndex;
            this.withdrawAmount = '';
        },
        async loadBalances() {
            const self = await request({ url: '/user/self' });
            this.walletBalance = (self && self.balance) ? Number(self.balance) / 100 : 0;
            this.rewardBalance = (self && self.rewardBalance) ? Number(self.rewardBalance) / 100 : 0;
        },
        formatAmount(val) {
            if (val == null) return '0.00';
            return Number(val).toFixed(2);
        },
        async doWithdraw() {
            if (this.currentTab !== 1) {
                uni.showToast({ icon: 'none', title: '目前仅支持钱包提现' });
                return;
            }
            const amt = Number(this.withdrawAmount);
            if (!amt || amt <= 0) {
                uni.showToast({ icon: 'none', title: '请输入正确金额' });
                return;
            }
            const cents = Math.round(amt * 100);
            const res = await request({ url: '/user/withdraw/apply', method: 'POST', data: { amount: cents, target: 'BANK', targetAccountCipher: this.selectedBank.number } });
            if (res && typeof res === 'number') {
                uni.showToast({ icon: 'none', title: '提现申请成功' });
                this.withdrawAmount = '';
            }
        }
    }
};
</script>

<style scoped>
.withdraw-page {
    padding: 0;
    background-color: #f8f8f8;
    min-height: 100vh;
}

.withdraw-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40rpx;
    background: #fff;
    height: 128rpx;
    padding: 0 20rpx;
}

.right-icon {
    margin-left: 10rpx;
    width: 12rpx;
    height: 20rpx;
}

.header-text {
    font-size: 32rpx;
    color: #333;
}

.bank-info {
    font-size: 28rpx;
    color: #666;
    text-decoration: none;
}

.balance-tabs {
    display: flex;
    gap: 20rpx;
    margin-bottom: 40rpx;
    background-color: #fff;
    padding: 10rpx;
    border-radius: 30rpx;
}

.mian {
    background: #fff;
    padding: 20rpx 30rpx;
    height: 300rpx;
}

.tab-item {
    width: 180rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    border-radius: 30rpx;
    font-size: 26rpx;
    background: #fff;
    color: #333;
}

.tab-item.active {
    background: #333333;
    color: #fff;
}

.withdraw-amount-section {
    margin-bottom: 40rpx;
    background: #fff;
}

.amount-label {
    font-size: 28rpx;
    color: #666;
    margin-bottom: 20rpx;
}

.amount-container {
    display: flex;
    align-items: center;
    font-size: 48rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
}

.amount-input-container {
    margin-top: 20rpx;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #F9F9F9;
}

.currency-symbol {
    font-size: 36rpx;
}

.amount-value {
    margin-left: 10rpx;
}

.all-withdraw-btn {
    font-size: 28rpx;
    color: #ff9900;
    margin-top: 20rpx;
}

.available-balance {
    font-size: 24rpx;
    color: #999;
    margin-bottom: 100rpx;
}

.confirm-withdraw-btn {
    width: 588rpx;
    height: 80rpx;
    line-height: 80rpx;
    background-color: #333;
    color: #fff;
    font-size: 32rpx;
    border-radius: 40rpx;
    margin: 700rpx auto 0;
    text-align: center;
}

.withdraw-record {
    font-size: 24rpx;
    color: #999;
    text-align: center;
    width: 588rpx;
    margin: 10rpx auto;
}

/* 弹窗样式 */
.bank-popup {
    background-color: #fff;
    border-top-left-radius: 20rpx;
    border-top-right-radius: 20rpx;
    padding: 30rpx;
}

.popup-header {
    text-align: center;
    margin-bottom: 30rpx;
}

.popup-title {
    font-size: 32rpx;
    color: #333;
    font-weight: bold;
}

.bank-list {
    max-height: 600rpx;
    overflow-y: auto;
}

.bank-item {
    display: flex;
    align-items: center;
    padding: 30rpx 0;
    border-bottom: 1px solid #f0f0f0;
}

.bank-item:last-child {
    border-bottom: none;
}

.bank-icon {
    width: 50rpx;
    height: 50rpx;
    margin-right: 20rpx;
}

.bank-name {
    flex: 1;
    font-size: 28rpx;
    color: #333;
}

.bank-radio {
    transform: scale(0.8);
}

.add-bank-item {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
}

.add-bank-item-left {
    display: flex;
    flex-direction: row;
    align-items: center;}
.add-bank-item-right {
   margin-right: 25rpx;
}
.add-bank-text {
    font-size: 28rpx;
    color: #333;
}
</style>