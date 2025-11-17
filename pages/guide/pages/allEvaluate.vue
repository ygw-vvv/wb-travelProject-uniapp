<template>
    <view class="page">
        <!-- 搜索栏 -->
        <view class="search-wrap">
            <image src="/static/icon/search.png" class="search-icon" mode="aspectFill" />
            <input class="search-input" placeholder="搜索评论关键词" />
        </view>

        <!-- 标题 & 数量 -->
        <view class="title-row">
            <text class="title-text">评论(<text class="count">{{ totalCount }}</text>)</text>
        </view>

        <!-- 列表 -->
        <scroll-view class="list" scroll-y="true" :style="{ height: listHeight + 'px' }">
            <view class="item" v-for="(c, idx) in comments" :key="idx">
                <view class="">
                    <image :src="c.avatar || '/static/default-avatar.png'" class="avatar" mode="aspectFill" />
                    <view class="right">
                        <view class="top">
                            <text class="name">{{ c.nickName || '匿名' }}</text>
                            <text class="date">{{ formatDate(c.createTime) }}</text>
                        </view>

                        <view class="rating-row">
                            <view class="stars">
                                <uni-rate :readonly="true" :value="c.rating" allow-half />
                            </view>
                        </view>
                    </view>
                </view>
                <text class="content">{{ c.content }}</text>
            </view>

            <!-- 占位多条，模拟长列表 -->
            <view style="height:30rpx;"></view>
        </scroll-view>
    </view>
</template>

<script>
export default {
    name: "AllEvaluate",
    data() {
        return {
            totalCount: 1010,
            comments: [
                {
                    avatar: '/static/default-avatar.png',
                    nickName: 'www滋滋滋',
                    createTime: 1731705600000, // 示例时间
                    rating: 4,
                    content: '这个向导非常不错，路很熟。这个向导非常不错，路很熟。这个向导非常不错，路很熟。'
                },
                {
                    avatar: '/static/default-avatar.png',
                    nickName: '游客A',
                    createTime: 1731629200000,
                    rating: 3,
                    content: '时间安排很好，服务热情。'
                },
                {
                    avatar: '/static/default-avatar.png',
                    nickName: '游客B',
                    createTime: 1731542800000,
                    rating: 5,
                    content: '行程安排专业，推荐！'
                },
                {
                    avatar: '/static/default-avatar.png',
                    nickName: '游客C',
                    createTime: 1731456400000,
                    rating: 4,
                    content: '非常棒的体验，下次还会找他。'
                },
                // 可复制以生成更多条目用于测试滚动
            ],
            listHeight: 0
        }
    },
    onReady() {
        // 计算可滚动区域高度（适配固定顶部占位）
        const system = uni.getSystemInfoSync();
        // 留出顶部安全区 + 搜索条 + 标题高度约 240rpx -> 换算 px
        const pxRatio = system.screenWidth / 750;
        const reservedRpx = 240; // 根据实际调整
        this.listHeight = system.windowHeight - Math.round(reservedRpx * pxRatio);
    },
    methods: {
        formatDate(ts) {
            if (!ts) return '';
            const d = new Date(ts);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${y}/${m}/${day}`;
        }
    }
}
</script>

<style scoped>
.page {
    background: #fff;
    min-height: 100vh;
    padding: 20rpx;
}

/* 搜索 */
.search-wrap {
    height: 80rpx;
    border-radius: 40rpx;
    background: #f5f5f5;
    display: flex;
    align-items: center;
    padding: 0 20rpx;
    margin-bottom: 20rpx;
}

.search-icon {
    width: 36rpx;
    height: 36rpx;
    margin-right: 12rpx;
    opacity: 0.6;
}

.search-input {
    flex: 1;
    height: 60rpx;
    font-size: 26rpx;
    background: transparent;
    border: none;
    outline: none;
}

/* 标题 */
.title-row {
    margin-bottom: 18rpx;
}

.title-text {
    font-size: 32rpx;
    color: #333;
    font-weight: 600;
}

.count {
    color: #999;
    font-weight: 400;
}

/* 列表项 */
.list {
    width: 100%;
}

.item {
    display: flex;
    flex-direction: column;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
}

.avatar {
    width: 86rpx;
    height: 86rpx;
    border-radius: 43rpx;
    margin-right: 20rpx;
}

.right {
    flex: 1;
}

.top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10rpx;
}

.name {
    font-size: 28rpx;
    color: #333;
    font-weight: 600;
}

.date {
    font-size: 22rpx;
    color: #999;
}

.rating-row {
    margin-bottom: 8rpx;
}

.stars {
    display: flex;
    align-items: center;
    gap: 6rpx;
}

.star {
    width: 28rpx;
    height: 28rpx;
}

.content {
    font-size: 26rpx;
    color: #666;
    line-height: 36rpx;
    margin-top: 6rpx;
}
</style>