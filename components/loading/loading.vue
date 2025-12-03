<template>
	<view class="loading-container" v-if="show">
		<view class="loading-overlay"></view>
		<view class="loading-content">
			<image class="loading-image" src="/static/icon/loading_icon.gif" mode="aspectFit"></image>
			<text class="loading-text">{{ text }}</text>
		</view>
	</view>
</template>

<script>
export default {
	name: 'loading',
	props: {
		show: {
			type: Boolean,
			default: false
		},
		text: {
			type: String,
			default: '正在加载中'
		}
	}
}
</script>

<style lang="scss" scoped>
.loading-container {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	z-index: 9999;
	display: flex;
	justify-content: center;
	align-items: center;
}

.loading-overlay {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	// background-color: rgb(253, 251, 251);
}

.loading-content {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 30rpx;
	background-color: #fff;
	border-radius: 16rpx;
	// box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.3);
}

.loading-image {
	width: 100rpx;
	height: 100rpx;
	margin-bottom: 20rpx;
}

.loading-text {
	font-size: 28rpx;
	color: #333;
	text-align: center;
}
</style>