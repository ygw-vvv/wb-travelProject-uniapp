<template>
	<view class="appointment-page">
		<!-- 订单详情内容 -->
		<view class="appointment-content">
			<view class="order-header">
				<view class="header-title">订单详情</view>
				<view class="order-status">已取消</view>
			</view>
			<view class="order-details">
				<view class="detail-item">
					<text class="label">目的地</text>
					<text class="value">{{ destination || '宜宾合江门' }}</text>
				</view>
				<view class="detail-item">
					<text class="label">预约时长</text>
					<text class="value">{{ duration }}小时</text>
				</view>
				<view class="detail-item">
					<text class="label">预约日期</text>
					<text class="value">{{ selectedDate || '2025-11-13' }}</text>
				</view>
				<view class="detail-item">
					<text class="label">车费</text>
					<text class="value">¥{{ fee || 253 }}</text>
				</view>
				<view class="detail-item">
					<text class="label">保险</text>
					<text class="value">¥{{ insurancePrice || 60 }}</text>
				</view>
				<view class="detail-item">
					<text class="label">预约项目</text>
					<view class="project-grid">
						<view v-for="(item, index) in projects" :key="index" class="project-btn">
							{{ item }}
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			destination: '',
			duration: 6,
			selectedDate: '',
			fee: 253,
			insurancePrice: 60,
			projects: ['景点', '景点', '景点', '景点', '景点', '景点'],
			orderId: ''
		};
	},
	onLoad(options) {
		this.orderId = options.orderId;
		this.getOrderDetail();
	},
	methods: {
		// 获取订单详情
		getOrderDetail() {
			this.$http({
				url: '/order/' + this.orderId,
				method: 'GET',
			}).then(res => { 
				console.log(res);
				if (res) {
							
				} else {
					uni.showToast({
						title: res.message || '获取订单详情失败',
						icon: 'none'
					});
				}
			});
		},

		navigateBack() {
			uni.navigateBack({
				delta: 1
			});
		}
	}
};
</script>

<style scoped>
.appointment-page {
	background-color: #F9F9F9;
	padding: 20rpx;
}

.appointment-content {
	margin-top: 20rpx;
	display: flex;
	flex-direction: column;
	background: #fff;
	border-radius: 20rpx;
	padding: 10rpx;
		
}
.order-details{
	padding: 0 30rpx;
}
.order-header {
	font-size: 32rpx;
	font-weight: 500;
	color: #333333;
	margin-bottom: 20rpx;
	position: relative;
	border-bottom: 1rpx solid #EEEEEE;
	padding-top: 20rpx;
	padding-bottom:0 ;
	margin-left: 30rpx;
}

.header-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 20rpx;
}

.order-status {
	width: 150rpx;
	height: 60rpx;
	font-size: 28rpx;
	font-weight: 500;
	color: #fff;
	position: absolute;
	text-align: center;
	line-height: 60rpx;
	top: -10rpx;
	right: -10rpx;
	border-radius: 0rpx 20rpx 0rpx 20rpx;
	background: #FF4D4F;
}

.detail-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20rpx;
}

.label {
	font-size: 24rpx;
	color: #999999;
}

.value {
	font-size: 26rpx;
	color: #333;
}

.project-grid {
	width: 420rpx;
	display: flex;
	justify-content: flex-end;
	flex-wrap: wrap;
	gap: 10rpx;
}

.project-btn {
	border: 1rpx solid #ddd;
	border-radius: 8rpx;
	font-size: 28rpx;
	color: #333;
	background-color: white;
	padding: 10rpx 20rpx;
}

.status {
	position: absolute;
	top: 100rpx;
	right: 20rpx;
	background-color: #f0f0f0;
	padding: 10rpx 20rpx;
	border-radius: 12rpx;
	font-size: 28rpx;
	color: #333;
}
</style>