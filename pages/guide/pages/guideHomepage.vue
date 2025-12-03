<template>
	<view class="guide-homepage">
		<loading :show="loading" :text="loadingText"></loading>

		<!-- 轮播图 -->
		<scroll-view 
			class="scroll-area"
			scroll-y="true"
			@scrolltolower="onReachBottom"
			refresher-enabled
			:refresher-triggered="refreshing"
			@refresherrefresh="onPullDownRefresh"
		>
			<swiper class="swiper" autoplay interval="3000" duration="500" @change="onSwiperChange">
				<swiper-item v-for="(item, index) in this.guide.backgroundImgs.split(',')" :key="index">
					<image :src="item" mode="aspectFill" class="swiper-image"></image>
				</swiper-item>
			</swiper>

			<!-- 自定义指示器 -->
			<view class="custom-indicator">
				<view v-for="(item, index) in guide.backgroundImgs.split(',')" :key="index" class="indicator-dot"
					:class="{ active: currentIndex === index }" @click="switchToIndex(index)"></view>
			</view>

			<!-- 向导信息区域 -->
			<view class="guide-info-container">
				<!-- 头像和基本信息 -->
				<view class="guide-header">
					<image :src="guide.img" mode="aspectFill" class="avatar"></image>
					<view class="">
						<view class="guide-name">
							<view class="">
								<text class="guide-name">
									{{ guide.wizardName }}
								</text>
							</view>


						</view>
						<view class="guide-tags">
							<view class="tag">
								<image class="tag-icon" src="/static/image/certification.png" />
								<view class="tag-text" style="margin-left: 10rpx;">已认证</view>
							</view>
							<view class="tag">
								<image class="tag-icon" src="/static/icon/vip.png" />
								{{ guide.level }}级{{ guideTypeName }}向导
							</view>
						</view>

					</view>

					<button class="share-button" open-type="share">
						<view class="icon-share">
							<image src="/static/icon/share.png" />
						</view>
						<view>分享</view>
					</button>
				</view>

				<!-- 个人资料 / 评价 Tab -->
				<view class="info-tabs">
					<view class="tab-item" :class="{ active: infoActive === 0 }" @click="switchInfoTab(0)">个人详情</view>
					<view class="tab-item " style="margin-left: 30rpx;" :class="{ active: infoActive === 1 }"
						@click="switchInfoTab(1)">评价 <text class="badge" v-if="comments.length">({{ comments.length
						}})</text></view>
				</view>

				<!-- 个人资料 -->
				<view v-if="infoActive === 0" class="personal-info">
					<view class="info-item">
						<view class="info-content">
							<view class="info-row">
								<text class="label">性别：</text>
								<text class="value">{{ guide.sex === 1 ? '男' : '女' }}</text>
							</view>
							<view class="info-row">
								<text class="label">身高：</text>
								<text class="value">{{ guide.height }}cm</text>
							</view>
							<!-- <view class="info-row">
								<text class="label">电话：</text>
								<text class="value">{{ guide.phone }}</text>
							</view> -->
							<view class="info-row">
								<text class="label">年龄：</text>
								<text class="value">{{ guide.age }}</text>
							</view>
							<view class="info-row">
								<text class="label">体重：</text>
								<text class="value">{{ guide.weight }}kg</text>
							</view>
							<view class="info-row"></view>

							<view class="service-box">
								<text class="label">服务：</text>
								<view class="" v-for="(item, index) in guide.tripServiceVos" :key="index">
									<view class="service-item">{{ item.serviceName }} | {{ item.hourPrice / 100 + '元/小时' }}
									</view>
								</view>
							</view>

						</view>

					</view>
				</view>

				<!-- 评价列表 -->
				<view v-else class="reviews-section">
					<view class="info-title">
						<view class="">评价 ({{ comments.length }}) </view>
						<view class="dropdown" @click="navigateToAllEvaluate">
							<view class="">全部</view>
							<image class="dropdown-icon" src="/static/icon/right.png" />
						</view>
					</view>
					<view v-if="comments && comments.length > 0" class="reviews-list">
						<view class="review-item" v-for="(c, idx) in comments" :key="idx">
							<view class="review-left">
								<image :src="c.userActive || '/static/default-avatar.png'" class="review-avatar"
									mode="aspectFill"></image>
							</view>
							<view class="review-right">
								<view class="review-header">
									<text class="review-name">{{ c.targetName || '匿名' }}</text>
									<text class="review-date">{{ c.createTime ? formatDate(c.createTime) : '' }}</text>
								</view>
								<view class="review-rating">
									<uni-rate :readonly="true" :value="c.score" :max="5" :size="20" allow-half
										touchable="false" />
								</view>

								<text class="review-content">{{ c.content || c.comment || '暂无评价内容' }}</text>
							</view>
						</view>
					</view>
					<view v-else class="no-reviews">暂无评价</view>
					
					<!-- 评价列表底部加载提示 -->
					<view v-if="infoActive === 1 && commentsLoading" class="loading-more">
						正在加载更多评价...
					</view>
					<view v-else-if="infoActive === 1 && !hasMoreComments" class="loading-more">
						没有更多评价了
					</view>
				</view>

				<!-- 自我介绍 -->
				<view class="self-introduction" v-if="infoActive === 0">
					<view class="info-title">自我介绍</view>
					<text class="introduction-text">{{ guide.description || guide.signature || guide.introduction }}</text>
				</view>

				<!-- 我的相册 -->
				<view class="photo-album" v-if="infoActive === 0">
					<view class="info-title">相册</view>
					<scroll-view class="album-grid" scroll-x="true" show-scrollbar="false"
						v-if="guide.wizardAlbums && guide.wizardAlbums.length > 0">
						<image v-for="(photo, index) in guide.wizardAlbums" :key="index" :src="photo" mode="aspectFill"
							class="album-photo" @click="previewPhoto(index)"></image>
					</scroll-view>

					<view class="no-photo" v-else>暂未上传相册照片</view>
				</view>

				<!-- 立即下单按钮 -->
				<view class="order-button" v-if="infoActive === 0">
					<view class="btn-order" @click="placeOrder(guide)">立即下单</view>
				</view>
				
				<!-- 页面底部空白 -->
				<view style="height: 30rpx;"></view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
export default {
	name: "GuideHomepage",
	data() {
		return {
			loading: false,
			loadingText: '加载中...',
			// 向导信息
			guide: {
				avatar: '', // 对应 headImage 或默认头像
				wizardName: '', // 对应 nickName
				sex: 0, // 性别
				age: '', // 年龄
				height: '', // 身高
				weight: '', // 体重
				phone: '', // 电话
				signature: '', // 签名/自我介绍
				photos: [], // 相册图片
				isReal: false, // 是否实名认证
				guideLevel: 0, // 向导等级
				guideTypeName: '' // 向导类型名称
			},
			guideId: '',
			guideTypeName: '', // 向导类型名称（用于显示）
			infoActive: 0, // 0 个人详情, 1 评价
			comments: [],
			currentIndex: 0, // 当前轮播图索引
			isReal: true,
			isWizard: false,
		}
	},
	computed: {
		userInfo() {
			return this.userStore.userInfo;
		},
	},

	// 页面分享配置 - 发送给朋友
	onShareAppMessage(res) {
		return {
			title: `向导 ${this.guide.wizardName} 的个人主页`,
			path: `/pages/guide/pages/guideHomepage?guideId=${this.guideId}`,
			imageUrl: this.guide.img || this.guide.avatar || '/static/default-avatar.png'
		}
	},

	// 页面分享配置 - 分享到朋友圈
	onShareTimeline() {
		return {
			title: `向导 ${this.guide.wizardName} 的个人主页`,
			query: `guideId=${this.guideId}`,
			imageUrl: this.guide.img || this.guide.avatar || '/static/default-avatar.png'
		}
	},

	onLoad(option) {
		console.log(option, "ddddddddddddddd")
		this.guideId = option.guideId || option.id;
		this.loading = true;
		this.loadingText = '加载向导信息...';
		// 同时请求向导详情和评论
		Promise.all([this.guidedataGet(), this.fetchComments()])
			.finally(() => {
				this.loading = false;
			});
	},

	onShow() {
		this.getRealNameInfo();
	},

	methods: {
		// 获取用户实名信息
		getRealNameInfo() {
			this.$http({
				url: '/user/self',
				method: 'GET',
			}).then(res => {
				console.log('获取用户实名信息成功', res)
				this.isReal = res.isReal;
				this.isWizard = res.isWizard
			}).catch(err => {
				console.error('获取用户实名信息失败', err);
			});
		},

		// 轮播图切换事件
		onSwiperChange(e) {
			this.currentIndex = e.detail.current;
		},

		// 点击指示器切换图片
		switchToIndex(index) {
			this.currentIndex = index;
		},

		// 预览相册图片
		previewPhoto(index) {
			console.log(index, "index")
			console.log(this.guide, "photos")
			uni.previewImage({
				current: index,
				urls: this.guide.wizardAlbums
			});
		},

		// 下单
		placeOrder(guide) {
			console.log(guide, "guide")
			// if (!this.isReal) {
			// 	uni.showModal({
			// 		title: '提示',
			// 		content: '您尚未进行实名认证，是否前往实名认证？',
			// 		success: (res) => {
			// 			if (res.confirm) {
			// 				uni.navigateTo({ url: '/individual/pages/realname/index' })
			// 			}
			// 		}
			// 	})
			// 	return;
			// }

			if (this.isWizard) {
				uni.showToast({
					title: '您是向导，不能下单',
					icon: 'none'
				});
				return;
			}

			uni.navigateTo({
				url: `/pages/guide/pages/appointment?guideId=${guide.id}`
			});
		},

		navigateBack() {
			uni.navigateBack({
				delta: 1
			})
		},


		// 获取向导详情
		guidedataGet() {
			return this.$http({
				url: "/guide/" + this.guideId,
				method: "GET",
			}).then((res) => {
				this.guide = res || {};
			}).catch(error => {
				console.error("获取向导详情失败:", error);
				uni.showToast({
					title: '获取向导信息失败',
					icon: 'none'
				});
			})
		},

		// 切换个人资料/评价 tab
		switchInfoTab(index) {
			if (this.infoActive === index) return;
			this.infoActive = index;
			if (index === 1) {
				this.loading = true;
				this.loadingText = '加载评价列表...';
				this.fetchComments().finally(() => {
					this.loading = false;
				});
			}
		},

		// 获取评价列表
		fetchComments() {
			console.log("获取评价列表", this.guideId);
			return this.$http({
				url: '/tripEvaluation/list/' + this.guideId,
				method: "GET"
			}).then((res) => {
				console.log(res, "9999999999")
				this.comments = res?.rows || [];
			}).catch(() => {
			})
		},

		// 时间戳转日期
		formatDate(ts) {
			if (!ts) return '';
			const d = new Date(ts);
			const y = d.getFullYear();
			const m = String(d.getMonth() + 1).padStart(2, '0');
			const day = String(d.getDate()).padStart(2, '0');
			return `${y}-${m}-${day}`;
		},

		// 跳转到所有评价页面
		navigateToAllEvaluate() {
			uni.navigateTo({
				url: `/pages/guide/pages/allEvaluate?guideId=${this.guideId}`
			});
		},
	}
}
</script>

<style scoped>
.guide-homepage {
	background-color: #fff;
	min-height: 100vh;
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

.swiper {
	width: 100%;
	height: 600rpx;
	border-radius: 20rpx;
	margin-bottom: 20rpx;
	overflow: hidden;
}

.swiper-image {
	width: 100%;
	height: 100%;
}

/* 自定义指示器样式 */
.custom-indicator {
	position: absolute;
	top: 418rpx;
	/* 距离顶部的距离，可根据需要调整 */
	left: 50%;
	transform: translateX(-50%);
	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 10;
}

.indicator-dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	background-color: rgba(255, 255, 255, 0.5);
	margin: 0 10rpx;
	transition: all 0.3s ease;
}

.indicator-dot.active {
	width: 24rpx;
	border-radius: 8rpx;
	background-color: #333;
}

/* 向导信息容器 */
.guide-info-container {
	position: relative;
	top: -162rpx;
	padding: 15rpx 50rpx 0 50rpx;
	background-color: white;
	border-radius: 40rpx;
	margin-bottom: 20rpx;
}

/* 头像和基本信息 */
.guide-header {
	display: flex;
	align-items: center;
	margin-bottom: 30rpx;
	position: relative;
}

.avatar {
	width: 100rpx;
	height: 100rpx;
	border-radius: 50%;
	margin-right: 20rpx;
	border: 2rpx solid #ddd;
}

.guide-name {

	font-size: 36rpx;
	font-weight: bold;
	color: #333;
}

.guide-tags {
	display: flex;
	gap: 10rpx;
	margin-top: 10rpx;
}

.tag {
	width: 120rpx;
	height: 40rpx;
	padding: 4rpx 10rpx;
	background-color: #f0f0f0;
	border-radius: 10rpx;
	font-size: 24rpx;
	color: #666;
	display: flex;
	align-items: center;
	gap: 4rpx;
}

.tag-icon {
	width: 26rpx;
	height: 20rpx;
}

.share-button {
	height: 60rpx;
	background: none;
	border: 1rpx solid #666;
	padding: 0px 20rpx;
	margin: 0;
	display: flex;
	align-items: center;
	cursor: pointer;
	border-radius: 40rpx;
	position: absolute;
	right:0;
	top:50%;
	margin-top: -30rpx;
}

.icon-share {
	width: 40rpx;
	height: 40rpx;
	margin-right: 10rpx;
	margin-bottom: 20rpx;
}

.icon-share image {
	width: 40rpx;
	height: 40rpx;
}


.info-tabs {
	display: flex;
	gap: 30rpx;
	align-items: center;
	margin-top: 10rpx;
	margin-bottom: 20rpx;
}

.tab-item {
	text-align: center;
	height: 40rpx;
	line-height: 40rpx;
	font-size: 32rpx;
	color: #666;
	padding-bottom: 8rpx;
	cursor: pointer;
	font-weight: bold;
}

.tab-item.active {
	height: 40rpx;
	color: #333;
	font-weight: bold;
	border-bottom: 4rpx solid #333;
}

/* 个人资料 */
.personal-info {
	margin-bottom: 30rpx;
}

.info-item {
	display: flex;
	flex-direction: row;
	justify-content: flex-start;
}

.info-content {
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
}

.info-title {
	font-size: 30rpx;
	color: #333;
	margin-bottom: 15rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.info-row {
	display: flex;
	margin-bottom: 15rpx;
	width: 314rpx;
}

.label {
	font-size: 28rpx;
	color: #666;
}

.value {
	font-size: 28rpx;
	color: #333;
	flex: 1;
}

/* 自我介绍 */
.self-introduction {
	margin-bottom: 30rpx;
}

.introduction-text {
	font-size: 28rpx;
	color: #666;
	line-height: 1.5;
}

/* 我的相册 */
.photo-album {
	margin-bottom: 30rpx;
}

.album-grid {
	display: flex;
	flex-direction: row;
	margin-top: 15rpx;
	white-space: nowrap;
}

.album-photo {
	width: 250rpx;
	height: 300rpx;
	border-radius: 10rpx;
	margin-right: 10rpx;
}

.no-photo {
	font-size: 28rpx;
	color: #999;
	text-align: center;
	padding: 20rpx 0;
}

.order-button {
	text-align: center;
	margin-top: 20rpx;
}

.btn-order {
	width: 350rpx;
	height: 70rpx;
	background-color: #333;
	color: white;
	font-size: 32rpx;
	border-radius: 40rpx;
	line-height: 70rpx;
	border: none;
	margin: 20rpx auto;
}

/* 评分/评论样式 */
.reviews-section {
	margin-bottom: 30rpx;
}

.reviews-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.review-item {
	display: flex;
	gap: 20rpx;
	padding: 10rpx 0;
	border-bottom: 1rpx solid #f0f0f0;
}

.review-left {
	width: 100rpx;
}

.review-avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: 40rpx;
}

.review-right {
	flex: 1;
}

.review-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 8rpx;
}

.review-name {
	font-size: 28rpx;
	color: #333;
	font-weight: 600;
}

.review-date {
	font-size: 22rpx;
	color: #999;
}

.review-content {
	font-size: 26rpx;
	color: #666;
	line-height: 1.5;
}

.no-reviews {
	text-align: center;
	color: #999;
	padding: 20rpx 0;
	font-size: 26rpx;
}

.badge {
	font-size: 24rpx;
	color: #999;
	margin-left: 6rpx;
}

.dropdown {
	width: 80rpx;
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	color: #999;
	font-size: 26rpx;
}


.dropdown-icon {
	width: 13rpx;
	height: 23rpx;
	margin-right: 10rpx;
}

.service-box {
	display: flex;
	flex-direction: row;
	align-items: center;
	flex-wrap: wrap;
	gap: 20rpx;
}

.service-item {
	display: flex;
    align-items: center;
    padding: 0 10rpx;
    font-size: 20rpx;
    color: #666;
    justify-content: space-between;
    height: 45rpx;
    background: #eee;
    border-radius: 9rpx;
}
</style>