<template>
    <view class="wallet-page">
        <!-- 头部卡片 -->
        <view class="top-card">
            <view class="cards card-left">
                <view class="card-head">
                    <text class="card-title">钱包余额(元)</text>
                    <text class="card-action" @click="withdraw('1')">去提现</text>
                </view>
                <text class="card-amount">¥ {{ formatAmount(balances.wallet) }}</text>
            </view>

            <view class="cards card-right">
                <view class="card-head">
                    <text class="card-title">赏金余额(元)</text>
                    <text class="card-action" @click="withdraw('2')">去提现</text>
                </view>
                <text class="card-amount">¥ {{ formatAmount(balances.bonus) }}</text>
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
        <scroll-view class="list" scroll-y="true">
            <view v-if="filteredList.length === 0" class="empty">暂无记录</view>
            <view v-for="item in filteredList" :key="item.id" class="list-item">
                <view class="left">

                    <view class="meta">
                        <text class="title">{{ item.title }}</text>
                        <text v-if="item.tag" class="tag"> {{ item.tag }} </text>
                    </view>
                    <text class="date">{{ formatDate(item.time) }} {{ formatTime(item.time) }}</text>
                </view>

                <view class="right">
                    <text :class="['amount', item.amount > 0 ? 'positive' : 'negative']">
                        {{ item.amount > 0 ? '+' : '' }}{{ formatAmount(Math.abs(item.amount)) }}
                    </text>
                    <text class="time">{{ item.type === 'recharge' ? item.wallet : item.bonus }}</text>
                </view>
            </view>
        </scroll-view>
    </view>
</template>

<script>
export default {
    name: 'wallet-index',
    data() {
        return {
            currentTab: 'all',
            tabs: [
                { key: 'all', label: '全部' },
                { key: 'recharge', label: '充值' },
                { key: 'withdraw', label: '提现' }
            ],
            balances: {
                wallet: 10000.0,
                bonus: 10000.0
            },
            list: [
                {
                    id: 1,
                    title: '充值',
                    time: '2025-11-13T14:06:00',
                    amount: 100.0,
                    type: 'recharge',
                    tag: '',
                    wallet: 10100.0,
                    bonus: 10100.0
                },
                {
                    id: 2,
                    title: '提现',
                    time: '2025-11-13T14:06:00',
                    amount: -100.0,
                    type: 'withdraw',
                    tag: '钱包',
                    wallet: 10000.0,
                    bonus: 10100.0
                },
                {
                    id: 3,
                    title: '提现',
                    time: '2025-11-13T14:06:00',
                    amount: -100.0,
                    type: 'withdraw',
                    tag: '赏金',
                    wallet: 10000.0,
                    bonus: 10100.0
                }
            ]
        };
    },
    computed: {
        filteredList() {
            if (this.currentTab === 'all') return this.list;
            if (this.currentTab === 'recharge') return this.list.filter(i => i.type === 'recharge');
            if (this.currentTab === 'withdraw') return this.list.filter(i => i.type === 'withdraw');
            return this.list;
        }
    },
    methods: {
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
        },
        withdraw(which) {
            console.log('withdraw', which);
            uni.navigateTo({ url: '/individual/pages/withdraw/index?tab=' + which });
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
    max-width: 340rpx;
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
    font-size: 24rpx;
    opacity: 0.95;
    text-decoration: underline;
}

.card-amount {
    font-size: 44rpx;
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
    min-height: 400rpx;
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