<template>
	<view class="container">
		<!-- 全局loading组件 -->
		<loading :show="searchLoading" text="搜索中..."></loading>
		
		<!-- 搜索框 -->
		<view class="search-header">
			<view class="search-bar">
				<uni-search-bar 
					class="uni-search-bar" 
					radius="12" 
					placeholder="请输入向导名称" 
					clearButton="auto"
					cancelButton="none" 
					@confirm="handleSearch" 
					@input="onSearchInput" 
					@clear="onSearchClear"
					background="#fff" 
					v-model="searchText" 
					focus="true" />
			</view>
			<view class="cancel-btn" @click="goBack">取消</view>
		</view>

		<!-- 搜索结果列表 -->
		<view class="search-results" v-if="searchResults.length > 0">
			<scroll-view class="results-scroll" scroll-y="true">
				<view class="search-result-item" v-for="(item, index) in searchResults" :key="index"
					@click="navigateToDetail(item)">
					<view class="result-avatar">
						<image :src="item.img" mode="aspectFill" class="result-avatar-img"></image>
					</view>
					<view class="result-content">
						<text class="result-name">{{ item.wizardName }}</text>
						<text class="result-desc">{{ item.description }}</text>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 空状态 -->
		<view class="search-empty" v-if="dataLoaded && searchResults.length === 0 && searchText">
			<image class="empty-image" src="/static/icon/nodata.png"></image>
		</view>

		<!-- 默认提示 -->
		<view class="search-placeholder" v-if="!searchText && !searchLoading && !dataLoaded">
			<text class="placeholder-text">请输入要搜索的向导名称</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			searchText: '',
			searchResults: [],
			// 防抖定时器
			searchTimer: null,
			searchLoading: false,
			// 数据加载完成状态
			dataLoaded: false
		}
	},
	methods: {
		// 返回上一页
		goBack() {
			uni.navigateBack();
		},

		// 搜索输入处理
		onSearchInput(value) {
			this.searchText = value;

			// 防抖处理，避免频繁调用接口
			clearTimeout(this.searchTimer);
			this.searchTimer = setTimeout(() => {
				if (this.searchText.trim()) {
					this.performSearch(this.searchText.trim());
				} else {
					this.searchResults = [];
					this.dataLoaded = false;
				}
			}, 300);
		},

		// 清空搜索
		onSearchClear() {
			this.searchText = '';
			this.searchResults = [];
			this.dataLoaded = false;
		},

		// 处理搜索确认
		handleSearch(val) {
			if (val.value.trim()) {
				this.performSearch(val.value.trim());
			}
		},

		// 执行搜索
		async performSearch(keyword) {
			try {
				this.searchLoading = true; // 开始加载
				this.dataLoaded = false; // 重置数据加载完成状态
				const res = await this.$http({
					url: "/guide/list",
					method: "GET",
					data: {
						wizardName: keyword
					}
				});

				this.searchResults = res.rows || [];
			} catch (error) {
				console.error('搜索失败:', error);
				this.searchResults = [];
			} finally {
				this.searchLoading = false; // 加载完成
				this.dataLoaded = true; // 标记数据加载完成
			}
		},

		// 跳转到向导详情
		navigateToDetail(item) {
			uni.navigateTo({
				url: '/pages/guide/pages/guideHomepage?id=' + item.id
			});
		}
	}
}
</script>

<style scoped>
.container {
	/* background: #fff; */
	display: flex;
	flex-direction: column;
}

.search-header {
	display: flex;
	align-items: center;
	padding: 20rpx;
	position: relative;
	/* background: #f8f8f8; */
}

.search-bar {
	flex: 1;
}

.cancel-btn {
	padding: 0 20rpx;
	font-size: 28rpx;
	color: #666;
}

:deep() .uni-searchbar__box {
	box-shadow: 0 4rpx 0 rgba(105, 104, 104, 0.1);
	background: #fff;
}

.results-scroll {
	flex: 1;
}

.search-result-item {
	display: flex;
	padding: 30rpx 20rpx;
	border-bottom: 1rpx solid #eee;
}

.result-avatar {
	width: 100rpx;
	height: 100rpx;
	border-radius: 10rpx;
	overflow: hidden;
	margin-right: 20rpx;
}

.result-avatar-img {
	width: 100%;
	height: 100%;
}

.result-content {
	flex: 1;
	display: flex;
	flex-direction: column;
	justify-content: center;
}

.result-name {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
	margin-bottom: 10rpx;
}

.result-desc {
	font-size: 26rpx;
	color: #666;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
	overflow: hidden;
}

/* 空状态样式 */
.search-empty {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.empty-image {
	width: 200rpx;
	height: 265rpx;
	margin-bottom: 20rpx;
}

.empty-text {
	font-size: 28rpx;
	color: #999;
}

/* 默认提示样式 */
.search-placeholder {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
}

.placeholder-text {
	font-size: 28rpx;
	color: #999;
}
</style>