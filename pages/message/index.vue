<template>
    <view class="container">
        <!-- 标签栏 -->
        <view class="tab-bar">
            <view class="tab-item" v-for="(tab, index) in tabs" :key="index" :class="{ active: activeTab === index }"
                @click="switchTab(index)">
                {{ tab.name }}
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            activeTab: 0,
            tabs: [
                { name: '全部' },
                { name: '系统消息' },
                { name: '客户消息' },
                { name: '群聊消息' }
            ],
        }
    },
    onLoad() {
    },
    methods: {

    }
}
</script>

<style>
.container {
    background-color: #f5f5f5;
    height: 100vh;
}

.tab-bar {
    display: flex;
    background-color: #fff;
    border-bottom: none;
    padding: 20rpx 0;
    box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
}

.tab-item {
    flex: 1;
    text-align: center;
    font-size: 30rpx;
    color: #333;
    padding: 10rpx 0;
    transition: all 0.3s;
}

.tab-item.active {
    color: #333;
    font-weight: bold;
    font-size: 34rpx;
}
</style>