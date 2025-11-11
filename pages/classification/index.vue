<template>
    <view class="container">
        <!-- 标签栏 -->
        <view class="tab-bar">
            <view class="tab-item" v-for="(tab, index) in tabs" :key="index" :class="{ active: activeTab === index }"
                @click="switchTab(index)">
                {{ tab.name }}
            </view>
        </view>

        <!-- 内容区域 -->
        <scroll-view class="content-scroll" scroll-y="true" @scrolltolower="loadMore">
            <view class="card-grid">
                <view class="card-item" v-for="(item, index) in guideList" :key="index" @click="navigateToDetail(item)">
                    <!-- 图片背景 -->
                    <image :src="item.avatar" mode="aspectFill" class="card-bg"></image>

                    <!-- 标签：五级向导 -->
                    <view class="label-badge">五级向导</view>

                    <!-- 信息-->
                    <view class="info-text">
                        {{ item.wizardName }}    |   ¥{{ item.price }}/天
                    </view>

                    <!-- 按钮 -->
                    <view class="order-btn" @click.stop="navigateToOrder(item)">立即下单</view>
                </view>
            </view>

            <!-- 加载更多提示 -->
            <view class="loading-text" v-if="loading">
                正在加载...
            </view>
            <view class="loading-text" v-else-if="hasMore">
                上滑加载更多
            </view>
            <view class="loading-text" v-else>
                没有更多了
            </view>
        </scroll-view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            activeTab: 0,
            tabs: [
                { name: '景点向导' },
                { name: '娱乐向导' },
                { name: '美食向导' }
            ],
            guideList: [],
            page: 1,
            pageSize: 4,
            loading: false,
            hasMore: true
        }
    },
    onLoad() {
        this.loadMockData();
    },
    methods: {
        switchTab(index) {
            this.activeTab = index;
            this.page = 1;
            this.guideList = [];
            this.hasMore = true;
            this.loadMockData();
        },

        loadMockData() {
            if (this.loading) return;
            this.loading = true;

            const mockData = [
                {
                    avatar: 'https://picsum.photos/seed/1/300/200',
                    wizardName: '王小二',
                    price: 128,
                    type: '景点向导'
                },
                {
                    avatar: 'https://picsum.photos/seed/2/300/200',
                    wizardName: '李大锤',
                    price: 150,
                    type: '娱乐向导'
                },
                {
                    avatar: 'https://picsum.photos/seed/3/300/200',
                    wizardName: '张三丰',
                    price: 130,
                    type: '美食向导'
                },
                {
                    avatar: 'https://picsum.photos/seed/4/300/200',
                    wizardName: '赵四',
                    price: 110,
                    type: '景点向导'
                },
                {
                    avatar: 'https://picsum.photos/seed/5/300/200',
                    wizardName: '钱五',
                    price: 160,
                    type: '娱乐向导'
                },
                {
                    avatar: 'https://picsum.photos/seed/6/300/200',
                    wizardName: '孙六',
                    price: 140,
                    type: '美食向导'
                },
                {
                    avatar: 'https://picsum.photos/seed/7/300/200',
                    wizardName: '周七',
                    price: 120,
                    type: '景点向导'
                },
                {
                    avatar: 'https://picsum.photos/seed/8/300/200',
                    wizardName: '吴八',
                    price: 170,
                    type: '娱乐向导'
                }
            ];

            const filtered = mockData.filter(item => item.type === this.tabs[this.activeTab].name);
            const newData = filtered.slice((this.page - 1) * this.pageSize, this.page * this.pageSize);

            if (newData.length === 0) {
                this.hasMore = false;
            } else {
                this.guideList.push(...newData);
                this.page++;
            }

            this.loading = false;
        },

        loadMore() {
            if (!this.hasMore || this.loading) return;
            this.loadMockData();
        },
        navigateToDetail(item) {
            uni.navigateTo({
                url: '/pages/guide/guideHomepage?wizardName=' + item.wizardName
            });
        },
        navigateToOrder(item) {
            uni.navigateTo({
                url: '/pages/guide/appointment?wizardName=' + item.wizardName
            });
        }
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
    /* 移除下划线 */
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

.content-scroll {
    flex: 1;
    background-color: #f5f5f5;
}

.card-grid {
    display: flex;
    flex-wrap: wrap;
    padding: 20rpx;
    gap: 20rpx;
}

.card-item {
    width: 340rpx;
    position: relative;
    overflow: hidden;
}

.card-bg {
    width: 330rpx;
    height: 406rpx;
    border-radius: 16rpx;
}

.label-badge {
    position: absolute;
    top: 16rpx;
    left: 16rpx;
    background-color: white;
    color: #333;
    font-size: 20rpx;
    padding: 4rpx 8rpx;
    border-radius: 18rpx;
    box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
    z-index: 2;
}

.info-text {
    position: absolute;
    bottom: 120rpx;
    left: 0;
    right: 0;
    text-align: center;
    color: white;
    font-size: 24rpx;
    font-weight: 500;
    padding: 0 16rpx;
    margin: 0 16rpx;
    z-index: 2;
}

.order-btn {
    width: 200rpx;
    height: 60rpx;
    border-radius: 30rpx;
    text-align: center;
    line-height: 60rpx;
    color: #fff;
    background-color: #333;
    font-size: 28rpx;
    font-weight: 500;
    padding: 0 16rpx;
    margin: 20rpx auto;
}

.loading-text {
    text-align: center;
    padding: 20rpx;
    color: #999;
    font-size: 26rpx;
}
</style>