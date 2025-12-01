<template>
    <view class="wallet-page">
        <!-- 头部卡片 -->
        <view class="top-card">
            <view class="cards card-left">
                <view class="card-head">
                    <text class="card-title">钱包余额</text>
                    <text class="card-action" @click="withdraw('1')">去提现</text>
                </view>
                <text class="card-amount">¥ {{ formatAmount(balances.wallet) }}</text>
                <!-- <text class="card-action" @click="goSetPwd">设置支付密码</text> -->
            </view>

            <view class="cards card-right" v-if="userInfo.isWizard">
                <view class="card-head">
                    <text class="card-title">赏金余额</text>
                    <text class="card-action" @click="withdraw('2')">去提现</text>
                </view>
                <text class="card-amount">¥ {{ formatAmount(balances.bonus) }}</text>
            </view>

            <view class="cards card-fee" v-if="userInfo.isWizard">
                <view class="card-head">
                    <text class="card-title">车费</text>
                    <text class="card-action" @click="withdraw('2')">去提现</text>
                </view>
                <text class="card-amount">¥ {{ formatAmount(balances.free) }}</text>
            </view>
        </view>

        <!-- tab切换 -->
        <view class="tabs">
            <view v-for="tab in tabs" :key="tab.key" :class="['tab', { active: currentTab === tab.key }]"
                @click="switchTab(tab.key)">
                {{ tab.label }}
            </view>
        </view>

        <!-- 提现列表 -->
        <scroll-view  style="height: calc(100vh - 400rpx);" :scroll-y="true" @scrolltolower="loadMore">
            <view v-if="filteredList.length === 0" class="empty">暂无记录</view>
            <view v-for="item in filteredList" :key="item.id" class="list-item">
                <view class="left">

                    <view class="meta">
                        <text class="title">{{ item.remark || item.title }}</text>
                        <text v-if="item.tag" class="tag"> {{ item.tag }} </text>
                    </view>
                    <text class="date">{{ formatDate(item.time) }} {{ formatTime(item.time) }}</text>
                </view>

                <view class="right">
                    <text :class="['amount', item.amount > 0 ? 'positive' : 'negative']">
                        {{ item.amount > 0 ? '+' : '-' }}{{ formatAmount(Math.abs(item.amount)) }}
                    </text>
                    <text class="time">余额：{{ formatAmount(item.balanceAfter) }}</text>
                </view>
            </view>
        </scroll-view>
    </view>
</template>

<script>
import request from '@/common/request.js'
export default {
    name: 'wallet-index',
    data() {
        return {
            currentTab: 'all',
            tabs: [
                { key: 'all', label: '全部' },
                { key: 'recharge', label: '钱包' },
                { key: 'withdraw', label: '赏金' },
                { key: 'fee', label: '车费' },
            ],
            balances: {
                wallet: 0,
                bonus: 0,
                free: 0
            },
            list: [],
            pageNum: 1,
            pageSize: 10,
            total: 0,
            loading: false,
            finished: false
        };
    },
    onShow() {
        this.loadBalances();
        this.loadTransactions();
    },
    computed: {
        filteredList() {
            return this.list;
        },

        userInfo(){
            return this.userStore.userInfo;
        }
    },
    methods: {
        async loadBalances() {
            const self = await request({ url: '/user/self' });
            this.balances.wallet = (self && self.balance) ? Number(self.balance) / 100 : 0;
            this.balances.bonus = (self && self.rewardBalance) ? Number(self.rewardBalance) / 100 : 0;
            this.balances.free = (self && self.free) ? Number(self.free) / 100 : 0;

        },
        async loadTransactions() {
            this.pageNum = 1;
            this.finished = false;
            this.list = [];
            await this.fetchPage();
        },
        async fetchPage() {
            if (this.loading || this.finished) return;
            this.loading = true;
            const type = this.currentTab === 'all' ? '' : this.toUpperType(this.currentTab);
            const res = await request({ url: '/user/wallet/transactions/page', method: 'GET', data: { pageNum: this.pageNum, pageSize: this.pageSize, type } });
            const rows = (res && res.rows) ? res.rows : [];
            const total = (res && typeof res.total === 'number') ? res.total : 0;
            const mapped = rows.map(t => {
                const typeKey = this.mapTypeKey(t.type);
                return {
                    id: t.id,
                    title: this.mapTitle(typeKey),
                    time: t.createTime,
                    amount: Number(t.amount) / 100,
                    type: typeKey,
                    tag: typeKey === 'withdraw' ? '钱包' : '',
                    remark: t.remark || '',
                    bizNo: t.bizNo || '',
                    balanceAfter: t.balanceAfter != null ? Number(t.balanceAfter) / 100 : null
                };
            }).filter(Boolean);
            this.list = this.list.concat(mapped);
            this.total = total;
            this.loading = false;
            if (this.list.length >= this.total || rows.length < this.pageSize) {
                this.finished = true;
            } else {
                this.pageNum += 1;
            }
        },
        formatAmount(val) {
            if (val == null) return '0.00';
            return Number(val).toFixed(2);
        },
        formatDate(iso) {
            const d = new Date(iso);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${y}-${m}-${day}`;
        },
        formatTime(iso) {
            const d = new Date(iso);
            const hh = String(d.getHours()).padStart(2, '0');
            const mm = String(d.getMinutes()).padStart(2, '0');
            return `${hh}:${mm}`;
        },
        switchTab(key) {
            this.currentTab = key;
            this.loadTransactions();
        },
        toUpperType(tabKey) {
            if (tabKey === 'recharge') return 'RECHARGE';
            if (tabKey === 'withdraw') return 'REWARD';
            if (tabKey === 'fee') return 'FARE';
            return '';
        },
        async loadMore() {
            await this.fetchPage();
        },
        mapTypeKey(type) {
            if (!type) return 'other';
            const t = String(type).toUpperCase();
            if (t === 'RECHARGE') return 'recharge';
            if (t === 'WITHDRAW') return 'withdraw';
            if (t === 'PAY') return 'pay';
            if (t === 'REFUND') return 'refund';
            return 'other';
        },
        mapTitle(typeKey) {
            if (typeKey === 'recharge') return '充值';
            if (typeKey === 'withdraw') return '提现';
            if (typeKey === 'pay') return '支付';
            if (typeKey === 'refund') return '退款';
            return '交易';
        },
        withdraw(which) {
            console.log('withdraw', which);
            uni.navigateTo({ url: '/individual/pages/withdraw/index?tab=' + which });
        },
        goSetPwd() {
            uni.navigateTo({ url: '/individual/pages/paypwd/index' })
        }
    }
};
</script>

<style scoped>
.wallet-page {
    padding: 20rpx 30rpx;
    background: #fff;
    min-height: 100vh;
}

.top-card {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 20rpx;
    margin-bottom: 30rpx;
}

.cards {
    height: 170rpx;
    flex: 1;
    /* max-width: 220rpx; */
    border-radius: 18rpx;
    padding: 22rpx;
    color: #fff;
    box-sizing: border-box;
    min-height: 150rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.card-left {
    background: linear-gradient(90deg, #C7CED8, #9FAAB7);
    color: #fff;
}

.card-right {
    background: linear-gradient(90deg, #B4BABF, #5B6366);
    color: #fff;
}

.card-fee {
    background: linear-gradient(90deg, #d8c7b3, #5e4f46);
}

.card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.card-title {
    font-size: 26rpx;
    opacity: 0.9;
    color: rgba(255, 255, 255, 0.9);
}

.card-action {
    font-size: 20rpx;
    opacity: 0.95;
    text-decoration: underline;
}

.card-amount {
    font-size: 30rpx;
    font-weight: 700;
    margin-top: 6rpx;
    color: #fff;
}

.tabs {
    display: flex;
    gap: 18rpx;
    padding-bottom: 20rpx;
    align-items: center;
}

.tab {
    padding: 10rpx 28rpx;
    border-radius: 100rpx;
    background: transparent;
    color: #666;
    font-size: 28rpx;
    border: 1rpx solid transparent;
}

.tab.active {
    background: #000;
    color: #fff;
    border-color: #000;
}

.list {
    height: calc(100vh - 360rpx);
}

.list-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 28rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
}

.left {
    flex: 1;
}

.title {
    font-size: 30rpx;
    color: #333;
    font-weight: 600;
}

.meta {
    margin-top: 8rpx;
    display: flex;
    align-items: center;
    gap: 12rpx;
}

.date {
    color: #999;
    font-size: 24rpx;
}

.tag {
    background: #fff0f0;
    color: #ff4d4f;
    border: 1rpx solid #ffdada;
    padding: 4rpx 10rpx;
    border-radius: 12rpx;
    font-size: 22rpx;
}

.right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    min-width: 180rpx;
}

.amount {
    font-size: 32rpx;
    font-weight: 700;
}

.amount.positive {
    color: #06ad4c;
}

.amount.negative {
    color: #ff4d4f;
}

.time {
    margin-top: 8rpx;
    color: #999;
    font-size: 24rpx;
}

.empty {
    padding: 60rpx 0;
    text-align: center;
    color: #999;
    font-size: 28rpx;
}

@media (max-width: 768px) {
    .top-cards {
        flex-direction: column;
        gap: 18rpx;
    }
}
</style>