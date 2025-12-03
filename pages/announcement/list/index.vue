<template>
    <view class="announcement-page">
        <scroll-view 
            class="list" 
            scroll-y="true"
            @scrolltolower="onReachBottom"
            refresher-enabled
            :refresher-triggered="refreshing"
            @refresherrefresh="onPullDownRefresh"
        >
            <!-- 数据列表 -->
            <view v-if="items.length > 0">
                <view class="card" v-for="(item, idx) in items" :key="idx" @click="openDetail(item)">
                    <view class="card-row">
                        <view class="card-content">
                            <view class="title-row">
                                <text class="title">{{ item.noticeTitle }}</text>
                                <!-- <view class="dot" v-if="item.unread"></view> -->
                            </view>
                            <!-- <view class="excerpt" v-html="item.noticeContent"></view> -->
                            <view class="meta-row">
                                <text class="date">{{ formatDate(item.createTime) }}</text>
                                <view class="view-detail" @click.stop="openDetail(item)">
                                    <text>查看详情</text>
                                    <image src="/static/icon/right.png" class="arrow" mode="aspectFill" />
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
            
            <!-- 加载状态 -->
            <loading v-if="loading && items.length === 0" :show="true" text="正在加载中..."></loading>
            
            <!-- 空状态 -->
            <view v-else-if="!loading && items.length === 0" class="announceMentList">
                <view class="announcement-box">
                    <image src="/static/icon/nodata.png"></image>
                </view>
            </view>

            <!-- 底部加载提示 -->
            <view v-if="items.length > 0 && loadingMore" class="loading-more">
                正在加载更多...
            </view>
            <view v-else-if="items.length > 0 && !hasMore" class="loading-more">
                没有更多数据了
            </view>

            <!-- 底部空白 -->
            <view style="height: 50rpx;"></view>
        </scroll-view>
    </view>
</template>

<script>
export default {
    name: "AnnouncementList",
    data() {
        return {
            items: [],
            pageNum: 1,
            pageSize: 10,
            hasMore: true,
            loading: false,
            loadingMore: false,
            refreshing: false
        }
    },

    onLoad() {
        this.loadAnnouncements();
    },
    
    methods: {
        openDetail(item) {
            uni.navigateTo({ url: `/pages/announcement/deited/detailed?id=${item.noticeId}` });
        },
        
        formatDate(ts) {
            if (!ts) return "";
            const d = new Date(ts);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, "0");
            const day = String(d.getDate()).padStart(2, "0");
            const hh = String(d.getHours()).padStart(2, "0");
            const mm = String(d.getMinutes()).padStart(2, "0");
            return `${y}-${m}-${day} ${hh}:${mm}`;
        },

        // 获取公告列表
        async loadAnnouncements(reset = false) {
            if (!reset && !this.hasMore) return;
            
            this.loading = reset;
            this.loadingMore = !reset;
            
            try {
                const res = await this.$http({
                    url: "/index/notice/page",
                    method: "GET",
                    data: {
                        pageNum: reset ? 1 : this.pageNum,
                        pageSize: this.pageSize
                    }
                });
                
                if (reset) {
                    this.items = res.rows;
                    this.pageNum = 1;
                } else {
                    this.items = [...this.items, ...res.rows];
                }
                
                // 更新页码和是否有更多数据
                if (res.rows.length < this.pageSize) {
                    this.hasMore = false;
                } else {
                    this.hasMore = true;
                    this.pageNum = reset ? 2 : this.pageNum + 1;
                }
            } catch (err) {
                console.error("获取公告列表失败:", err);
            } finally {
                this.loading = false;
                this.loadingMore = false;
                this.refreshing = false;
            }
        },

        // 下拉刷新
        onPullDownRefresh() {
            this.refreshing = true;
            this.loadAnnouncements(true);
        },

        // 上拉加载更多
        onReachBottom() {
            if (this.loading || this.loadingMore || !this.hasMore) return;
            this.loadAnnouncements(false);
        }
    }
}
</script>

<style scoped>
.announcement-page {
    background: #F9F9F9;
    min-height: 100vh;
    padding: 20rpx;
}

/* 卡片样式 */
.list {
    width: 100%;
}

.card {
    background: #fff;
    border-radius: 18rpx;
    padding: 28rpx;
    margin-bottom: 20rpx;
    position: relative;
}

/* 标题与红点 */
.title-row {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    margin-bottom: 12rpx;
}

.title {
    font-size: 30rpx;
    color: #333;
    font-weight: 700;
    flex: 1;
}

.dot {
    width: 18rpx;
    height: 18rpx;
    background: #ff4d4f;
    border-radius: 50%;
    margin-left: 12rpx;
}

/* 摘要文本：多行截断 */
.excerpt {
    font-size: 26rpx;
    color: #666;
    line-height: 38rpx;
    /* 只显示一行 */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 18rpx;
    border-bottom: 1px solid #E5E5E5;
    padding-bottom: 18rpx;
}

/* 元信息行 */
.meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.date {
    font-size: 24rpx;
    color: #999;
}

.view-detail {
    display: flex;
    align-items: center;
    color: #999;
    font-size: 24rpx;
}

.arrow {
    width: 8rpx;
    height: 15rpx;
    margin-left: 6rpx;
    opacity: 0.6;
}

.announceMentList {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  height: 100vh;
}

.announcement-box {
 display: flex;
 justify-content: center;
 align-items: center;
 width: 190rpx;
 height: 160rpx;
 margin-top: 130rpx;
}

.announcement {
  width: 190rpx;
  height: 160rpx;
}

.loading-more {
    text-align: center;
    padding: 20rpx;
    font-size: 26rpx;
    color: #999;
}
</style>