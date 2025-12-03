<template>
    <view class="announcement-page">
        <scroll-view class="list" scroll-y="true">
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
            
            <!-- 公告列表 -->
            <view v-else class="announceMentList"> 
                <view class="announcement-box">
                    <image src="/static/icon/nodata.png" class="announcement" alt="公告" mode="aspectFill" />
                </view>


                <!-- <view class="notext">     
                    暂无公告
                </view> -->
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
            items: [
                {
                    id: 1,
                    title: "中国突破人造太阳关键技术！",
                    excerpt: "以至如今茫茫的太空中，足足烧了50亿年之久的太阳，其核心的动力就是那一颗颗不断的核聚变的“火...",
                    time: Date.now() - 1000 * 60 * 60,
                    unread: true
                },
                {
                    id: 2,
                    title: "中国突破人造太阳关键技术！",
                    excerpt: "以至如今茫茫的太空中，足足烧了50亿年之久的太阳，其核心的动力就是那一颗颗不断的核聚变的“火...",
                    time: Date.now() - 1000 * 60 * 60 * 24,
                    unread: false
                }
            ]
        }
    },

    // onload(){
    //     this.getAnnounList()
    // },

    mounted(){
        this.getAnnounList()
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
        getAnnounList(){
            this.$http({
                url:"/index/notice/page",
                methods:"GET",
                data:{
                    pageNum:"1", 
                    pageSize:"10"
                }}).then(res=>{
                    console.log('哈哈哈哈哈',res)
                    this.items = res.rows
                })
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

.notext {
    margin-top: 20rpx;
    font-size: 28rpx;
    color: #999;
    margin: 20rpx auto 0 ;
}
</style>