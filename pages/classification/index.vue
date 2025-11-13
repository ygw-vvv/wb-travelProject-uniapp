<template>
	<view class="container">
		<!-- 标签栏 -->
		<view class="tab-bar">
			<view class="tab-item" v-for="(item, index) in tabs" :key="index" :class="{ active: activeTab === index }"
				@click="switchTab(index)">
				{{ item.typeName }}
			</view>
		</view>

		<!-- 内容区域 -->
		<scroll-view class="content-scroll" scroll-y="true" @scrolltolower="loadMore">
			<view class="card-grid">
				<view class="card-item" v-for="(item, index) in guideList" :key="index" @click="navigateToDetail(item)">
					<!-- 图片背景 -->
					<image :src="item.img" mode="aspectFill" class="card-bg"></image>

					<!-- 标签：五级向导 -->
					<view class="label-badge">{{ item.level }}级向导</view>

					<!-- 信息-->
					<view class="info-text">
						{{ item.wizardName }} | ¥{{ item.price }}/小时
					</view>

					<!-- 按钮 -->
					<view class="order-btn" @click.stop="navigateToOrder(item)">查看详情</view>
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
				tabs: [],
				guideList: [],
				page: 1,
				pageSize: 4,
				loading: false,
				hasMore: true
			}
		},
		onLoad() {
			this.GuideClassification(); //向导分类接口
		},
		mounted() {
			this.GuideClassification();
		},
		methods: {
			switchTab(index) {
				this.activeTab = index;
				this.page = 1;
				this.guideList = [];
				this.hasMore = true;
				this.GuideClassification();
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
				console.log(item)
				uni.navigateTo({
					url: `/pages/guide/pages/guideHomepage?guideId=${item.id}`
				});
			},
			GuideClassification() { //分类查询
				this.$http({
					url: "/index/wizardType/page",
					method: "GET",
					data: {
						"pageSize": 1,
						"pageNum": 10
					}
				}).then((res) => {
					this.tabs = res.records
					this.GuideClassificationList();
				})
			},
			GuideClassificationList() { //根据分类id查询该id下分类数据

				this.$http({
					url: "/index/wizard/classify",
					method: "GET",
					data: {
						"pageSize": 1,
						"pageNum": 10,
						"wizardType": 1
					}
				}).then((res) => {
					this.guideList = res.records
					console.log(this.guideList, "vvvvvvvvvv")
					//this.tabs = res.records
				})
			},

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