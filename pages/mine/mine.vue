<template>
	<view class="mine">
		<view class="mine-content">
			<view class="content" @click="onModifyInfo()">
				<head-image :name="userInfo.nickName" :url="userInfo.headImage" :size="120"></head-image>
				<view class="info-item">
					<view class="info-primary">
						<text class="nick-name">
							{{ userInfo.nickName }}
						</text>
					</view>
					<view class="info-text">
						<text class="label-text">用户名:</text>
						<text class="content-text"> {{ userInfo.userName }} </text>
					</view>
				</view>
			</view>
			<view class="wallet-content">
				<view class="wallet-item">
					<view>账户余额</view>
					<view style="margin-top: 15rpx;"><text style="font-weight: bold;font-size: 32rpx;">{{
						userInfo.balance }}</text>元</view>
				</view>
				<view class="wallet-btn">提现</view>
			</view>
			<view class="gridcontent">
				<view class="griditem" @click="onOrder()">
					<image class="img" src="/static/image/mine/5.png" />
					<view class="name">我的订单</view>
				</view>
				<view class="griditem" @click="onHistory()">
					<image class="img" src="/static/image/mine/6.png" />
					<view class="name">历史订单</view>
				</view>
				<view class="griditem" @click="onComplete()">
					<image class="img" src="/static/image/mine/7.png" />
					<view class="name">完成订单</view>
				</view>
				<view class="griditem" @click="onUnpaid()">
					<image class="img" src="/static/image/mine/8.png" />
					<view class="name">未付款订单</view>
				</view>
			</view>
		</view>
		<view class="linkcontent">
			<view class="linkitem">
				<view style="display: flex;align-items: center;" @click="onContact()">
					<image class="img" src="/static/image/mine/1.png" />
					<view class="name">联系客服</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem">
				<view style="display: flex;align-items: center;" @click="onResetPwd()">
					<image class="img" src="/static/image/mine/10.png" />
					<view class="name">重置密码</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem">
				<view style="display: flex;align-items: center;" @click="onBalance()">
					<image class="img" src="/static/image/mine/2.png" />
					<view class="name">余额充值</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem" @click="onRealName()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/3.png" />
					<view class="name">实名认证</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>

			<view class="linkitem" @click="onPersonalInfo()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/12.png" />
					<view class="name">个人资料</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem" @click="onAlbum()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/13.png" />
					<view class="name">我的相册</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>

			<view class="linkitem" @click="onBindBank()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/9.png" />
					<view class="name">提现银行卡绑定</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem">
				<view style="display: flex;align-items: center;" @click="onPrivacy()">
					<image class="img" src="/static/image/mine/4.png" />
					<view class="name">隐私政策及服务协议</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
		</view>
		<!-- <bar-group :border="false">
			<arrow-bar title="修改密码" icon="icon-modify-pwd" @tap="onModifyPassword()"></arrow-bar>
			<arrow-bar title="入驻" icon="icon-settle" @tap="onSettle()"></arrow-bar>
			<arrow-bar title="优惠券" icon="icon-coupon" @tap="onCoupon()"></arrow-bar>
		</bar-group> -->
		<bar-group>
			<btn-bar title="退出登录" type="danger" @tap="onQuit()"></btn-bar>
		</bar-group>
	</view>
</template>

<script>
import icon from 'uview-plus/components/u-icon/icon';

export default {
	data() {
		return {}
	},
	methods: {
		onModifyInfo() {
			uni.navigateTo({
				url: "/pages/mine/mine-edit"
			})
		},
		onModifyPassword() {
			uni.navigateTo({
				url: "/pages/mine/mine-password"
			})
		},
		onSettle() {
			uni.navigateTo({
				url: "/pages/mine/settle"
			})
		},
		onCoupon() {
			uni.navigateTo({
				url: "/pages/mine/coupon"
			})
		},
		onQuit() {
			uni.showModal({
				title: '确认退出?',
				success: (res) => {
					if (res.confirm) {
						getApp().$vm.exit()
					}
				}
			});
		},
		onOrder() {
			uni.navigateTo({
				url: "/order/pages/list/index"
			})
		},
		onHistory() {
			uni.navigateTo({
				url: "/order/pages/history/index"
			})
		},
		onComplete() {
			uni.navigateTo({
				url: "/order/pages/complete/index"
			})
		},
		onUnpaid() {
			uni.navigateTo({
				url: "/order/pages/unpaid/index"
			})
		},
		onRealName() {
			uni.navigateTo({
				url: "/individual/pages/realname/index"
			})
		},
		onPersonalInfo() {
			uni.navigateTo({
				url: "/individual/pages/personal/index"
			})
		},
		onBindBank() {
			uni.navigateTo({
				url: "/individual/pages/bindbank/index"
			})
		},
		onContact() {
			uni.showModal({ 
				title: '提示',
				content: '暂未开放',
				showCancel: false,
			});
			// uni.navigateTo({
			// 	url: "/pages/contact/index"
			// })
		},
		onPrivacy() {
			uni.showModal({ 
				title: '提示',
				content: '暂未开放',
				showCancel: false,
			});
			// uni.navigateTo({
			// 	url: "/pages/privacy/index"
			// })
		},
		onBalance() {
			uni.navigateTo({
				url: "/individual/pages/balance/index"
			})
		},
		onResetPwd() {
			uni.navigateTo({
				url: "/individual/pages/resetpwd/index"
			})
		},
		onAlbum() {
			uni.navigateTo({
				url: "/individual/pages/album/index"
			})
		},
	},
	computed: {
		userInfo() {
			return this.userStore.userInfo;
		}
	}
}
</script>

<style scoped lang="scss">
page {
	background: #F9F9F9;
}

.mine {
	.linkcontent {
		margin-top: 40rpx;
		background: #fff;
		border-radius: 20rpx;
		padding: 10rpx 40rpx;

		.linkitem {
			padding: 20rpx 0;
			display: flex;
			align-items: center;
			justify-content: space-between;

			.img {
				width: 39rpx;
				height: 39rpx;
				margin: auto;
			}

			.name {
				font-size: 28rpx;
				color: #333333;
				font-weight: 400;
				margin-left: 30rpx;
			}
		}
	}

	padding: 0 20rpx;

	.gridcontent {
		padding: 40rpx 30rpx;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-gap: 20rpx;
		border-radius: 20rpx;
		background: #fff;

		.griditem {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}

		.img {
			width: 58rpx;
			height: 68rpx;
			margin: auto;
		}

		.name {
			margin-top: 15rpx;
			font-size: 26rpx;
			color: #333333;
			font-weight: 400;
			text-align: center;
		}
	}

	.wallet-content {
		margin-top: 40rpx;
		background: linear-gradient(180deg, #ECEDEA, #f9f8f8);
		border-radius: 20rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 30rpx;

		.wallet-item {
			font-size: 24rpx;
			color: #333333;
			flex: 1;
		}

		.wallet-btn {
			// width: 143rpx;
			padding: 15rpx 30rpx;
			background: #333333;
			border-radius: 35rpx;
			font-size: 30rpx;
			color: #fff;
		}
	}

	.content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10rpx;
		padding-right: 30rpx;
		overflow: hidden;

		.info-item {
			display: flex;
			align-items: flex-start;
			flex-direction: column;
			padding-left: 40rpx;
			flex: 1;

			.info-text {
				line-height: 1.5;
				//margin-bottom: 10rpx;
			}

			.label-text {
				font-size: $im-font-size-small;
				color: $im-text-color-light;

			}

			.content-text {
				font-size: $im-font-size-small;
				color: $im-text-color-light;
				margin-left: 10rpx;
				word-break: break-all;
				overflow: hidden;
			}

			.info-primary {
				display: flex;
				align-items: center;
				margin-bottom: 10rpx;

				.nick-name {
					font-size: 38rpx;
					font-weight: bold;
				}

				.icon-man {
					color: $im-text-color;
					font-size: $im-font-size-large;
					padding-left: 10rpx;
				}

				.icon-girl {
					color: darkred;
				}
			}
		}

		.info-arrow {
			width: 50rpx;
			font-size: 30rpx;
			position: relative;
			left: 30rpx;
		}
	}

}
</style>
