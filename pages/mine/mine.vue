<template>
	<view class="mine">
		<view class="mine-content">
			<view class="content" @click="onModifyInfo()">
				<view class="head-image-wrapper">
					<view class="head-image">
						<head-image :name="userInfo.nickName" :url="userInfo.headImageThumb" :size="120"></head-image>
						<view class="status-guide-online"
							v-if="userInfo.online && (userInfo.isWizard || userInfo.isCustomer)">
						</view>
						<view class="status-guideo-offline"
							v-else-if="!userInfo.online && (userInfo.isWizard || userInfo.isCustomer)"></view>
					</view>
					<!-- 等级 -->
					<view class="guide-level" v-if="userInfo.isWizard">
						<view class="identity-guide">
							<image class="" src="/static/icon/vip.png" />
							<text>{{ (userInfo.guideLevel || 0) + '级' }}</text>
						</view>
					</view>
				</view>

				<view class="info-item">
					<view class="info-primary">
						<text class="nick-name">
							{{ userInfo.nickName }}
						</text>
					</view>

					<!-- 标签放在名字下面 -->
					<view class="info-tags" v-if="userInfo.isWizard">
						<view class="tag-item" v-for="(item, index) in userInfo.guideTypeName.split(',')" :key="index">
							{{ item }}
						</view>
					</view>

					<view class="" v-if="userInfo.isCustomer">
						客服
					</view>
				</view>

				<!-- 在线&&离线状态 -->
				<view class="" @click.stop="onStatusClick()" v-if="userInfo.isWizard || userInfo.isCustomer">
					<view class="status-online" v-if="userInfo.online && (userInfo.isWizard || userInfo.isCustomer)">在线
					</view>
					<view class="status-offline"
						v-else-if="!userInfo.online && (userInfo.isWizard || userInfo.isCustomer)">离线</view>
				</view>
			</view>


			<view class="wallet-content2" v-if="userInfo.isWizard">
				<view class="wallet-item buttom" @click="onWallet(1)">
					<view>钱包余额</view>
					<view style="margin-top: 15rpx;">
						<text style="font-weight: bold;font-size: 32rpx;" v-if="!balanceHidden">{{
							userInfo.balance / 100
						}}</text>
						<text style="font-weight: bold;font-size: 32rpx;" v-else>****</text>
						元
					</view>
				</view>

				<view class="wallet-item buttom" @click="onWallet(2)">
					<view>赏金余额</view>
					<view style="margin-top: 15rpx;">
						<text style="font-weight: bold;font-size: 32rpx;" v-if="!balanceHidden">{{
							userInfo.rewardBalance / 100
						}}</text>
						<text style="font-weight: bold;font-size: 32rpx;" v-else>****</text>
						元
					</view>
				</view>


				<view class="wallet-item" @click="onWallet(3)">
					<view>车费</view>
					<view style="margin-top: 15rpx;">
						<text style="font-weight: bold;font-size: 32rpx;" v-if="!balanceHidden">
							{{ userInfo.free / 100 }}
						</text>
						<text style="font-weight: bold;font-size: 32rpx;" v-else>****</text>
						元
					</view>
				</view>


				<!-- 隐藏与显示 -->
				<view class="eye-box" @click="toggleBalanceVisibility">
					<image class="eye-icon" :class="{ hidden: balanceHidden }" src="/static/icon/eye.png" />
					<image class="eye-icon" :class="{ hidden: !balanceHidden }" src="/static/icon/eye_close.png" />
				</view>

			</view>
			<view class="wallet-content" v-else>
				<view class="wallet-item" @click="onWallet()">
					<view>账户余额</view>
					<view style="margin-top: 15rpx;">
						<text style="font-weight: bold;font-size: 32rpx;" v-if="!balanceHidden">{{
							userInfo.balance / 100
						}}</text>
						<text style="font-weight: bold;font-size: 32rpx;" v-else>****</text>
						元
					</view>
				</view>
				<view class="wallet-btn">提现</view>

				<!-- 隐藏与显示 -->
				<view class="eye-box userEye-box" @click="toggleBalanceVisibility">
					<image class="eye-icon" :class="{ hidden: balanceHidden }" src="/static/icon/eye.png" />
					<image class="eye-icon" :class="{ hidden: !balanceHidden }" src="/static/icon/eye_close.png" />
				</view>
			</view>


			<view class="gridcontent-box">
				<view class="gridcontent-title">
					<view class="title-info">我的订单</view>
					<view class="title-item" @click="onOrder(0)">
						<text class="title-text">全部</text>
						<image class="title-icon" src="/static/icon/right.png" />
					</view>
				</view>
				<view class="gridcontent">
					<view class="griditem" @click="onOrder(1)">
						<image class="img" src="/static/image/mine/14.png" />
						<view class="name">未付款</view>
					</view>
					<view class="griditem" @click="onOrder(2)">
						<image class="img" src="/static/image/mine/6.png" />
						<view class="name">进行中</view>
					</view>
					<view class="griditem" @click="onOrder(3)">
						<image class="img" src="/static/image/mine/7.png" />
						<view class="name">已完成</view>
					</view>
					<view class="griditem" @click="onOrder(4)">
						<image class="img" src="/static/image/mine/8.png" />
						<view class="name">已取消</view>
					</view>
					<view class="griditem" @click="onevaluate()">
						<image class="img" src="/static/image/mine/15.png" />
						<view class="name">待评价</view>
					</view>
				</view>
			</view>
		</view>
		<view class="linkcontent">
			<view class="linkitem" @click="onContact()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/1.png" />
					<view class="name">联系客服</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>

			<view class="linkitem" @click="onGuide()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/icon/guide.png" />
					<view class="name">向导入驻</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>

			<view class="linkitem" @click="onCoupon()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/icon/coupon.png" />
					<view class="name">优惠券</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem" @click="onResetPwd()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/10.png" />
					<view class="name">重置密码</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<!-- <view class="linkitem" @click="onBalance()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/2.png" />
					<view class="name">余额充值</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view> -->

			<!-- <view class="linkitem" @click="onPayPassword()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/16.png" />
					<view class="name">支付密码</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view> -->

			<view class="linkitem" @click="onRealName()" v-if="userInfo.isWizard">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/3.png" />
					<view class="name">实名认证</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>

			<view class="linkitem" @click="onPersonalInfo()" v-if="userInfo.isWizard">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/12.png" />
					<view class="name">个人资料</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem" @click="onAlbum()" v-if="userInfo.isWizard">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/13.png" />
					<view class="name">我的相册</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
			<view class="linkitem" @click="onmyorder()" v-if="userInfo.isWizard">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/13.png" />
					<view class="name">收益订单</view>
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
			<view class="linkitem" @click="onPrivacy()">
				<view style="display: flex;align-items: center;">
					<image class="img" src="/static/image/mine/4.png" />
					<view class="name">隐私政策及服务协议</view>
				</view>
				<uni-icons class="arrow" type="right" size="16"></uni-icons>
			</view>
		</view>

		<!-- 实名认证提示框 -->
		<uni-popup type="center" ref="realNamePopup" background-color="#fff">
			<view class="popup-content">
				<view class="popup-title">温馨提示</view>
				<view class="popup-main">
					<view class="uni-popup-text">{{ popupText }}</view>
					<view class="uni-popup-button" :class="{ 'disabled': popupBtnDisabled }" @click="onRealNameConfirm">
						{{ btnText }}
					</view>
				</view>
			</view>
		</uni-popup>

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

export default {
	data() {
		return {
			showRealNamePopup: false,
			userInfo: {},
			isRrdealName: true,
			btnText: '去认证',
			popupText: '您还没有进行实名认证，暂不能入驻向导',
			popupBtnDisabled: false,
			balanceHidden: false // 默认显示余额
		}
	},
	onLoad() {
		console.log('onLoad')
		this.getUserInfo()
		this.closeAllPopups()
	},

	onShow() {
		console.log('onShow')
		this.getUserInfo()
		if (this.userInfo.authentication?.status == 1) {
			this.isRrdealName = false;
		} else if (this.userInfo.authentication?.status == 2) {
			this.btnText = '审核被拒，请重试';
		} else if (this.userInfo.authentication?.status == 0) {
			this.btnText = '审核中，请耐心等待';
		}
	},

	mounted() {
		// this.isOnline = this.userInfo.online ? 1 : 0;
	},

	methods: {
		// 切换余额显示/隐藏状态
		toggleBalanceVisibility() {
			this.balanceHidden = !this.balanceHidden;
		},

		closeAllPopups() {
			// 关闭实名认证弹框
			if (this.$refs.realNamePopup) {
				this.$refs.realNamePopup.close();
			}
		},

		// 获取用户信息
		getUserInfo() {
			this.userStore.loadUser().then(res => {
				console.log(res, 'resres')
				this.userInfo = res;
			});
			// this.$http({
			// 	url: "/user/self",
			// 	method: "GET",
			// }).then(res => {
			// 	console.log('获取用户信息', res)
			//
			// })
		},

		onWallet() {
			uni.navigateTo({
				url: "/individual/pages/wallet/index"
			})
		},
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
						uni.clearStorageSync()
					}
				}
			});
		},

		onGuide() {
			console.log('onGuide')
			// 用户未实名认证
			if (!this.userInfo.authentication) {
				this.popupText = '您还没有进行实名认证，暂不能入驻向导';
				this.btnText = '去认证';
				this.popupBtnDisabled = false;
				this.$refs.realNamePopup.open();
				return;
			}

			// 实名认证状态为0（认证中）
			if (this.userInfo.authentication?.status == 0) {
				this.popupText = '您的实名认证正在审核中，请耐心等待';
				this.btnText = '认证中，请等待';
				this.popupBtnDisabled = true;
				this.$refs.realNamePopup.open();
				return;
			}

			// 实名认证状态为2（审核被拒）
			if (this.userInfo.authentication?.status == 2) {
				this.popupText = '您的实名认证审核被拒，请重新提交认证';
				this.btnText = '审核被拒，请重试';
				this.popupBtnDisabled = false;
				this.$refs.realNamePopup.open();
				return;
			}

			// 实名认证状态为1（已认证）- 直接跳转
			if (this.userInfo.authentication?.status == 1) {
				uni.navigateTo({
					url: "/pages/mine/guide?status=" + this.userInfo?.authentication?.status
				})
				return;
			}
		},
		// 确认实名认证
		onRealNameConfirm() {
			if (this.popupBtnDisabled) return;
			if (!this.userInfo?.isReal) {
				uni.navigateTo({
					url: "/individual/pages/realname/index"
				})
				this.$refs.realNamePopup.close();
			}
		},

		// 
		onRealName() {

			if (this.userInfo.authentication?.status == 0) {
				uni.showToast({
					title: '您的实名认证正在审核中，请耐心等待',
					icon: 'none',
					duration: 2000
				})
				return;
			}

			uni.navigateTo({
				url: "/individual/pages/realname/index?status=" + this.userInfo.authentication?.status
			})


		},

		//修改在线状态
		onStatusClick() {
			// 直接使用 userInfo.online 进行状态切换
			const newStatus = this.userInfo.online ? 0 : 1;
			console.log('修改在线状态', this.userInfo);

			if (this.userInfo.isWizard) {
				this.$http({
					url: "/guide/updateIsOpen/" + this.userInfo.guideId + '/' + newStatus,
					method: "PUT",
				}).then(res => {
					console.log(res);
					// 更新本地状态
					this.userInfo.online = !this.userInfo.online;
					if (newStatus == 0) {
						uni.showToast({
							title: '您已离线！',
							icon: 'none',
							duration: 2000
						});
					} else {
						uni.showToast({
							title: '开始接单！',
							icon: 'none',
							duration: 2000
						});
					}

				});
			} else if (this.userInfo.isCustomer) {
				this.$http({
					url: "/customer/updateIsOpen/" + this.userInfo.customerId + '/' + newStatus,
					method: "POST",
				}).then(res => {
					console.log(res);
					// 更新本地状态
					this.userInfo.online = !this.userInfo.online;
					uni.showToast({
						title: '修改成功',
						icon: 'success',
						duration: 2000
					});
				});
			}
		},

		onOrder(status) {
			uni.navigateTo({
				url: "/order/pages/list/index?status=" + status
			})
		},
		onevaluate() {
			uni.navigateTo({
				url: "/order/pages/evaluate/index"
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
		},
		onPrivacy() {
			uni.navigateTo({
				url: "/pages/mine/userprivacy"
			})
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
		onmyorder() {
			uni.navigateTo({
				url: "/order/pages/list/myorder"
			})
		},
		onPayPassword() {
			uni.navigateTo({
				url: "/individual/pages/paypwd/index"
			})
		},
	},

}
</script>

<style scoped lang="scss">
page {
	background: #F9F9F9;
}

.mine {
	.linkcontent {
		margin-top: 20rpx;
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

	.gridcontent-box {
		display: flex;
		flex-direction: column;
		background: #fff;
		border-radius: 20rpx;
	}

	.gridcontent-title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20rpx 50rpx 0;
	}

	.title-info {
		font-size: 26rpx;
		color: #333333;
		font-weight: bold;
	}

	.title-text {
		font-size: 26rpx;
		color: #999999;
		font-weight: bold;
		margin-right: 15rpx;
	}

	.title-icon {
		width: 10rpx;
		height: 18rpx;
	}

	.gridcontent {
		padding: 40rpx 20rpx;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		grid-gap: 20rpx;
		border-radius: 20rpx;


		.griditem {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}

		.img {
			width: 45rpx;
			height: 55rpx;
			margin: auto;
		}

		.name {
			margin-top: 15rpx;
			font-size: 26rpx;
			color: #333333;
			font-weight: 500;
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
		position: relative;

		.eye-box {
			position: absolute;
			top: 20rpx;
			right: 20rpx;
			width: 40rpx;
			height: 40rpx;

			.eye-icon {
				position: absolute;
				width: 30rpx;
				height: 20rpx;
				transition: opacity 0.3s ease;
			}

			.eye-icon.hidden {
				opacity: 0;
				pointer-events: none;
			}
		}

		.userEye-box {
			position: absolute;
			top: 34rpx;
			width: 40rpx;
			height: 40rpx;
			left: 103px;
		}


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

		.head-image-wrapper {
			display: flex;
			flex-direction: column;
			align-items: center;

			.guide-level {
				margin-top: 10rpx;
			}
		}

		.info-item {
			display: flex;
			align-items: flex-start;
			flex-direction: column;
			padding-left: 40rpx;
			flex: 1;

			.info-text {
				line-height: 1.5;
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

			.info-tags {
				display: flex;
				flex-wrap: wrap;
				gap: 10rpx;

				.tag-item {
					font-size: 22rpx;
					padding: 4rpx 12rpx;
					background: #f0f0f0;
					border: 1px solid #ccc;
					border-radius: 20rpx;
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


.info-identity {

	display: flex;
	align-items: center;
	justify-content: center;
	color: #333333;
	padding: 5rpx 10rpx;
}


.identity-guide {
	padding: 5rpx 18rpx;
	font-size: 22rpx;
	background: #e5e5e5;
	border-radius: 30rpx;
	display: flex;
	flex-direction: row;
	align-items: center;

}

.identity-guide image {
	width: 24rpx;
	height: 24rpx;
	margin-right: 10rpx;
}


.wallet-content2 {
	margin-top: 40rpx;
	background: linear-gradient(180deg, #ECEDEA, #f9f8f8);
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 30rpx;
	position: relative;

	.eye-box {
		position: absolute;
		top: 20rpx;
		right: 20rpx;
		width: 40rpx;
		height: 40rpx;

		.eye-icon {
			position: absolute;
			width: 30rpx;
			height: 20rpx;
			transition: opacity 0.3s ease;
		}

		.eye-icon.hidden {
			opacity: 0;
			pointer-events: none;
		}
	}



	.wallet-item {
		font-size: 24rpx;
		color: #333333;
		flex: 1;
		text-align: center;
	}

	.buttom {
		border-right: 2px solid #e9e9e9;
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

.popup-content {
	width: 472rpx;
	height: 347rpx;
	border-radius: 30rpx;
	padding: 20rpx 50rpx;
	display: flex;
	flex-direction: column;
}

.popup-title {
	font-size: 30rpx;
	color: #333333;
	font-weight: bold;
	text-align: center;
	margin-top: 30rpx;
}

.popup-main {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	margin-top: 30rpx;
	font-size: 28rpx;
}

.uni-popup-button {
	width: 100%;
	height: 70rpx;
	background: #333333;
	border-radius: 35rpx;
	text-align: center;
	line-height: 70rpx;
	font-size: 30rpx;
	color: #fff;
	margin-top: 60rpx;
}

.status-online {
	width: 140rpx;
	height: 50rpx;
	border-radius: 35rpx;
	border: 1rpx solid #14AD79;
	text-align: center;
	line-height: 50rpx;
	font-size: 30rpx;
	color: #14AD79;
	font-size: 24rpx;
}

.status-offline {
	width: 140rpx;
	height: 50rpx;
	border-radius: 35rpx;
	border: 1px solid #999999;
	text-align: center;
	line-height: 50rpx;
	font-size: 30rpx;
	color: #999999;
	font-size: 24rpx;
}

.head-image {
	position: relative;
}

.status-guide-online {
	position: absolute;
	bottom: 0;
	right: 0;
	width: 30rpx;
	height: 30rpx;
	background: #14AD79;
	border-radius: 50%;
}


.status-guideo-offline {
	position: absolute;
	bottom: 0;
	right: 0;
	width: 30rpx;
	height: 30rpx;
	background: #999;
	border-radius: 50%;
}

.disabled {
	opacity: 0.6;
	pointer-events: none;
}
</style>