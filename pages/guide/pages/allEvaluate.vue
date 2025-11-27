<template>
    <view class="all-evaluate-page">
        <!-- 搜索栏 -->
        <!-- <view class="search-wrap">
            <image src="/static/icon/search.png" class="search-icon" mode="aspectFill" />
            <input class="search-input" placeholder="搜索评论关键词" v-model="searchKeyword" @confirm="searchComments" />
        </view> -->

        <!-- 标题 & 数量 -->
        <view class="title-row">
            <text class="title-text">评论(<text class="count">{{ totalCount }}</text>)</text>
        </view>

        <!-- 列表 -->
        <scroll-view class="list" scroll-y="true" :style="{ height: listHeight + 'px' }" @scrolltolower="onReachBottom"
            :refresher-enabled="true" :refresher-triggered="refreshing" @refresherrefresh="onPullDownRefresh">
            <view class="item" v-for="(c, idx) in comments" :key="idx">
                <view class="user-info">
                    <image :src="c.userActive || '/static/default-avatar.png'" class="avatar" mode="aspectFill" />
                    <view class="right">
                        <view class="top">
                            <text class="name">{{ c.userName || c.targetName || '匿名用户' }}</text>
                            <text class="date">{{ formatDate(c.createTime) }}</text>
                        </view>

                        <view class="rating-row">
                            <view class="stars">
                                <uni-rate :readonly="true" :value="c.score || c.rating || 0" :max="5" :size="20"
                                    allow-half touchable="false" />
                            </view>
                        </view>
                    </view>
                </view>
                <text class="content">{{ c.content || c.comment || '该用户没有填写评论' }}</text>
            </view>

            <!-- 加载更多提示 -->
            <view class="loading-more" v-if="comments.length > 0">
                <text v-if="loadingMore">正在加载更多...</text>
                <text v-else-if="noMoreData">没有更多数据了</text>
                <text v-else>上拉加载更多</text>
            </view>

            <!-- 空状态 -->
            <view v-if="comments.length === 0 && !loadingMore" class="empty-state">
                <text class="empty-text">暂无评价</text>
            </view>
        </scroll-view>
    </view>
</template>

<script>
export default {
    name: "AllEvaluate",
    data() {
        return {
            totalCount: 0,
            guideId: '',
            comments: [],
            listHeight: 0,
            searchKeyword: '',
            pageNum: 1,
            pageSize: 10,
            refreshing: false,
            loadingMore: false,
            noMoreData: false
        }
    },
    onLoad(option) {
        this.guideId = option.guideId;
        this.calculateListHeight();
        this.getEvaluateList(true);
    },
    methods: {
        calculateListHeight() {
            const system = uni.getSystemInfoSync();
            // 计算列表高度，减去搜索栏和标题的高度
            this.listHeight = system.windowHeight - 80 - 20 - 30; // 搜索栏80rpx + 标题行20rpx + 间距30rpx
        },

        // 获取评价列表
        getEvaluateList(isRefresh = false) {
            const currentPage = isRefresh ? 1 : this.pageNum;

            // 设置加载状态
            if (isRefresh) {
                this.refreshing = true;
            } else {
                this.loadingMore = true;
            }

            this.$http({
                url: '/tripEvaluation/list/' + this.guideId,
                method: 'GET',
                data: {
                    pageNum: currentPage,
                    pageSize: this.pageSize,
                    keyword: this.searchKeyword || undefined
                }
            }).then(res => {
                if (isRefresh) {
                    this.refreshing = false;
                } else {
                    this.loadingMore = false;
                }

                if (res && res.code === 200) {
                    // 刷新时清空原数据
                    if (isRefresh) {
                        this.comments = res.rows || [];
                        this.noMoreData = false;
                    } else {
                        // 加载更多时追加数据
                        this.comments = [...this.comments, ...(res.rows || [])];
                    }

                    this.totalCount = res.total || 0;
                    this.pageNum = currentPage;

                    // 判断是否还有更多数据
                    if (this.comments.length >= this.totalCount) {
                        this.noMoreData = true;
                    }
                } else {
                    uni.showToast({
                        title: res.message || '获取评价列表失败',
                        icon: 'none'
                    });
                }
            }).catch(err => {
                if (isRefresh) {
                    this.refreshing = false;
                } else {
                    this.loadingMore = false;
                }
                uni.showToast({
                    title: '网络请求异常',
                    icon: 'none'
                });
            });
        },

        formatDate(ts) {
            if (!ts) return '';
            const d = new Date(ts);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${y}/${m}/${day}`;
        },

        // 下拉刷新
        onPullDownRefresh() {
            this.getEvaluateList(true);
        },

        // 上拉加载更多
        onReachBottom() {
            if (this.noMoreData || this.loadingMore) {
                return;
            }
            this.pageNum++;
            this.getEvaluateList();
        },

        // 搜索评论
        searchComments() {
            this.pageNum = 1;
            this.noMoreData = false;
            this.getEvaluateList(true);
        }
    }
}
</script>

<style scoped>
.all-evaluate-page {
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
    margin-top: 70rpx;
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

.user-info {
    display: flex;
    flex-direction: row;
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

.content {
    font-size: 26rpx;
    color: #666;
    line-height: 36rpx;
    margin-top: 6rpx;
}

/* 加载更多 */
.loading-more {
    text-align: center;
    padding: 20rpx;
    color: #999;
    font-size: 26rpx;
}

/* 空状态 */
.empty-state {
    text-align: center;
    padding: 100rpx 0;
}

.empty-text {
    color: #999;
    font-size: 28rpx;
}
</style>