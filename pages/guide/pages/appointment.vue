<template>
	<view class="appointment-page">
		<!-- 页面标题 -->
		<!-- <view class="fixed-title">
      返回按钮
      <view class="back-btn" @click="navigateBack">
        <image src="/static/icon/back.png" mode="aspectFill" class="back-icon"></image>
      </view>

      <view class="title">
        预约下单
      </view>
    </view> -->

		<!-- 用户信息 -->
		<view class="user-info">
			<image :src="userInfo.img || orderDetail.guideAvatar" class="avatar"></image>
			<view class="user-details">
				<text class="name">{{ userInfo.wizardName || orderDetail.guideName }}</text>
				<view class="tags">
					<text class="tag">{{ (userInfo.level || orderDetail.guideLevel || 0) }}级向导</text>
					<text class="tag">{{ (userInfo.age || orderDetail.guideAge) }}岁</text>
					<text class="tag">{{ (userInfo.height || orderDetail.guideHeight) }}cm</text>
					<text class="tag">{{ (userInfo.weight || orderDetail.guideWeight) }}kg</text>
				</view>
			</view>
		</view>

		<!-- 目的地 -->
		<view class="form-item" @click="showMapSelector">
			<text class="label">目的地</text>
			<text class="input location-input">{{ destination || orderDetail.destination || '请输入选择目的地' }}</text>
		</view>

		<!-- 联系电话 -->
		<view class="form-item">
			<text class="label">联系电话</text>
			<text class="value">{{ phone || orderDetail.phone }}</text>
		</view>

		<!-- 预约时长 -->
		<view class="form-item">
			<text class="label">预约时长</text>
			<view class="duration-control">
				<view class="btn-minus" @click="decreaseDuration" :class="{ disabled: duration <= minDuration }">
					<image src="/static/icon/reduce.png" mode="aspectFill" class="reduce-icon"></image>
				</view>
				<text class="duration-text">{{ duration || orderDetail.serviceTime }}小时</text>
				<view class="btn-plus" @click="increaseDuration">
					<image src="/static/icon/plus.png" mode="aspectFill" class="plus-icon"></image>
				</view>
			</view>
		</view>

		<!-- 预约日期 -->
		<view class="form-item">
			<text class="label">预约日期</text>
			<uni-datetime-picker v-model="selectedDate" type="datetime" returnType="date" :start="minDate"
				:end="maxDate" placeholder="请选择预约日期和时间" @change="onDateChange" :border="false" />
		</view>

		<view class="form-item">
			<text class="label">已预约时段</text>
			<view class="project-grid" style="justify-content: flex-end;">
				<view v-if="occupiedHourRanges.length === 0" class="tag">当天暂无占用</view>
				<view v-else>
					<view v-for="(t, idx) in occupiedHourRanges" :key="idx" class="project-btn" style="margin: 0 8rpx;">
						{{ t }}
					</view>
				</view>
			</view>
		</view>

		<!-- 项目选择 -->
		<view class="form-item project-selector">
			<text class="label">项目选择</text>
			<view class="project-grid">
				<view v-for="(item, index) in projects" :key="index">
					<view class="project-btn" :class="{ active: selectedProject === index }"
						@click="selectProject(item, index)">
						{{ item.serviceName }}
					</view>
				</view>
			</view>
		</view>

		<!-- 车费 -->
		<view class="form-item">
			<text class="label">车费</text>
			<!-- <text class="price">¥{{ fee || orderDetail.fare / 100 }}</text> -->
			<text class="price price-info">实报实销</text>
		</view>

		<!-- 保险 -->
		<!-- <view class="form-item">
			<view class="insurance">
				<text class="label">保险</text>
				<text class="desc">多一份保障，家人更安心</text>
			</view>
			<text class="price">¥{{ insurancePrice }}</text>
		</view> -->


		<!-- 优惠券 -->
		<view class="form-item" @click="goTocoupon">
			<text class="label">优惠券</text>
			<text class="price">{{ couponDiscount ? '-' + couponDiscount/100 + '￥' : '无' }}</text>
		</view>

		<!-- 总价与支付按钮 -->
		<view class="total-section">
			<text class="total-price">¥{{ totalPrice || orderDetail.price }}</text>
			<view class="pay-btn" @click="onPay">去支付</view>
		</view>

		<!-- 支付方式选择弹窗 -->
		<uni-popup ref="payMethodPopup" type="bottom">
			<view class="pay-method-popup">
				<view class="popup-header">
					<text class="header-title">选择支付方式</text>
					<view class="close-btn" @click="closePayMethodPopup">
						<image src="/static/icon/close.png" mode="aspectFill" class="close-icon"></image>
					</view>
				</view>

				<view class="balance-info">
					<text>当前账户余额：¥{{ userBalance / 100 }}</text>
				</view>

				<view class="pay-method-list">
					<view class="pay-method-item" :class="{ active: selectedPayMethod == '3' }"
						@click="selectPayMethod('3')">
						<view class="method-info">
							<image src="/static/icon/pay.png" mode="aspectFill" class="method-icon"></image>
							<view class="method-text">
								<text class="method-name">余额支付</text>
								<text class="method-desc">可用余额 ¥{{ userBalance / 100 }}</text>
							</view>
						</view>
						<view class="radio" :class="{ checked: selectedPayMethod == '3' }"></view>
					</view>

					<view class="pay-method-item" :class="{ active: selectedPayMethod == '2' }"
						@click="selectPayMethod('2')">
						<view class="method-info">
							<image src="/static/icon/pay-wechat.png" mode="aspectFill" class="method-icon"></image>
							<view class="method-text">
								<text class="method-name">微信支付</text>
								<text class="method-desc">微信钱包支付</text>
							</view>
						</view>
						<view class="radio" :class="{ checked: selectedPayMethod === '2' }"></view>
					</view>
				</view>

				<view class="popup-footer">
					<button class="confirm-btn" @click="confirmPayMethod">确定</button>
				</view>
			</view>
		</uni-popup>

		<!-- 密码输入弹窗 -->
		<uni-popup ref="passwordPopup" type="center">
			<view class="password-popup">
				<view class="popup-header">
					<text class="header-title">输入支付密码</text>
					<view class="close-btn" @click="closePasswordPopup">
						<image src="/static/icon/close.png" mode="aspectFill" class="close-icon"></image>
					</view>
				</view>

				<view class="amount-info">
					<text class="amount-label">支付金额：</text>
					<text class="amount-value">¥{{ totalPrice || orderDetail.price }}</text>
				</view>

				<view class="password-input-container">
					<input type="password" v-model="payPassword" :focus="isPasswordFocus" placeholder="请输入支付密码"
						class="password-input" @confirm="confirmPayPassword" />
				</view>

				<view class="popup-footer">
					<button class="confirm-btn" @click="confirmPayPassword">确定</button>
				</view>
			</view>
		</uni-popup>


		<!-- 优惠券选择弹窗 -->
		<uni-popup ref="couponPopup" type="bottom">
			<view class="coupon-popup">
				<view class="popup-header">
					<text class="header-title">选择优惠券</text>
					<view class="close-btn" @click="closeCouponPopup">
						<image src="/static/icon/close.png" mode="aspectFill" class="close-icon"></image>
					</view>
				</view>

				<scroll-view class="coupon-list" scroll-y="true" style="max-height: 600rpx;">
					<view class="coupon-item" v-for="(item, index) in availableCoupons" :key="index"
						@click="selectCoupon(item)">
						<!-- 背景 -->
						<view class="bg-box">
							<image class="coupon-bg" src="/static/image/coupon/coupon-coupon.png" />
						</view>

						<!-- 内容 -->
						<view class="coupon-content">
							<view class="coupon-content-left">
								<view class="coupon-content-left-top">
									<view class="coupon-price" v-if="item.discountRate">{{ `${item.discountRate}折` }}
									</view>
									<view class="coupon-price" v-else>{{ `￥${item.discountAmount}` }}</view>
									<view class="coupon-desc">满{{ item.minAmount }}可用</view>
								</view>
							</view>
							<view class="coupon-content-right">
								<view class="coupon-name">{{ item.couponName }}</view>
								<view class="coupon-tag">仅限车费使用</view>
								<view class="coupon-time" v-if="item.validityDays">{{ item.validityDays }}天</view>
								<view class="coupon-time" v-else>有效期至{{
									formatCouponTime(item.validityStart).substring(0, 10) }} - {{
										formatCouponTime(item.validityEnd).substring(0, 10) }}</view>
							</view>
						</view>

						<!-- 选择按钮 -->
						<view class="radio" :class="{ checked: selectedCouponId === item.id }"></view>
					</view>

					<!-- 不使用优惠券选项 -->
					<view class="coupon-item no-coupon" @click="selectCoupon(null)">
						<view class="no-coupon-text">不使用优惠券</view>
						<view class="radio" :class="{ checked: selectedCouponId === null }"></view>
					</view>
				</scroll-view>

				<view class="popup-footer">
					<button class="confirm-btn" @click="confirmCoupon">确定</button>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
import { formatDateTime } from '@/common/date.js';
export default {
	data() {
		return {
			mapSelectorVisible: false,
			userInfo: {},
			destination: '',
			phone: '14725883699',
			selectedDate: '', // 当前选择的日期
			minDate: '', // 最小可选日期（今天）
			maxDate: '2030-12-31', // 最大可选日期
			duration: '', // 当前选择的时长
			minDurations: [], // 存储每个项目的最小预约时长
			projects: [],
			selectedProject: 0,
			fee: 258,
			insurancePrice: 258,
			isInsuranceSelected: true,
			guideId: '',
			minDuration: '',
			destLat: '',
			destLng: '',
			totalPrice: '',
			serviceId: '',
			userBalance: 0, // 用户账户余额
			selectedPayMethod: '', // 选中的支付方式 balance | wechat
			payPassword: '', // 支付密码
			isPasswordFocus: false, // 密码输入框是否聚焦
			orderOn: '', // 订单编号
			orderId: '', // 订单ID
			orderNo: '', // 订单编号(获取回显数据用)
			orderDetail: {}, // 订单详情数据
			availableCoupons: [], // 可用优惠券列表
			selectedCouponId: null, // 选中的优惠券ID
			selectedCoupon: null, // 选中的优惠券对象
			tempSelectedCouponId: null, // 临时选中的优惠券ID（用于取消操作）
			couponDiscount: 0, // 优惠券折扣金额
			couponDiscountRate: 0,//优惠券折扣率
			occupiedHourRanges: [],
			occupiedHours: [],
			selectedDateStr: ''
			}
		},
	onLoad(option) {
		console.log(option, 'dadadadadada');
		if (option.orderNo) {
			this.orderNo = option.orderNo;
			this.orderDetailGet();
		} else {
			this.guideId = option.guideId;
			this.phone = this.userStore.userInfo.phone
			this.orderNo = option.orderNo;
			this.initPageData();
		}

	},
	mounted() {
		const now = new Date();
		this.minDate = now.toISOString().split('T')[0];
		this.selectedDateStr = this.formatDateOnly(now);
		this.fetchOccupiedHours(this.selectedDateStr);
	},

	computed: {
		userInfo() {
			return this.userStore.userInfo
		}
	},

	methods: {
		// 初始化页面数据
		async initPageData() {
			try {
				uni.showLoading({
					title: '加载中...'
				});

				// 获取向导数据和服务项目列表
				await Promise.all([
					this.guidedataGet(),
					this.getServiceList()
				]);

				// 获取当前位置信息（在服务项目获取完成后执行）
				await this.getCurrentLocation();

				uni.hideLoading();
			} catch (error) {
				console.error('初始化数据失败:', error);
				uni.hideLoading();
				uni.showToast({
					title: '数据加载失败',
					icon: 'none'
				});
			}
		},

		// 获取订单详情
		orderDetailGet() {
			this.$http({
				url: '/order/' + this.orderNo,
				method: 'GET',
			}).then(res => {
				console.log('回显数据，订单详情', res);
				this.orderDetail = res || {};

				// 回显数据到表单
				this.destination = this.orderDetail.destination || '';
				this.phone = this.orderDetail.phone || '';
				this.duration = this.orderDetail.serviceTime || '';

				// 设置预约日期
				if (this.orderDetail.scheduledDate) {
					this.selectedDate = new Date(this.orderDetail.scheduledDate);
				}

				// 设置项目选择
				if (this.projects.length > 0 && this.orderDetail.serviceId) {
					const index = this.projects.findIndex(item => item.serviceId === this.orderDetail.serviceId);
					if (index !== -1) {
						this.selectedProject = index;
						// 设置该项目的最小预约时长
						this.minDurations = this.projects.map(project => project.serviceTime);
					}
				}

				// 设置费用信息
				this.fee = this.orderDetail.fare || '';
				this.totalPrice = this.orderDetail.price || '';
				this.serviceId = this.orderDetail.serviceId || '';
			});
		},


		// 获取当前位置信息
		getCurrentLocation() {
			return new Promise((resolve, reject) => {
				wx.getLocation({
					type: 'wgs84',
					success: (res) => {
						console.log(res)
						this.destLat = res.latitude
						this.destLng = res.longitude
						// 调用逆解析地址接口
						this.$http({
							url: "/system/geocoder",
							method: "GET",
							data: {
								lat: this.destLat,
								lng: this.destLng,
							}
						}).then(res => {
							console.log(res, '逆解析地址')
							this.destination = res.result.address

							// 在服务项目已获取的情况下调用 getPrice
							if (this.projects.length > 0 && this.duration) {
								this.getPrice(this.destLat, this.destLng, this.duration).then(() => {
									resolve();
								});
							} else {
								resolve();
							}
						}).catch(reject)
					},
					fail: reject
				})
			});
		},
		// 获取向导服务项目
		getServiceList() {
			return new Promise((resolve, reject) => {
				this.$http({
					url: "/service/selectlist",
					method: "GET",
				}).then(res => {
					console.log(res, '服务项目')
					this.projects = res;
					this.minDurations = this.projects.map(project => project.serviceTime);
					if (!this.orderNo && this.projects.length > 0) {
						this.duration = this.projects[0].serviceTime;
						this.serviceId = this.projects[0].serviceId;
					}
					resolve(res);
				}).catch(reject);
			});
		},
		// 根据目的地经纬度与预约时长，计算车费、保险费、服务费及总计
		getPrice(destLat, destLng, appointmentHours) {
			return new Promise((resolve, reject) => {
				this.$http({
					url: "/order/preorder/price?t=" + new Date().getTime(),
					method: "POST",
					data: {
						guideId: this.guideId, // 向导ID
						destLat: destLat, // 目的地纬度
						destLng: destLng, // 目的地经度
						appointmentHours: appointmentHours,// 预约时长
						serviceId: this.serviceId // 服务项目ID
					}
				}).then(res => {
					this.fee = res.taxiFeeStr
					this.insurancePrice = res.insuranceFeeStr
					this.totalPrice = res.totalFeeStr
					resolve(res);
				}).catch(err => {
					console.log(err)
					reject(err);
				})
			});
		},

		// 减少预约时长
		decreaseDuration() {
			const currentMinDuration = this.minDurations[this.selectedProject];
			if (this.duration > currentMinDuration) {
				this.duration--;
				this.getPrice(this.destLat, this.destLng, this.duration);
			}
		},

		// 增加预约时长
		increaseDuration() {
			this.duration++;
			this.getPrice(this.destLat, this.destLng, this.duration);
		},
			onDateChange(e) {
				if (e.detail && e.detail.date) {
					this.selectedDate = e.detail.date;
				} else if (e.detail && typeof e.detail === 'string') {
					this.selectedDate = e.detail;
				} else if (e instanceof Date) {
					this.selectedDate = e;
				}
				console.log('选择的日期时间:', this.selectedDate);
				const d = this.ensureDate(this.selectedDate);
				if (d) {
					const rounded = new Date(d);
					rounded.setMinutes(0, 0, 0);
					this.selectedDate = rounded;
					this.selectedDateStr = this.formatDateOnly(rounded);
					this.fetchOccupiedHours(this.selectedDateStr);
				}
			},

			formatDateOnly(date) {
				const d = this.ensureDate(date);
				if (!d) return '';
				const y = d.getFullYear();
				const m = (d.getMonth() + 1).toString().padStart(2, '0');
				const day = d.getDate().toString().padStart(2, '0');
				return `${y}-${m}-${day}`;
			},
			ensureDate(val) {
				if (!val) return null;
				if (val instanceof Date) return val;
				try {
					return new Date(val);
				} catch (e) {
					return null;
				}
			},

			fetchOccupiedHours(dateStr) {
				if (!this.guideId || !dateStr) return;
				this.$http({
					url: `/guide/${this.guideId}/occupied`,
					method: 'GET',
					data: { date: dateStr }
				}).then(res => {
					let arr = [];
					if (Array.isArray(res)) arr = res;
					else if (Array.isArray(res?.rows)) arr = res.rows;
					this.occupiedHourRanges = arr || [];
					this.occupiedHours = (arr || []).map(s => parseInt(String(s).substring(0,2))).filter(h => !isNaN(h));
				}).catch(() => {
					this.occupiedHourRanges = [];
					this.occupiedHours = [];
				});
			},

			isConflictWithSelected(startDate, hours) {
				const d = this.ensureDate(startDate);
				if (!d) return false;
				const startHour = d.getHours();
				for (let i = 0; i < (hours || 0); i++) {
					if (this.occupiedHours.includes(startHour + i)) {
						return true;
					}
				}
				return false;
			},

		// 选择项目
		selectProject(item, index) {
			this.selectedProject = index;
			this.duration = this.minDurations[index]; // 使用该项目的最小预约时长
			this.serviceId = item.serviceId;
			console.log(item);
			this.getPrice(this.destLat, this.destLng, this.duration);
		},
		// 打开地图选择器
		showMapSelector() {
			wx.chooseLocation({
				success: (res) => {
					console.log(res);
					this.destination = res.name;
					this.destLat = res.latitude
					this.destLng = res.longitude
					this.getPrice(this.destLat, this.destLng, this.duration);
				},
			})
		},

		navigateBack() {
			uni.navigateBack({
				delta: 1
			})
		},
		guidedataGet() {
			return new Promise((resolve, reject) => {
				this.$http({
					url: "/guide/" + this.guideId,
					method: "GET",
				}).then((res) => {
					this.userInfo = res
					console.log(this.userInfo, "8888888888")
					resolve(res);
				}).catch(reject);
			});
		},

		// 获取用户余额
		getUserBalance() {
			this.userBalance = this.userStore.userInfo.balance || 0;
		},

		// 选择支付方式
		selectPayMethod(method) {
			this.selectedPayMethod = method;
		},

		// 确认支付方式
		confirmPayMethod() {
			console.log(this.selectedPayMethod, '支付方式')
			if (!this.selectedPayMethod) {
				uni.showToast({
					title: '请选择支付方式',
					icon: 'none'
				});
				return;
			}

			// 根据选择的支付方式进行处理
			if (this.selectedPayMethod === '3') {
				console.log(this.orderOn, 'orderOn')
				// 检查用户是否设置了支付密码
				if (this.userInfo.hasPayPassword) {
					uni.showModal({
						title: '提示',
						content: '您尚未设置支付密码，是否前往设置？',
						success: (res) => {
							if (res.confirm) {
								// 用户点击确定，跳转到设置支付密码页面
								uni.navigateTo({
									url: '/individual/pages/paypwd/index'
								});
							}
						}
					});
					return;
				}

				// 检查余额是否充足
				if (this.userBalance < this.totalPrice) {
					uni.showToast({
						title: '余额不足，请选择其他支付方式',
						icon: 'none'
					});
					return;
				}

				this.showPasswordPopup();
			} else if (this.selectedPayMethod === '2') {
				// 微信支付
				this.wechatPay();
			}
		},

		// 关闭支付方式选择弹窗
		closePayMethodPopup() {
			this.$refs.payMethodPopup.close();
			this.selectedPayMethod = '';
		},

		// 显示密码输入弹窗
		showPasswordPopup() {
			this.payPassword = '';
			this.isPasswordFocus = true;
			this.$refs.passwordPopup.open();
		},

		// 关闭密码输入弹窗
		closePasswordPopup() {
			this.$refs.passwordPopup.close();
			this.payPassword = '';
			this.isPasswordFocus = false;
		},

		// 确认支付密码
		confirmPayPassword() {
			if (!this.payPassword) {
				uni.showToast({
					title: '请输入支付密码',
					icon: 'none'
				});
				return;
			}

			// 调用余额支付接口
			this.balancePay();
		},

		// 余额支付
		balancePay() {
			uni.showLoading({
				title: '支付中...'
			});

			this.$http({
				url: "/order/pay",
				method: "POST",
				data: {
					orderOn: this.orderOn,
					password: this.payPassword,
					payType: this.selectedPayMethod,
					orderType: 'SERVICE'
				}
			}).then(res => {
				uni.hideLoading();
				if (res.success) {
					// 支付成功
					this.closePasswordPopup();
					uni.showToast({
						title: '支付成功',
						icon: 'success'
					});
					console.log('支付成功', this.orderId);
					uni.navigateTo({
						url: '/order/pages/list/detailed?orderId=' + (this.orderId || this.orderNo),
						success: function (res) {
							console.log(res, '跳转成功')
						},
						fail: function (res) {
							console.log(res, '跳转失败')
						}
					});
				} else {
					uni.showToast({
						title: res.message || '支付失败',
						icon: 'none'
					});
				}
			}).catch(err => {
				uni.hideLoading();
				uni.showToast({
					title: err,
					icon: 'none'
				});
				console.error('支付失败:', err);
			});
		},

		// 微信支付
		wechatPay() {
			uni.showLoading({
				title: '正在加载...'
			});

			this.$http({
				url: "/order/pay",
				method: "POST",
				data: {
					orderOn: this.orderOn,
					payType: this.selectedPayMethod
				}
			}).then(res => {
				uni.hideLoading();
				console.log(res, '微信支付')
				if (res) {
					const p = res.jsapiParams;
					if (!p) {
						console.log('微信支付失败');
						return;
					}
					// 调用微信支付接口
					uni.requestPayment({
						timeStamp: p.timeStamp,
						nonceStr: p.nonceStr,
						package: p.package,
						signType: p.signType,
						paySign: p.paySign,

						success: (res) => {
							console.log(res, '微信支付成功')
							uni.showLoading({ title: '支付成功' });
						},
					})
				}
			})
		},

		// 打开选择支付方式弹窗
		showPayMethodSelector(orderOn) {
			this.orderOn = orderOn;
			// 获取用户余额
			this.getUserBalance();
			// 显示支付方式选择弹窗
			this.$refs.payMethodPopup.open();
		},

		onPay() {
				if (this.orderNo) {
					this.showPayMethodSelector(this.orderNo);
					return;
				}

				if (!this.selectedDate) {
					uni.showToast({ title: '请选择预约日期时间', icon: 'none' });
					return;
				}
				if (this.isConflictWithSelected(this.selectedDate, this.duration)) {
					uni.showToast({ title: '所选时段含已预约小时，请调整时间', icon: 'none' });
					return;
				}

			uni.showLoading({
				title: '正在创建订单...'
			});

			// 格式化预约日期
			let formattedScheduledDate = '';
			if (this.selectedDate instanceof Date) {
				formattedScheduledDate = formatDateTime(this.selectedDate);
				formattedScheduledDate = formattedScheduledDate.replace(/\//g, '-');
			} else {
				formattedScheduledDate = this.selectedDate;
			}

			// 创建订单
			this.$http({
				url: "/order/create",
				method: "POST",
				data: {
					guideId: this.guideId, // 向导ID
					phone: this.phone, // 客户联系电话
					destination: this.destination, // 目的地
					scheduledDate: formattedScheduledDate,// 预约日期
					appointmentHours: this.duration,// 预约时长
					serviceId: this.serviceId,// 服务项目ID
					destLat: this.destLat, // 目的地纬度
					destLng: this.destLng, // 目的地经度
					couponId: this.selectedCouponId // 优惠券ID
				}
			}).then(res => {
				uni.hideLoading();
				console.log('创建订单成功', res)
				this.showPayMethodSelector(res.orderNo);
				this.orderId = res.orderNo;
			})
		},



		// 打开优惠券选择弹窗
		goTocoupon() {
			console.log('打开优惠券选择弹窗')
			this.tempSelectedCouponId = this.selectedCouponId; // 保存当前选中项用于取消操作
			this.getCouponListUse()
				.then(() => {
					// 如果有已选中的优惠券，自动选中
					if (this.selectedCouponId) {
						const coupon = this.availableCoupons.find(c => c.id === this.selectedCouponId);
						if (coupon) {
							this.selectCoupon(coupon); // 触发选中事件
						}
					}
					this.$refs.couponPopup.open();
				});
		},
		// 获取可用优惠券列表
		getCouponListUse() {
			return new Promise((resolve, reject) => {
				const params = {
					status: 0 // 只获取未使用的优惠券
				};

				this.$http({
					url: '/template/mycouponList',
					method: 'GET',
					data: params
				}).then(res => {
					if (res.code === 200) {
						// 过滤出满足条件的优惠券（满减条件等）
						this.availableCoupons = res.rows.filter(coupon => {
							// 可以根据订单金额等条件进一步过滤
							return coupon.status === 0; // 只显示未使用的
						});
						resolve(res);
					} else {
						reject(new Error('获取优惠券失败'));
					}
				}).catch(reject);
			});
		},

		// 选择优惠券
		selectCoupon(coupon) {
			if (coupon) {
				console.log('选择优惠券', coupon.id);
				this.selectedCouponId = coupon.id;
			} else {
				this.selectedCouponId = null;
			}
		},

		// 确认选择优惠券
		confirmCoupon() {
			const couponId = this.selectedCouponId;

			// 查找选中的优惠券对象
			if (couponId) {
				this.selectedCoupon = this.availableCoupons.find(coupon => coupon.id === couponId);
				console.log('this.selectedCoupon', this.selectedCoupon);
			} else {
				this.selectedCoupon = null;
			}

			// 只有当用户选择了优惠券时才调用 getPriceWithCoupon
			if (this.destLat && this.destLng && this.duration) {
				this.getPriceWithCoupon();
			}

			this.closeCouponPopup();
		},

		// 关闭优惠券弹窗
		closeCouponPopup() {
			this.$refs.couponPopup.close();
		},

		// 带优惠券的获取价格方法
			getPriceWithCoupon() {
				this.$http({
					url: "/order/preorder/price?t=" + new Date().getTime(),
					method: "POST",
					data: {
						guideId: this.guideId, // 向导ID
						destLat: this.destLat, // 目的地纬度
						destLng: this.destLng, // 目的地经度
						appointmentHours: this.duration, // 预约时长
						serviceId: this.serviceId, // 服务项目ID
						couponId: this.selectedCouponId // 优惠券ID
					}
				}).then(res => {
					this.fee = res.taxiFeeStr
					this.insurancePrice = res.insuranceFeeStr
					this.totalPrice = res.totalFeeStr
					this.couponDiscount = res.discountFee
				}).catch(err => {
					console.log(err)
				})
			},

		// 格式化优惠券时间
		formatCouponTime(time) {
			if (!time) return '暂无';
			return formatDateTime(time);
		},
	}
}
</script>
<style scoped>
.appointment-page {
	background-color: #fff;
	padding: 20rpx;
}

.fixed-title {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	height: 180rpx;
	line-height: 80rpx;
	text-align: center;
	font-size: 40rpx;
	font-weight: bold;
	color: #333;
	background-color: #fff;
	z-index: 999;
	display: flex;
	align-items: center;
	justify-content: center;
}

.back-btn {
	position: absolute;
	left: 10rpx;
	top: 130rpx;
	transform: translateY(-50%);
	width: 80rpx;
	height: 80rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.back-icon {
	width: 18rpx;
	height: 31rpx;
}

.title {
	margin-top: 90rpx;
}

.user-info {
	display: flex;
	align-items: center;
	margin-bottom: 40rpx;
	padding: 20rpx;
	background-color: white;
	border-radius: 12rpx;
	/* margin-top: 180rpx; */
}

.avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	margin-right: 20rpx;
}

.user-details {
	flex: 1;
}

.name {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
	margin-bottom: 10rpx;
}

.tags {
	display: flex;
	gap: 10rpx;
}

.tag {
	font-size: 24rpx;
	color: #666;
	background-color: #eee;
	padding: 4rpx 12rpx;
	border-radius: 12rpx;
}

.form-item {
	margin-bottom: 30rpx;
	background-color: white;
	padding: 20rpx;
	border-radius: 12rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.label {
	font-size: 28rpx;
	color: #333;
}

.input {
	font-size: 28rpx;
	color: #666;
	border: none;
	outline: none;
	flex: 1;
	padding: 0;
	margin-left: 20rpx;
	text-align: right;
}

.value {
	font-size: 28rpx;
	color: #333;
	margin-left: 20rpx;
}

.duration-control {
	display: flex;
	align-items: center;
	gap: 20rpx;
}

.btn-minus,
.btn-plus {
	width: 40rpx;
	height: 40rpx;
	background-color: #eee;
	border: none;
	border-radius: 50%;
	font-size: 28rpx;
	color: #333;
	display: flex;
	align-items: center;
	justify-content: center;
}

.reduce-icon {
	width: 35rpx;
	height: 35rpx;
}

.plus-icon {
	width: 35rpx;
	height: 35rpx;
}

.duration-text {
	font-size: 28rpx;
	color: #333;
}

.project-selector {
	display: inline-block !important;
}

.project-grid {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 20rpx;
	margin-top: 20rpx;
}

.project-btn {
	/* width: 155rpx; */
	border: 1rpx solid #ddd;
	border-radius: 8rpx;
	font-size: 20rpx;
	color: #333;
	background-color: white;
	padding: 20rpx;
	font-size: 28rpx;
}

.project-btn.active {
	background-color: #333;
	color: white;
	border-color: #333;
}

.total-section {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 40rpx;
	padding: 20rpx;
	background-color: white;
	border-radius: 12rpx;
}

.total-price {
	font-size: 36rpx;
	color: #E12727;
	font-weight: bold;
}

.price {
	color: #E12727;
}

.pay-btn {
	width: 200rpx;
	height: 80rpx;
	background-color: #333;
	color: white;
	font-size: 32rpx;
	border-radius: 40rpx;
	line-height: 80rpx;
	border: none;
	text-align: center;
}

.insurance {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 10rpx;
}

.desc {
	font-size: 24rpx;
	color: #E2B661;
	margin-left: 10rpx;
}

.location-input {
	font-size: 28rpx;
	color: #666;
	flex: 1;
	padding: 0;
	margin-left: 20rpx;
	text-align: right;
}

:deep .uni-date-x {
	justify-content: flex-end;
}

:deep .uni-date__x-input {
	flex: none;
}

.btn-minus,
.btn-plus {
	width: 40rpx;
	height: 40rpx;
	background-color: #eee;
	border: none;
	border-radius: 50%;
	font-size: 28rpx;
	color: #333;
}

.btn-minus.disabled {
	opacity: 0.5;
	cursor: not-allowed;
}

.reduce-icon {
	width: 35rpx;
	height: 35rpx;
}

.plus-icon {
	width: 35rpx;
	height: 35rpx;
}

/* 支付方式弹窗样式 */
.pay-method-popup {
	padding: 20rpx;
	border-radius: 20rpx 20rpx 0 0;
	background-color: #fff;
}

.popup-header {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 20rpx 0;
	position: relative;
}

.header-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.close-btn {
	position: absolute;
	right: 20rpx;
	width: 40rpx;
	height: 40rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.close-icon {
	width: 28rpx;
	height: 28rpx;
}

.balance-info {
	padding: 20rpx;
	background-color: #f8f8f8;
	border-radius: 12rpx;
	margin: 20rpx 0;
	text-align: center;
	color: #666;
	font-size: 28rpx;
}

.pay-method-list {
	margin: 20rpx 0;
}

.pay-method-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 30rpx 20rpx;
	border-bottom: 1rpx solid #eee;
}

.pay-method-item:last-child {
	border-bottom: none;
}

.pay-method-item.active {
	background-color: #f8f8f8;
}

.method-info {
	display: flex;
	align-items: center;
}

.method-icon {
	width: 50rpx;
	height: 50rpx;
	margin-right: 20rpx;
}

.method-text {
	display: flex;
	flex-direction: column;
}

.method-name {
	font-size: 30rpx;
	color: #333;
	margin-bottom: 10rpx;
}

.method-desc {
	font-size: 24rpx;
	color: #999;
}

.radio {
	width: 36rpx;
	height: 36rpx;
	border: 2rpx solid #ddd;
	border-radius: 50%;
	position: relative;
}

.radio.checked {
	border-color: #333;
	background-color: #333;
}

.radio.checked::after {
	content: '';
	position: absolute;
	width: 16rpx;
	height: 16rpx;
	background-color: #fff;
	border-radius: 50%;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
}

.popup-footer {
	padding: 20rpx 0;
	margin-top: 20rpx;
}

.confirm-btn {
	width: 100%;
	height: 80rpx;
	background-color: #333;
	color: white;
	font-size: 32rpx;
	border-radius: 40rpx;
	border: none;
	line-height: 80rpx;
}

/* 密码输入弹窗样式 */
.password-popup {
	width: 80vw;
	background-color: #fff;
	border-radius: 20rpx;
	padding: 20rpx;
}

.amount-info {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 30rpx 0;
}

.amount-label {
	font-size: 28rpx;
	color: #666;
}

.amount-value {
	font-size: 36rpx;
	color: #E12727;
	font-weight: bold;
	margin-left: 10rpx;
}

.password-input-container {
	padding: 20rpx 0;
	margin: 20rpx 0;
}

.password-input {
	width: 550rpx;
	height: 80rpx;
	border: 1rpx solid #ddd;
	border-radius: 12rpx;
	padding: 0 20rpx;
	font-size: 28rpx;
	text-align: center;
}

/* 优惠券弹窗样式 */
.coupon-popup {
	padding: 20rpx;
	border-radius: 20rpx 20rpx 0 0;
	background-color: #fff;
	max-height: 80vh;
}

.coupon-popup .popup-header {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 20rpx 0;
	position: relative;
}

.coupon-popup .header-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.coupon-popup .close-btn {
	position: absolute;
	right: 20rpx;
	width: 40rpx;
	height: 40rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.coupon-popup .close-icon {
	width: 28rpx;
	height: 28rpx;
}

.coupon-popup .coupon-list {
	margin: 20rpx 0;
}

.coupon-popup .coupon-item {
	width: 100%;
	height: 196rpx;
	position: relative;
	margin-bottom: 30rpx;
	padding: 5rpx 10rpx 0 10rpx;
	border-bottom: 1rpx solid #eee;
}

.coupon-popup .coupon-bg {
	width: 100%;
	height: 196rpx;
}

.coupon-popup .coupon-content {
	position: absolute;
	z-index: 1;
	top: 0;
	display: flex;
	flex-direction: row;
	width: calc(100% - 20rpx);
}

.coupon-popup .coupon-content-left {
	padding: 5rpx;
	margin-top: 10rpx;
}

.coupon-popup .coupon-content-left-top {
	width: 139rpx;
	height: 176rpx;
	background: #FDEEEF;
	border-radius: 20rpx;
	text-align: center;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.coupon-popup .coupon-price {
	color: #EB545E;
	font-size: 48rpx;
	font-weight: bold;
}

.coupon-popup .coupon-desc {
	color: #999999;
	font-size: 26rpx;
}

.coupon-popup .coupon-content-right {
	padding: 20rpx;
	margin-left: 20rpx;
}

.coupon-popup .coupon-name {
	color: #333333;
	font-size: 30rpx;
}

.coupon-popup .coupon-tag {
	width: 161rpx;
	color: #EB545E;
	font-size: 24rpx;
	font-weight: bold;
	border-radius: 15rpx;
	padding: 4rpx 8rpx;
	margin-top: 20rpx;
	border: 1px solid #EB545E;
	text-align: center;
}

.coupon-popup .coupon-time {
	color: #999999;
	font-size: 26rpx;
	margin-top: 10rpx;
}

.coupon-popup .radio {
	position: absolute;
	right: 30rpx;
	top: 50%;
	transform: translateY(-50%);
	width: 36rpx;
	height: 36rpx;
	border: 2rpx solid #ddd;
	border-radius: 50%;
}

.coupon-popup .radio.checked {
	border-color: #333;
	background-color: #333;
}

.coupon-popup .radio.checked::after {
	content: '';
	position: absolute;
	width: 16rpx;
	height: 16rpx;
	background-color: #fff;
	border-radius: 50%;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
}

.coupon-popup .no-coupon {
	height: 100rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	border: 1rpx solid #eee;
	border-radius: 12rpx;
}

.coupon-popup .no-coupon-text {
	font-size: 30rpx;
	color: #333;
}

.coupon-popup .popup-footer {
	padding: 20rpx 0;
	margin-top: 20rpx;
}

.coupon-popup .confirm-btn {
	width: 100%;
	height: 80rpx;
	background-color: #333;
	color: white;
	font-size: 32rpx;
	border-radius: 40rpx;
	border: none;
	line-height: 80rpx;
}


.price-info{
	color: #333;
}
</style>