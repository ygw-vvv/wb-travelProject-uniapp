<template>
	<view class="container">
		<!-- 标签栏 -->
		<view class="tab-bar">
			<scroll-view class="tab-scroll" scroll-x="true" :scroll-left="tabScrollLeft" :scroll-with-animation="true"
				show-scrollbar="false">
				<view class="tab-container">
					<view class="tab-item" v-for="(item, index) in tabs" :key="index"
						:class="{ active: activeTab === index }" @click="switchTab(index)">
						{{ item.typeName }}
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 内容区域 -->
		<view class="content-wrapper">
			<swiper class="content-swiper" :current="activeTab" @change="onSwiperChange" :duration="300">
				<swiper-item v-for="(page, pageIndex) in tabs" :key="pageIndex">
					<scroll-view class="page-scroll" scroll-y="true" @scrolltolower="loadMore(pageIndex)"
						refresher-enabled refresher-triggered="refreshing[pageIndex]"
						@refresherrefresh="onRefresh(pageIndex)">

						<!-- 下拉刷新状态 -->
						<view class="refresh-state" v-if="refreshing[pageIndex]">
							正在刷新...
						</view>

						<!-- 数据内容 -->
						<view v-if="pageData[pageIndex] && pageData[pageIndex].length > 0">
							<view class="card-grid">
								<view class="card-item" v-for="(item, index) in pageData[pageIndex]" :key="index"
									@click="navigateToDetail(item)">
									<!-- 图片背景 -->
									<view class="img_box">
										<image :src="item.img" mode="aspectFill" class="card-bg"></image>
										<!-- 标签：五级向导 -->
										<view class="label-badge">{{ item.level }}级向导</view>
										<!-- 信息-->
										<view class="info-text">
											<view class="info-text-name">{{ item.wizardName }}</view>
											<view class="info-text-price">¥{{ item.price / 100 }}/小时</view>
										</view>
									</view>
									<!-- 按钮 -->
									<view class="order-btn" @click.stop="navigateToOrder(item)">立即下单</view>
								</view>
							</view>
						</view>

						<!-- 加载状态 -->
						<loading v-if="loading[pageIndex] && (!pageData[pageIndex] || pageData[pageIndex].length === 0)" :show="true" text="正在加载中..."></loading>

						<!-- 空数据状态 -->
						<view v-else-if="!loading[pageIndex] && (!pageData[pageIndex] || pageData[pageIndex].length === 0) && !refreshing[pageIndex]" class="empty-state">
							<image src="/static/icon/nodata.png"></image>
						</view>

						<!-- 加载更多提示 -->
						<view class="loading-text" v-if="loading[pageIndex] && pageData[pageIndex].length > 0">
							正在加载...
						</view>
						<view class="loading-text" v-else-if="hasMore[pageIndex]">
							上滑加载更多
						</view>
						<view class="loading-text" v-else-if="pageData[pageIndex].length > 0">
							没有更多了
						</view>
					</scroll-view>
				</swiper-item>
			</swiper>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			activeTab: 0,
			tabs: [],
			pageData: {},
			tabScrollLeft: 0,
			windowWidth: 375,
			page: {},
			pageSize: 10,
			loading: {},
			hasMore: {},
			total: {},
			refreshing: {}
		}
	},
	computed: {
		contentWidth() {
			return this.tabs.length * this.windowWidth;
		}
	},
	onShow() {
		this.GuideClassification();
	},

	onLoad() {
		uni.getSystemInfo({
			success: (res) => {
				this.windowWidth = res.windowWidth;
			}
		});
	},
	methods: {

		// 切换Tab
		switchTab(index) {
			this.activeTab = index;
			this.updateTabScroll();

			if (!this.pageData[index] || this.pageData[index].length === 0) {
				this.loadDataForTab(index);
			}
		},

		// 更新Tab的滚动位置
		onSwiperChange(e) {
			this.activeTab = e.detail.current;
			this.updateTabScroll();

			if (!this.pageData[this.activeTab] || this.pageData[this.activeTab].length === 0) {
				this.loadDataForTab(this.activeTab);
			}
		},

		// 获取Tab的滚动位置
		updateTabScroll() {
			this.$nextTick(() => {
				const tabWidth = 120;
				this.tabScrollLeft = this.activeTab * tabWidth - this.windowWidth / 2 + tabWidth / 2;
			});
		},

		// 加载更多
		loadMore(pageIndex) {
			if (!this.hasMore[pageIndex] || this.loading[pageIndex]) return;
			this.loadDataForTab(pageIndex, true);
		},

		// 下拉刷新
		onRefresh(pageIndex) {
			if (this.refreshing[pageIndex]) return;
			this.refreshing[pageIndex] = true;
			this.loadDataForTab(pageIndex, false, true);
		},

		// 加载数据
		loadDataForTab(tabIndex, loadMore = false, isRefresh = false) {
			if (this.page[tabIndex] === undefined) {
				this.$set(this.page, tabIndex, 1);
				this.$set(this.loading, tabIndex, false);
				this.$set(this.hasMore, tabIndex, true);
				this.$set(this.pageData, tabIndex, []);
				this.$set(this.total, tabIndex, 0);
				this.$set(this.refreshing, tabIndex, false);
			}

			if (loadMore) {
				this.page[tabIndex]++;
			} else if (!isRefresh) {
				this.page[tabIndex] = 1;
				this.$set(this.pageData, tabIndex, []);
			}

			this.loading[tabIndex] = !isRefresh; // 刷新时不显示加载状态
			if (isRefresh) this.refreshing[tabIndex] = true;

			this.$http({
				url: "/index/wizard/classify",
				method: "GET",
				data: {
					pageNum: this.page[tabIndex],
					pageSize: this.pageSize,
					wizardType: this.tabs[tabIndex].wizardTypeId
				}
			}).then((res) => {
				if (loadMore) {
					this.pageData[tabIndex] = [...this.pageData[tabIndex], ...res.records];
				} else if (isRefresh) {
					this.pageData[tabIndex] = res.records;
				} else {
					this.pageData[tabIndex] = res.records;
				}

				this.total[tabIndex] = res.total;
				this.hasMore[tabIndex] = this.pageData[tabIndex].length < res.total;
				this.loading[tabIndex] = false;
				this.refreshing[tabIndex] = false;
			}).catch(() => {
				if (loadMore) {
					this.page[tabIndex]--;
				}
				this.loading[tabIndex] = false;
				this.refreshing[tabIndex] = false;
			});
		},

		// 跳转详情
		navigateToDetail(item) {
			uni.navigateTo({
				url: '/pages/guide/pages/guideHomepage?id=' + item.id
			});
		},

		// 跳转订单
		navigateToOrder(item) {
			uni.navigateTo({
				url: `/pages/guide/pages/appointment?guideId=${item.id}`
			});
		},

		// 跳转预约
		navigateToAppointment(item) {
			uni.navigateTo({
				url: '/pages/guide/pages/appointment?guideId=' + item.id
			});
		},
		// 获取分类
		GuideClassification() {
			this.$http({
				url: "/index/wizardType/page",
				method: "GET",
				data: {
					pageNum: 1,
					pageSize: 100
				}
			}).then((res) => {
				this.tabs = res.records;
				this.tabs.forEach((tab, index) => {
					this.$set(this.page, index, 1);
					this.$set(this.loading, index, false);
					this.$set(this.hasMore, index, true);
					this.$set(this.pageData, index, []);
					this.$set(this.total, index, 0);
					this.$set(this.refreshing, index, false);
				});

				if (this.tabs.length > 0) {
					this.loadDataForTab(0);
				}
			});
		}
	}
}
</script>

<style>
.container {
	background-color: #f5f5f5;
	height: 100vh;
	display: flex;
	flex-direction: column;
}

.tab-bar {
	background-color: #fff;
	border-bottom: none;
	box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
	position: relative;
	z-index: 10;
}

.tab-scroll {
	white-space: nowrap;
	width: 100%;
}

.tab-container {
	display: inline-block;
}

.tab-item {
	display: inline-block;
	padding: 30rpx 40rpx;
	font-size: 28rpx;
	color: #666;
	text-align: center;
}

.tab-item.active {
	color: #333;
	font-weight: bold;
	position: relative;
}

.tab-item.active::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 20%;
	width: 60%;
	height: 6rpx;
	background-color: #333;
	border-radius: 3rpx;
}

.content-wrapper {
	flex: 1;
	overflow: hidden;
}

.content-swiper {
	height: 100%;
}

.page-scroll {
	height: 100%;
}

.card-grid {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	padding: 20rpx;
}

.card-item {
	width: 330rpx;
	border-radius: 16rpx;
	margin-bottom: 20rpx;
	overflow: hidden;
}

.img_box{
	width: 100%;
	height: 408rpx;
	position: relative;
	border-radius: 35rpx;
	overflow: hidden;
}
.card-bg {
	width: 100%;
	height: 408rpx;
}

.label-badge {
	position: absolute;
	top: 20rpx;
	left: 20rpx;
	background-color: #fff;
	color: #333;
	font-size: 24rpx;
	padding: 6rpx 12rpx;
	border-radius: 20rpx;
}

.info-text {
	padding: 20rpx;
	font-size: 24rpx;
	position: absolute;
	z-index: 1;
	bottom: 0;
	left: 0;
	color: #fff;
	font-weight: bold;
	text-align: center;
	width: 291rpx;
	background: rgba(0, 0, 0, 0.5);
	border-radius: 0 0 35rpx 35rpx;
	font-size: 24rpx;
}

.info-text-name,.info-text-price { 
	display: inline-block;
	margin:0 10rpx ;
	position: relative;
} 
 .info-text-name::after{
	 content: ' ';
	 position: absolute;
	 right:-6px;
	 top:50%;
	 background: #fff;
	 height: 14px;
	 width: 2px;
	 margin-top: -7px;
 }

.order-btn { 
	background-color: #333;
	color: #fff;
	font-size: 24rpx;
	border-radius: 30rpx;
	width: 220rpx;
	padding: 15rpx 0;
	text-align: center;
	margin: 20rpx auto 0 auto;
}

.loading-text {
	text-align: center;
	padding: 20rpx;
	font-size: 24rpx;
	color: #999;
}

/* 空状态样式 */
.empty-state {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 100rpx 0;
}

.empty-icon {
	width: 200rpx;
	height: 200rpx;
	margin-bottom: 30rpx;
}

.empty-text {
	font-size: 28rpx;
	color: #999;
}

/* 刷新状态 */
.refresh-state {
	text-align: center;
	padding: 20rpx;
	font-size: 24rpx;
	color: #999;
}
</style>