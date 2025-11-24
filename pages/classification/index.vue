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
			<scroll-view class="content-scroll" scroll-x="true" :scroll-left="contentScrollLeft"
				@scroll="onContentScroll" :scroll-with-animation="true" enhanced="true" :show-scrollbar="false">
				<view class="content-container" :style="{ width: contentWidth + 'px' }">
					<view class="content-page" v-for="(page, pageIndex) in tabs" :key="pageIndex"
						:style="{ width: windowWidth + 'px' }">
						<scroll-view class="page-scroll" scroll-y="true" @scrolltolower="loadMore(pageIndex)">
							<view class="card-grid">
								<view class="card-item" v-for="(item, index) in pageData[pageIndex]" :key="index"
									@click="navigateToDetail(item)">
									<!-- 图片背景 -->
									<image :src="item.img" mode="aspectFill" class="card-bg"></image>

									<!-- 标签：五级向导 -->
									<view class="label-badge">{{ item.level }}级向导</view>

									<!-- 信息-->
									<view class="info-text">
										<view class="info-text-name">{{ item.wizardName }}</view>
										<view class="info-text-price">¥{{ item.price / 100 }}/小时</view>
										
									</view>

									<!-- 按钮 -->
									<view class="order-btn" @click.stop="navigateToOrder(item)">查看详情</view>
								</view>

							</view>

							<!-- 加载更多提示 -->
							<view class="loading-text" v-if="loading[pageIndex]">
								正在加载...
							</view>
							<view class="loading-text" v-else-if="hasMore[pageIndex]">
								上滑加载更多
							</view>
							<view class="loading-text" v-else>
								没有更多了
							</view>
						</scroll-view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			activeTab: 0,
			tabs: [],
			pageData: {}, // 每个tab对应的数据
			tabScrollLeft: 0,
			contentScrollLeft: 0,
			windowWidth: 375, // 默认屏幕宽度
			page: {}, // 每个tab的页码
			pageSize: 10,
			loading: {}, // 每个tab的加载状态
			hasMore: {}, // 每个tab是否还有更多数据
			total: {} // 每个tab的总数据量
		}
	},
	computed: {
		contentWidth() {
			return this.tabs.length * this.windowWidth;
		}
	},
	onLoad() {
		// 获取屏幕宽度
		uni.getSystemInfo({
			success: (res) => {
				this.windowWidth = res.windowWidth;
			}
		});

		this.GuideClassification();
	},
	methods: {
		switchTab(index) {
			this.activeTab = index;
			this.contentScrollLeft = index * this.windowWidth;
			this.$nextTick(() => {
				const tabWidth = 120;
				this.tabScrollLeft = index * tabWidth - this.windowWidth / 2 + tabWidth / 2;
			});

			if (!this.pageData[index] || this.pageData[index].length === 0) {
				this.loadDataForTab(index);
			}
		},
		onContentScroll(e) {
			const scrollLeft = e.detail.scrollLeft;
			const currentIndex = Math.round(scrollLeft / this.windowWidth);
			if (this.activeTab !== currentIndex) {
				this.activeTab = currentIndex;

				this.$nextTick(() => {
					const tabWidth = 120;
					this.tabScrollLeft = currentIndex * tabWidth - this.windowWidth / 2 + tabWidth / 2;
				});

				if (!this.pageData[currentIndex] || this.pageData[currentIndex].length === 0) {
					this.loadDataForTab(currentIndex);
				}
			}
		},
		loadMore(pageIndex) {
			if (!this.hasMore[pageIndex] || this.loading[pageIndex]) return;
			this.loadDataForTab(pageIndex, true);
		},
		loadDataForTab(tabIndex, loadMore = false) {
			// 初始化tab状态
			if (this.page[tabIndex] === undefined) {
				this.$set(this.page, tabIndex, 1);
				this.$set(this.loading, tabIndex, false);
				this.$set(this.hasMore, tabIndex, true);
				this.$set(this.pageData, tabIndex, []);
				this.$set(this.total, tabIndex, 0);
			}

			if (loadMore) {
				this.page[tabIndex]++;
			} else {
				this.page[tabIndex] = 1;
				this.$set(this.pageData, tabIndex, []);
			}

			this.loading[tabIndex] = true;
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
					console.log("加载更多");
					this.pageData[tabIndex] = [...this.pageData[tabIndex], ...res.records];
				} else {
					this.pageData[tabIndex] = res.records;
				}

				this.total[tabIndex] = res.total;
				this.hasMore[tabIndex] = this.pageData[tabIndex].length < res.total;
				this.loading[tabIndex] = false;
			}).catch(() => {
				if (loadMore) {
					this.page[tabIndex]--;
				}
				this.loading[tabIndex] = false;
			});
		},
		navigateToDetail(item) {
			uni.navigateTo({
				url: '/pages/guide/pages/guideHomepage?id=' + item.id
			});
		},
		navigateToOrder(item) {
			uni.navigateTo({
				url: `/pages/guide/pages/appointment?guideId=${item.id}`
			});
		},
		GuideClassification() {
			this.$http({
				url: "/index/wizardType/page",
				method: "GET",
				data: {
					pageNum: 1,
					pageSize: 100 // 获取所有分类
				}
			}).then((res) => {
				this.tabs = res.records;
				// 初始化所有tab的数据状态
				this.tabs.forEach((tab, index) => {
					this.$set(this.page, index, 1);
					this.$set(this.loading, index, false);
					this.$set(this.hasMore, index, true);
					this.$set(this.pageData, index, []);
					this.$set(this.total, index, 0);
				});

				// 加载第一个tab的数据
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

.content-scroll {
	height: 100%;
	white-space: nowrap;
}

.content-container {
	display: flex;
	height: 100%;
}

.content-page {
	display: inline-block;
	height: 100%;
	vertical-align: top;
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
	height: 480rpx;
	border-radius: 16rpx;
	margin-bottom: 20rpx;
	position: relative;
	overflow: hidden;
}

.card-bg {
	position: absolute;
	width: 100%;
	height: 406rpx;
	border-radius: 35rpx;
}

.label-badge {
	position: absolute;
	top: 20rpx;
	left: 20rpx;
	background-color: rgba(0, 0, 0, 0.6);
	color: #fff;
	font-size: 24rpx;
	padding: 6rpx 12rpx;
	border-radius: 20rpx;
}

.info-text {
	padding: 20rpx;
	font-size: 24rpx;
	position: absolute;
	z-index: 1;
	bottom: 78rpx;
	left: 0;
	color: #fff;
	font-weight: bold;
	display: flex;
	flex-direction: row;
	align-items: center;
	width: 291rpx;
	background: #000000;
	opacity: 0.3;
	border-radius: 0 0 35rpx 35rpx;
}

.info-text-name {
	font-size: 24rpx;
	border-right: 1px solid #fff;
	padding-right: 20rpx;
	margin-left: 80rpx;
}

.info-text-price {
	font-size: 24rpx;
	margin-left: 20rpx;
}

.order-btn {
	position: absolute;
	bottom: 5rpx;
	right: 100rpx;
	background-color: #333;
	color: #fff;
	font-size: 24rpx;
	padding: 10rpx 20rpx;
	border-radius: 30rpx;
}

.loading-text {
	text-align: center;
	padding: 20rpx;
	font-size: 24rpx;
	color: #999;
}
</style>