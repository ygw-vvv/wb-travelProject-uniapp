<template>
	<view class="appointment-page">
		<!-- 使用自定义loading组件 -->
		<loading :show="isLoading" text="正在加载中"></loading>

		<!-- 订单详情内容 -->
		<view class="appointment-content">
			<view class="order-header">
				<view class="header-title">订单详情</view>
				<view class="order-status" :class="getStatusClass(orderDetail.status)">
					{{ getStatusText(orderDetail.status) }}</view>
			</view>
			<view class="order-details">
				<view class="detail-item">
					<text class="label">目的地</text>
					<text class="value">{{ orderDetail.destination || '暂无' }}</text>
				</view>
				<view class="detail-item">
					<text class="label">预约时长</text>
					<text class="value">{{ orderDetail.serviceTime }}小时</text>
				</view>
				<view class="detail-item">
					<text class="label">预约日期</text>
					<text class="value">{{ formatOrderTime(orderDetail.scheduledDate) || '暂无' }}</text>
				</view>
				<view class="detail-item" v-if="orderDetail.fare">
					<text class="label">车费</text>
					<text class="value">¥{{ orderDetail.fare / 100 || '' }}</text>
				</view>
				<!--<view class="detail-item">
					<text class="label">保险</text>
					<text class="value">¥{{ orderDetail.insuranceFee || '' }}</text>
				</view> -->
				<view class="detail-item">
					<text class="label">预约项目</text>
					<view class="project-grid">
						<view class="project-btn">
							{{ orderDetail.serviceName }}
						</view>
					</view>
				</view>

				<view class="order-info order-btn" v-if="orderDetail.status === '2' || orderDetail.status === '1'"
					@click.stop="enterGroupChat(orderDetail)">
					<view class="" style="margin: 0 auto;">
						进入群聊
					</view>
				</view>

			</view>
		</view>


		<!-- 订单人员详情 -->
		<view class="order-person">
			<view class="person-card">
				<!-- 标题 -->
				<view class="person-title">向导信息</view>
				<view class=""
					v-if="orderDetail.guideAvatar || orderDetail.guideName || orderDetail.guideAge || orderDetail.guideHeight || orderDetail.guideWeight">
					<view class="person-info">
						<!-- 头像 -->
						<view class="person-avatar">
							<image :src="orderDetail.guideAvatar" alt="" class="avatar-image"></image>
						</view>

						<!-- 详情 -->
						<view class="person-detail">
							<view class="person-name">{{ orderDetail.guideName }}</view>
							<view class="person-info-item">
								<view class="">{{ orderDetail.guideAge }}岁</view>
								<view class="item-height">{{ orderDetail.guideHeight }}cm</view>
								<view class="">{{ orderDetail.guideWeight }}kg</view>
							</view>
						</view>
					</view>


					<!-- 等级和电话 -->
					<!-- <view class="person-level-phone">
						<view class="item-level">
							<view class="label">等级:</view>
							<view class="value">{{ orderDetail.guideLevel }}</view>
						</view>
						<view class="item-phone">
							<view class="label">电话</view>
							<view class="value">{{ orderDetail.guidePhone }}</view>
						</view>
					</view> -->
				</view>
				<view class="person-info" v-else>暂无向导信息</view>
			</view>
		</view>



		<!-- 客服信息 -->
		<view class="person-card">
			<!-- 标题 -->
			<view class="person-title">客户信息</view>
			<view class="" v-if="orderDetail.customerAvatar || orderDetail.customerName">
				<view class="person-info">
					<!-- 头像 -->
					<view class="person-avatar">
						<image :src="orderDetail.customerAvatar" alt="" class="avatar-image"></image>
					</view>

					<!-- 详情 -->
					<view class="person-detail">
						<view class="person-name">{{ orderDetail.customerName }}</view>
					</view>
				</view>


				<!-- 等级和电话 -->
				<!-- <view class="person-level-phone">
					<view class="item-phone">
						<view class="label">电话</view>
						<view class="value">{{ orderDetail.customerPhone }}</view>
					</view>
				</view> -->
			</view>

			<view class="person-info" v-else>暂无客户信息</view>
		</view>





		<view class="person-card">
			<!-- 标题 -->
			<view class="person-title">客服信息</view>
			<view class="" v-if="orderDetail.csAvatar || orderDetail.csName">
				<view class="person-info">
					<!-- 头像 -->
					<view class="person-avatar">
						<image :src="orderDetail.csAvatar" alt="" class="avatar-image"></image>
					</view>

					<!-- 详情 -->
					<view class="person-detail">
						<view class="person-name">{{ orderDetail.csName }}</view>
					</view>
				</view>


				<!-- 等级和电话 -->
				<view class="person-level-phone">
					<view class="item-phone">
						<view class="label">电话</view>
						<view class="value">{{ orderDetail.csPhone }}</view>
					</view>
				</view>
			</view>

			<view class="person-info" v-else>暂无客服信息</view>
		</view>

		<view class="person-info-wrap">

			<!-- 取消订单按钮 -->
			<view class="order-closebtn" v-if="status == '0'" @click="cancelOrder">
				取消订单
			</view>

			<!-- 立即付款按钮 -->
			<view class="payBtn" v-if="status == '0'" @click="goPay">
				立即付款
			</view>



		</view>
	</view>
</template>

<script>
import { formatDateTime, toTimeText } from '@/common/date.js';

export default {
	data() {
		return {
			orderDetail: {
				destination: '',
				duration: 6,
				selectedDate: '',
				fee: 253,
				insurancePrice: 60,
				projects: [],
				orderPerson: []
			},
			orderNo: '',
			status: "",
			orderId: '',
			pollingCount: 0, // 轮询计数器
			maxPollingCount: 5, // 最大轮询次数
			isLoading: false, // 控制loading显示
			isType: "",

		};
	},
	onLoad(options) {
		console.log('路由参数:', options);
		this.orderId = options.orderNo;
		this.status = options.status;
		if (options.orderId) {
			this.orderId = options.orderId;
		}
		if (options.type) {
			this.startPolling(); // 开始轮询
		}else{
			this.getOrderDetail();
		}

	},
	methods: {
		// 开始轮询
		startPolling() {
			this.pollingCount = 0;
			this.isLoading = true;
			this.getOrderDetailWithPolling();
		},

		// 带轮询的获取订单详情
		getOrderDetailWithPolling() {
			if (this.pollingCount >= this.maxPollingCount) {
				this.isLoading = false;
				return;
			}

			this.pollingCount++;
			this.$http({
				url: '/order/' + this.orderId,
				method: 'GET',
			}).then(res => {
				if (res) {
					this.orderDetail = res
					console.log('订单详情:', this.orderDetail)
					this.orderNo = res.orderNo;

					// 如果接口返回数据且status为1，则停止轮询
					if (res.status == 1) {
						console.log('订单已支付成功')
						this.isLoading = false;
						return;
					}

					// 如果还没达到最大轮询次数，继续轮询
					if (this.pollingCount < this.maxPollingCount) {
						setTimeout(() => {
							this.getOrderDetailWithPolling();
						}, 1000); // 间隔1秒
					} else {
						this.isLoading = false;
					}
				} else {
					uni.showToast({
						title: res.message || '获取订单详情失败',
						icon: 'none'
					});

					// 如果获取失败但还没达到最大轮询次数，继续轮询
					if (this.pollingCount < this.maxPollingCount) {
						setTimeout(() => {
							this.getOrderDetailWithPolling();
						}, 1000); // 间隔1秒
					} else {
						this.isLoading = false;
					}
				}
			});
		},

		enterGroupChat(order) {
			if (!order || !order.orderNo) {
				uni.showToast({
					title: '订单号缺失',
					icon: 'none'
				});
				return;
			}
			const orderNo = order.orderNo;
			const groupName = '订单-' + orderNo;
			let group = null;
			if (this.groupStore && Array.isArray(this.groupStore.groups)) {
				group = this.groupStore.groups.find(g => (g.showGroupName === groupName || g.name === groupName) && !g.quit);
			}
			console.log(this.groupStore.groups, 'this.groupStore.groups');

			const openChatWithGroup = (grp) => {
				const chat = {
					type: 'GROUP',
					targetId: grp.id,
					showName: grp.showGroupName || grp.name,
					headImage: grp.headImageThumb,
					isDnd: grp.isDnd
				};
				this.chatStore.openChat(chat);
				const chatIdx = this.chatStore.findChatIdx(chat);
				uni.navigateTo({
					url: '/pages/chat/chat-box?chatIdx=' + chatIdx
				});
			};
			if (group) {
				openChatWithGroup(group);
			} else if (this.groupStore && typeof this.groupStore.loadGroup === 'function') {
				this.groupStore.loadGroup().then(() => {
					const fresh = this.groupStore.groups.find(g => (g.showGroupName === groupName || g.name === groupName) && !g.quit);
					if (fresh) {
						openChatWithGroup(fresh);
					} else {
						uni.showToast({
							title: '群聊未找到',
							icon: 'none'
						});
					}
				});
			} else {
				uni.showToast({
					title: '群聊未找到',
					icon: 'none'
				});
			}
		},

		// 获取订单详情（原始方法保持不变，但不再在onLoad中调用）
		getOrderDetail() {
			this.isLoading = true;
			this.$http({
				url: '/order/' + this.orderId,
				method: 'GET',
			}).then(res => {
				if (res) {
					this.isLoading = false;
					this.orderDetail = res
					console.log('订单详情:', this.orderDetail)
					this.orderNo = res.orderNo;
				} else {
					this.isLoading = false;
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
		},
		goPay() {
			console.log('去支付', this.orderNo);
			uni.navigateTo({
				url: '/pages/guide/pages/appointment?orderNo=' + this.orderNo
			});
		},
		// 取消订单
		cancelOrder() {
			uni.showModal({
				title: '确认取消订单吗？',
				success: (res) => {
					if (res.confirm) {
						this.$http({
							url: '/order/cancel',
							method: 'POST',
							data: {
								orderOn: this.orderId
							}
						}).then(res => {
							if (res) {
								uni.showToast({
									title: '取消订单成功',
									icon: 'success'
								});
								this.navigateBack();
							} else {
								uni.showToast({
									title: res.message || '取消订单失败',
									icon: 'none'
								});
							}
						});
					}
				}
			});
		},

		// 格式化订单时间
		formatOrderTime(time) {
			if (!time) return '暂无';
			return formatDateTime(time);
		},
		getStatusClass(status) {
			switch (status) {
				case "0":
					return 'status-unpaid';
				case "1":
					return 'status-completed';
				case "2":
					return 'status-processing';
				case "3":
					return 'status-completed';
				case "4":
					return 'status-cancelled';
				default:
					return '';
			}
		},

		getStatusText(status) {
			switch (status) {
				case "0":
					return '未付款';
				case "1":
					return '已付款';
				case "2":
					return '进行中';
				case "3":
					return '已完成';
				case "4":
					return '已取消';
				default:
					return '';
			}
		},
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

.order-header {
	font-size: 32rpx;
	font-weight: 500;
	color: #333333;
	margin-bottom: 20rpx;
	position: relative;
	border-bottom: 1rpx solid #EEEEEE;
	padding-top: 20rpx;
	padding-bottom: 0;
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
	margin-bottom: 10rpx;
	padding: 20rpx 0;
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

.order-person {
	margin-top: 20rpx;
}

.person-card {
	display: flex;
	flex-direction: column;
	padding: 30rpx;
	background-color: #fff;
	border-radius: 20rpx;
	margin-bottom: 20rpx;
}

.person-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
}

.person-info {
	display: flex;
	flex-direction: row;
	border-top: 1rpx solid #ddd;
	padding-top: 20rpx;
	margin-top: 20rpx;
	align-items: center;
}

.person-avatar {
	width: 70rpx;
	height: 70rpx;
	border-radius: 50%;
	overflow: hidden;
}

.avatar-image {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.person-detail {
	margin-left: 20rpx;
}

.person-name {
	font-size: 28rpx;
	font-weight: bold;
	color: #333333;
	margin-bottom: 10rpx;
}

.person-info-item {
	display: flex;
	flex-direction: row;
	gap: 20rpx;
}

.item-height {
	border-left: 1rpx solid #333333;
	border-right: 1rpx solid #333333;
	padding: 0 20rpx;
}

.person-level-phone {
	margin-top: 20rpx;
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.item-level {
	display: flex;
	flex-direction: row;
	gap: 20rpx;
	justify-content: space-between;
}

.item-phone {
	display: flex;
	flex-direction: row;
	gap: 20rpx;
	justify-content: space-between;
}

.person-info-wrap {
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
}

.payBtn {
	width: 288rpx;
	height: 80rpx;
	background-color: #333333;
	color: #fff;
	font-size: 32rpx;
	font-weight: bold;
	border-radius: 40rpx;
	margin: 0 auto;
	text-align: center;
	line-height: 80rpx;
}

.order-closebtn {
	width: 288rpx;
	height: 80rpx;
	border: 1rpx solid #FF4D4F;
	color: #FF4D4F;
	font-size: 32rpx;
	font-weight: bold;
	border-radius: 40rpx;
	margin: 0 auto;
	text-align: center;
	line-height: 80rpx;
}

.status-unpaid {
	background-color: #EB545E;
	color: #fff;
}

.status-processing {
	background-color: #14AD79;
	color: #fff;
}

.status-completed {
	background-color: #EEEEEE;
	color: #333333;
}

.status-cancelled {
	background-color: #EEEEEE;
	color: #333333;
}

.order-info {
	display: flex;
	margin-bottom: 10rpx;
	padding: 0 13rpx;
	gap: 20rpx;

}

.order-btn {
	background-color: #14AD79;
	color: #fff;
	font-size: 24rpx;
	font-weight: bold;
	border-radius: 0 0 20rpx 20rpx;
	line-height: 70rpx;
	/* width: 691rpx; */
	height: 70rpx;
	text-align: center;
	margin-top: 20rpx;
}
</style>