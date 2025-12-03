<template>
	<view class="page chat-box" id="chatBox">


		<!-- 在合适的位置添加切换按钮 -->
		<view v-if="orderDetail" class="toggle-order-card" @click="toggleOrderCard">
			<text>{{ showOrderCard ? '收起订单' : '展开订单' }}</text>
		</view>

		<!-- 修改原有的订单卡片显示逻辑 -->
		<view v-if="orderDetail && showOrderCard" class="chat-main-card">
			<view class="chat-order-info">
				<view class="chat-order-info-item">订单号：{{ orderDetail.orderNo }}</view>
				<view class="chat-order-info-item">订单金额：{{ (orderDetail.price / 100).toFixed(2) }}</view>
				<view class="chat-order-info-item">出发时间：{{
					$date.formatDateTime(orderDetail.departTime).substr(0, 16)
				}}</view>
				<view class="chat-order-info-item">预计结束时间：{{
					$date.formatDateTime(orderDetail.endTime).substr(0, 16)
				}}</view>
				<view class="chat-order-info-item">服务时长：{{
					orderDetail.duration+'小时'
				}}</view>
				<view class="chat-order-info-item">目的地：{{ orderDetail.destination }}</view>
			</view>
			<view class="chat-contact-phone">
				<view v-if="orderDetail.userPhone" class="chat-contact-phone-item"
					@click="copyPhone(orderDetail.userPhone)">客户电话
				</view>
				<view v-if="orderDetail.wizardPhone" class="chat-contact-phone-item"
					@click="copyPhone(orderDetail.wizardPhone)">向导电话
				</view>
				<view v-if="orderDetail.customerPhone" class="chat-contact-phone-item"
					@click="copyPhone(orderDetail.customerPhone)">客服电话
				</view>
			</view>
		</view>


		<!-- <nav-bar back more @more="onShowMore">{{ title }}</nav-bar> -->
		<view class="chat-main-box" :style="{ height: chatMainHeight + 'px' }">
			<view class="chat-message" @click="switchChatTabBox('none')">
				<scroll-view class="scroll-box" scroll-y="true" upper-threshold="200" @scrolltoupper="onScrollToTop"
					@scroll="onScroll" :scroll-into-view="'chat-item-' + scrollMsgIdx" :scroll-top="scrollTop">
					<view v-if="chat" class="chat-wrap" style="padding: 20rpx;">
						<view v-for="(msgInfo, idx) in chat.messages" :key="idx">
							<chat-message-item :ref="'message' + msgInfo.id" v-if="idx >= showMinIdx"
								:headImage="headImage(msgInfo)" @call="onRtCall(msgInfo)" :showName="showName(msgInfo)"
								@resend="onResendMessage" @recall="onRecallMessage" @delete="onDeleteMessage"
								@copy="onCopyMessage" @longPressHead="onLongPressHead(msgInfo)"
								@download="onDownloadFile" @audioStateChange="onAudioStateChange"
								@reward="onRewardPrompt" @payTaxiFee="onPayTaxiFee" @rejectTaxiFee="onRejectTaxiFee"
								@payExtendService="onPayExtendService" :isOwnerOfOrder="isOwnerOfOrder"
								:id="'chat-item-' + idx" :msgInfo="msgInfo" :groupMembers="groupMembers">
							</chat-message-item>
						</view>
					</view>
				</scroll-view>
				<view v-if="!isInBottom" class="scroll-to-bottom" @click="onClickToBottom">
					{{ newMessageSize > 0 ? newMessageSize + '条新消息' : '回到底部' }}
				</view>
			</view>

			<view v-if="atUserIds.length > 0" class="chat-at-bar" @click="openAtBox()">
				<view class="iconfont icon-at">&nbsp;</view>
				<scroll-view v-if="atUserIds.length > 0" class="chat-at-scroll-box" scroll-x="true" scroll-left="120">
					<view class="chat-at-items">
						<view v-for="m in atUserItems" class="chat-at-item" :key="m.userId">
							<head-image :name="m.showNickName" :url="m.headImage" size="minier"></head-image>
						</view>
					</view>
				</scroll-view>
			</view>
			<view v-if="showInput" class="send-bar">
				<!-- <view v-if="!showRecord" class="iconfont icon-voice-circle" @click="onRecorderInput()"></view>
				<view v-else class="iconfont icon-keyboard" @click="onKeyboardInput()"></view> -->
				<chat-record v-if="showRecord" class="chat-record" @send="onSendRecord"></chat-record>
				<view v-else class="send-text">
					<editor id="editor" class="send-text-area" :placeholder="isReceipt ? '[回执消息]' : ''"
						:read-only="isReadOnly" @focus="onEditorFocus" @blur="onEditorBlur" @ready="onEditorReady"
						@input="onTextInput">
					</editor>
				</view>
				<view v-if="chat && chat.type == 'GROUP'" class="iconfont icon-at" @click="openAtBox()"></view>
				<!-- <view class="iconfont icon-icon_emoji" @click="onShowEmoChatTab()"></view> -->
				<view v-if="isEmpty" class="iconfont icon-add" @click="onShowToolsChatTab()">
				</view>
				<button v-if="!isEmpty || atUserIds.length" class="btn-send" type="primary"
					@touchend.prevent="sendTextMessage()" size="mini">发送
				</button>
			</view>
		</view>
		<view class="chat-tab-bar">
			<scroll-view v-if="chatTabBox == 'tools'" class="chat-tools" :style="{ height: keyboardHeight + 'px' }">
				<view class="chat-tools-list">
					<!-- <view class="chat-tools-item">
						<file-upload ref="fileUpload" :onBefore="onUploadFileBefore" :onSuccess="onUploadFileSuccess"
							:onError="onUploadFileFail">
							<view class="tool-icon iconfont icon-folder"></view>
						</file-upload>
						<view class="tool-name">文件</view>
					</view> -->
					<view class="chat-tools-item" v-if="!isOrderFinished">
						<image-upload :maxCount="9" sourceType="album" :onBefore="onUploadImageBefore"
							:onSuccess="onUploadImageSuccess" :onError="onUploadImageFail">
							<view class="tool-icon iconfont icon-picture"></view>
						</image-upload>
						<view class="tool-name">相册</view>
					</view>
					<view class="chat-tools-item" v-if="!isOrderFinished">
						<image-upload sourceType="camera" :onBefore="onUploadImageBefore"
							:onSuccess="onUploadImageSuccess" :onError="onUploadImageFail">
							<view class="tool-icon iconfont icon-camera"></view>
						</image-upload>
						<view class="tool-name">拍摄</view>
					</view>
					<!-- <view class="chat-tools-item" @click="onRecorderInput()">
						<view class="tool-icon iconfont icon-microphone"></view>
						<view class="tool-name">语音消息</view>
					</view> -->
					<!-- <view v-if="chat.type == 'GROUP' && memberSize <= 500" class="chat-tools-item"
						@click="switchReceipt()">
						<view class="tool-icon iconfont icon-receipt" :class="isReceipt ? 'active' : ''"></view>
						<view class="tool-name">回执消息</view>
					</view> -->
					<view class="chat-tools-item" v-if="!isOrderFinished" @click="onAlarm()">
						<view class="tool-icon iconfont icon-warning-circle-fill"></view>
						<view class="tool-name">一键报警</view>
					</view>
					<!-- <view class="chat-tools-item" @click="onSendOrderCard()">
                        <view class="tool-icon iconfont icon-receipt"></view>
                        <view class="tool-name">发送订单</view>
                    </view> -->
					<view class="chat-tools-item" v-if="!isOrderFinished && showIcon == true" @click="onCancelOrder()">
						<view class="tool-icon iconfont icon-remove"></view>
						<view class="tool-name">取消订单</view>
					</view>
					<view class="chat-tools-item" v-if="!isOrderFinished" @click="onSendLocation">
						<view class="tool-icon iconfont icon-complaint"></view>
						<view class="tool-name">发送定位</view>
					</view>
					<view class="chat-tools-item" v-if="!isOrderFinished && !isServiceStarted" @click="onStartOrder()">
						<view class="tool-icon iconfont icon-play"></view>
						<view class="tool-name">开始订单</view>
					</view>
					<view class="chat-tools-item" v-if="!(isOrderFinished || showIcon)" @click="onFinishOrder()">
						<view class="tool-icon iconfont icon-success"></view>
						<view class="tool-name">结束订单</view>
					</view>
					<view class="chat-tools-item" v-if="isWizardOfOrder && !isFarePaid && !isOrderFinished"
						@click="onRequestTaxiFee()">
						<view class="tool-icon iconfont icon-success"></view>
						<view class="tool-name">发起车费</view>
					</view>
					<view class="chat-tools-item" v-if="isOwnerOfOrder && !isOrderFinished"
						@click="onExtendServiceQuick()">
						<view class="tool-icon iconfont icon-success"></view>
						<view class="tool-name">续费</view>
					</view>
					<!-- #ifndef MP-WEIXIN -->
					<!-- 音视频不支持小程序 -->
					<!-- <view v-if="chat.type == 'PRIVATE'" class="chat-tools-item" @click="onPriviteVideo()">
						<view class="tool-icon iconfont icon-video"></view>
						<view class="tool-name">视频通话</view>
					</view>
					<view v-if="chat.type == 'PRIVATE'" class="chat-tools-item" @click="onPriviteVoice()">
						<view class="tool-icon iconfont icon-call"></view>
						<view class="tool-name">语音通话</view>
					</view>
					<view v-if="chat.type == 'GROUP'" class="chat-tools-item" @click="onGroupVideo()">
						<view class="tool-icon iconfont icon-call"></view>
						<view class="tool-name">语音通话</view>
					</view> -->
					<!-- #endif -->
				</view>
			</scroll-view>
			<scroll-view v-if="chatTabBox === 'emo'" class="chat-emotion" scroll-y="true"
				:style="{ height: keyboardHeight + 'px' }">
				<view class="emotion-item-list">
					<image class="emotion-item emoji-large" :title="emoText" :src="$emo.textToPath(emoText)"
						v-for="(emoText, i) in $emo.emoTextList" :key="i" @click="selectEmoji(emoText)" mode="aspectFit"
						lazy-load="true"></image>
				</view>
			</scroll-view>
		</view>
		<!-- @用户时选择成员 -->
		<chat-at-box ref="atBox" :ownerId="group.ownerId" :members="groupMembers"
			@complete="onAtComplete"></chat-at-box>
		<!-- 群语音通话时选择成员 -->
		<!-- #ifndef MP-WEIXIN -->
		<group-member-selector ref="selBox" :members="groupMembers" :maxSize="configStore.webrtc.maxChannel"
			@complete="onInviteOk"></group-member-selector>
		<!-- #endif -->
		<group-rtc-join ref="rtcJoin" :groupId="group.id"></group-rtc-join>
		<uni-popup ref="taxiFeePopup" type="center">
			<view class="simple-popup">
				<view class="popup-title">请输入车费金额(元)</view>
				<input class="popup-input" type="digit" v-model="taxiFeeYuan" placeholder="例如 35.50" />
				<input class="popup-input" type="text" v-model="taxiFeeReason" placeholder="车费说明(可选)" />
				<view class="popup-actions">
					<button class="btn-cancel" @click="$refs.taxiFeePopup.close()">取消</button>
					<button class="btn-ok" @click="confirmTaxiFee">发送</button>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="extendPopup" type="center">
			<view class="simple-popup">
				<view class="popup-title">请输入续费时长(小时)</view>
				<input class="popup-input" type="number" v-model="extendHoursInput" placeholder="例如 2" />
				<view class="popup-actions">
					<button class="btn-cancel" @click="$refs.extendPopup.close()">取消</button>
					<button class="btn-ok" @click="confirmExtendHours">确定</button>
				</view>
			</view>
		</uni-popup>
		<!-- 打赏 -->
		<view class="" style="position: relative;z-index: 101;">
			<!-- 打赏弹窗 -->
			<uni-popup ref="popup" background-color="#fff" @change="change" borderRadius="20px">
				<view class="popup-content" :class="{ 'popup-height': type === 'left' || type === 'right' }">
					<view class="popup-order">
						<!-- 订单状态 -->
						<view class="popup-order-status">{{ popupOrderStatusText }}</view>
						<!-- 关闭弹框 -->
						<view class="popup-close" @click="dialogClose">
							<image class="close-icon" src="/static/icon/close.png" />
						</view>
					</view>

					<view class="popup-header">
						<image :src="userHeadImage" class="user-avatar" />
						<text class="user-name">{{ userName }}</text>
						<view class="user-level">
							<image class="level-icon" src="/static/icon/vip.png" />
							<text>{{ wizardLevelText }}</text>
						</view>
					</view>
					<view class="popup-body">
						<view class="reward-options">
							<view v-for="(amount, index) in rewardAmounts" :key="index" class="reward-option"
								:class="{ active: selectedAmount === amount }" @click="selectReward(amount)">
								¥{{ amount }}
							</view>
						</view>
					</view>
					<view class="popup-footer">
						<button class="btn-reward" @click="confirmReward()">打赏</button>
					</view>
				</view>
			</uni-popup>
		</view>
		<order-pay-popup ref="orderPay" :order-type="payOrderType" :amount="payAmount" :balance="userBalance"
			:has-pay-password="userHasPayPassword" :extend-hours="extendHours" @paid="onPaidFromChat" />
	</view>
</template>

<script>
import OrderPayPopup from '@/components/order-pay-popup/order-pay-popup.vue'

export default {
	data() {
		return {
			chat: {},
			userInfo: {},
			group: {},
			groupMembers: [],
			isReceipt: false, // 是否回执消息
			scrollMsgIdx: 0, // 滚动条定位为到哪条消息
			chatTabBox: 'none',
			showRecord: false,
			chatMainHeight: 800, // 聊天窗口高度
			keyboardHeight: 290, // 键盘高度
			screenHeight: 1000, // 屏幕高度
			windowHeight: 1000, // 窗口高度
			initHeight: 1000, // h5初始高度
			atUserIds: [],
			showMinIdx: 0, // 下标小于showMinIdx的消息不显示，否则可能很卡
			reqQueue: [], // 请求队列
			isSending: false, // 是否正在发送请求
			isShowKeyBoard: false, // 键盘是否正在弹起 
			editorCtx: null, // 编辑器上下文
			isEmpty: true, // 编辑器是否为空
			isFocus: false, // 编辑器是否焦点
			isReadOnly: false, // 编辑器是否只读
			playingAudio: null, // 当前正在播放的录音消息
			isInBottom: true, // 滚动条是否在底部
			newMessageSize: 0, // 滚动条不在底部时新的消息数量
			scrollTop: 0, // 用于ios h5定位滚动条
			scrollViewHeight: 0, // 滚动条总长度
			userHeadImage: '#', // 用户头像路径
			userName: '王小二', // 用户昵称
			rewardAmounts: [5, 10, 15, 100, 120], // 打赏金额选项
			selectedAmount: 10, // 默认选中的金额
			orderDetail: null,
			payOrderType: 'SERVICE',
			payAmount: 0,
			extendHours: 0,
			userBalance: 0,
			userHasPayPassword: false,
			taxiFeeYuan: '',
			taxiFeeReason: '',
			extendHoursInput: '',
			type: 'center',
			popupOrderStatusText: '订单未完成',
			showOrderCard: true,
			showInput: true,
			showIcon: true,
		}
	},
	components: { OrderPayPopup },
	methods: {
		toggleOrderCard() {
			this.showOrderCard = !this.showOrderCard;
		},

		// 关闭弹窗
		dialogClose() {
			this.$refs.popup.close()
		},
		// 选择打赏金额
		selectReward(amount) {
			this.selectedAmount = amount;
		},
		onRequestTaxiFee() {
			this.taxiFeeYuan = '';
			this.taxiFeeReason = '';
			this.$refs.taxiFeePopup.open();
		},
		confirmTaxiFee() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			const yuan = Number(this.taxiFeeYuan);
			if (isNaN(yuan) || yuan <= 0) {
				uni.showToast({ title: '请输入正确的金额', icon: 'none' });
				return;
			}
			const amount = Math.round(yuan * 100);
			this.$http({
				url: `/order/group/taxi-fee-request`,
				method: 'POST',
				data: { orderOn: orderNo, amount, reason: this.taxiFeeReason || '打车费用' }
			}).then(() => {
				this.$refs.taxiFeePopup.close();
				// uni.showToast({ title: '已发起车费申请', icon: 'success' });
				this.loadOrderCard(this.group);
			}).catch((e) => {
				uni.showToast({ title: e.msg || '车费申请失败', icon: 'none' });
			});
		},
		onExtendServiceQuick() {
			this.extendHoursInput = '';
			this.$refs.extendPopup.open();
		},
		confirmExtendHours() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			const hours = parseInt(this.extendHoursInput, 10);
			if (!hours || hours <= 0) {
				uni.showToast({ title: '请输入正确的小时数', icon: 'none' });
				return;
			}
			this.$http({
				url: `/order/extend/price`,
				method: 'POST',
				data: { orderOn: orderNo, extendHours: hours }
			}).then((res) => {
				this.extendHours = hours;
				this.payOrderType = 'RENEWAL';
				this.payAmount = res.amountStr ;
				this.userBalance = (this.userStore && this.userStore.userInfo && this.userStore.userInfo.balance) ? this.userStore.userInfo.balance : 0;
				this.userHasPayPassword = !!(this.userStore && this.userStore.userInfo && this.userStore.userInfo.hasPayPassword);
				this.$refs.extendPopup.close();
				this.$refs.orderPay.open(orderNo);
			}).catch((e) => {
				uni.showToast({ title: e.msg || '续费价格获取失败', icon: 'none' });
			});
		},
		onPaidFromChat({ orderOn, orderType }) {
			const tip = orderType === 'FARE' ? '车费支付成功' : (orderType === 'RENEWAL' ? `续费支付成功` : '支付成功');
			const localMsg = this.buildTmpMessage({
				groupId: this.group.id,
				type: this.$enums.MESSAGE_TYPE.TIP_TEXT,
				content: tip
			});
			// this.chatStore.insertMessage(localMsg, this.chat);
			localMsg.status = this.$enums.MESSAGE_STATUS.DELIVERED;
			if (orderType === 'FARE') {
				const orderNo = this.getOrderNo();
				const chat = this.chat;
				for (let i = chat.messages.length - 1; i >= 0; i--) {
					const m = chat.messages[i];
					if (m.type === this.$enums.MESSAGE_TYPE.TAXI_FEE_REQUEST_CARD) {
						try {
							const data = JSON.parse(m.content);
							if (data.orderNo === orderNo && data.status !== 'PAID') {
								data.status = 'PAID';
								const updated = Object.assign({}, m, { content: JSON.stringify(data) });
								this.chatStore.updateMessage(updated, chat);
								break;
							}
						} catch (e) { }
					}
				}
			}
			if (orderType === 'REWARD') {
				uni.showToast({ title: '打赏成功', icon: 'success' });
				this.toggle('none');
			}
			this.loadOrderCard(this.group);
		},
		onPayTaxiFee(card) {
			this.payOrderType = 'FARE';
			this.payAmount = card.requestAmountStr || 0;
			this.extendHours = 0;
			this.userBalance = (this.userStore && this.userStore.userInfo && this.userStore.userInfo.balance) ? this.userStore.userInfo.balance : 0;
			this.userHasPayPassword = !!(this.userStore && this.userStore.userInfo && this.userStore.userInfo.hasPayPassword);
			this.$refs.orderPay.open(this.getOrderNo());
		},
		onRejectTaxiFee(card) {
			this.$http({
				url: `/order/group/taxi-fee-reject`,
				method: 'POST',
				data: { orderOn: card.orderNo, remark: '用户拒绝支付车费' }
			}).then(() => {
				this.loadOrderCard(this.group);
			}).catch((e) => {
				uni.showToast({ title: e.msg || '操作失败', icon: 'none' });
			});
		},
		onPayExtendService(card) {
			this.payOrderType = 'RENEWAL';
			this.payAmount = card.extendFee || 0;
			this.extendHours = card.extendHours || 0;
			this.userBalance = (this.userStore && this.userStore.userInfo && this.userStore.userInfo.balance) ? this.userStore.userInfo.balance : 0;
			this.userHasPayPassword = !!(this.userStore && this.userStore.userInfo && this.userStore.userInfo.hasPayPassword);
			this.$refs.orderPay.open(this.getOrderNo());
		},
		// 确认打赏
		confirmReward() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			if (this.selectedAmount > 0) {
				this.payOrderType = 'REWARD';
				this.payAmount = Number(this.selectedAmount);
				this.userBalance = (this.userStore && this.userStore.userInfo && this.userStore.userInfo.balance) ? this.userStore.userInfo.balance : 0;
				this.userHasPayPassword = !!(this.userStore && this.userStore.userInfo && this.userStore.userInfo.hasPayPassword);
				this.$refs.popup.close && this.$refs.popup.close();
				this.$refs.orderPay.open(orderNo);
			}
		},
		onStartOrder() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			uni.showModal({
				title: '开始订单',
				content: '确认现在开始本次服务？',
				success: (res) => {
					if (res.confirm) {
						const localMsg = this.buildTmpMessage({
							groupId: this.group.id,
							type: this.$enums.MESSAGE_TYPE.TIP_TEXT,
							content: `已发起开始订单`
						});
						// this.chatStore.insertMessage(localMsg, this.chat);
						this.$http({
							url: `/order/start`,
							method: 'POST',
							data: { orderOn: orderNo }
						}).then(() => {
							localMsg.content = '服务已开始';
							localMsg.status = this.$enums.MESSAGE_STATUS.DELIVERED;
							// uni.showToast({ title: '服务已开始', icon: 'success' });
							this.popupOrderStatusText = '订单服务中';
							this.loadOrderCard(this.group);
						}).catch((e) => {
							uni.showToast({ title: e.msg || '开始订单失败', icon: 'none' });
						});
					}
				}
			})
		},
		toggle(type) {
			this.type = type
			// open 方法传入参数 等同在 uni-popup 组件上绑定 type属性
			this.$refs.popup.open(type)
		},
		onRecorderInput() {
			this.showRecord = true;
			this.switchChatTabBox('none');
		},
		onKeyboardInput() {
			this.showRecord = false;
			this.switchChatTabBox('none');
		},
		onSendRecord(data) {
			// 检查是否被封禁
			if (this.isBanned) {
				this.showBannedTip();
				return;
			}
			let msgInfo = {
				tmpId: this.generateId(),
				content: JSON.stringify(data),
				type: this.$enums.MESSAGE_TYPE.AUDIO,
				receipt: this.isReceipt
			}
			// 填充对方id
			this.fillTargetId(msgInfo, this.chat.targetId);
			// 防止发送期间用户切换会话导致串扰
			const chat = this.chat;
			// 消息回显	
			let tmpMessage = this.buildTmpMessage(msgInfo);
			this.chatStore.insertMessage(tmpMessage, chat);
			this.moveChatToTop();
			this.sendMessageRequest(msgInfo).then((m) => {
				// 更新消息
				tmpMessage.id = m.id;
				tmpMessage.status = m.status;
				this.chatStore.updateMessage(tmpMessage, chat);
				// 会话置顶
				this.moveChatToTop();
				// 滚动到底部
				this.scrollToBottom();
				this.isReceipt = false;

			})
		},
		onRtCall(msgInfo) {
			if (msgInfo.type == this.$enums.MESSAGE_TYPE.ACT_RT_VOICE) {
				this.onPriviteVoice();
			} else if (msgInfo.type == this.$enums.MESSAGE_TYPE.ACT_RT_VIDEO) {
				this.onPriviteVideo();
			}
		},
		onPriviteVideo() {
			const friendInfo = encodeURIComponent(JSON.stringify(this.friend));
			uni.navigateTo({
				url: `/pages/chat/chat-private-video?mode=video&friend=${friendInfo}&isHost=true`
			})
		},
		onPriviteVoice() {
			const friendInfo = encodeURIComponent(JSON.stringify(this.friend));
			uni.navigateTo({
				url: `/pages/chat/chat-private-video?mode=voice&friend=${friendInfo}&isHost=true`
			})
		},
		getOrderNo() {
			if (this.orderDetail && this.orderDetail.orderNo) {
				return this.orderDetail.orderNo;
			}
			const name = this.group.showGroupName || this.group.name || '';
			if (name.indexOf('订单-') === 0) {
				return name.replace('订单-', '');
			}
			return '';
		},
		onAlarm() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			this.$http({
				url: `/order/group/alarm`,
				method: 'POST',
				data: { orderOn: orderNo }
			}).then((res) => {
				// localMsg.status = this.$enums.MESSAGE_STATUS.DELIVERED;
				// uni.showToast({ title: '已报警', icon: 'success' });
				uni.makePhoneCall({
					phoneNumber: res.emergencyNumber,
					success: function () {
						// uni.showToast({ title: '已拨打电话', icon: 'success' });
					}
				})
			});
		},
		onSendOrderCard() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			const card = {
				orderNo,
				price: this.orderDetail && this.orderDetail.price,
				departTime: this.orderDetail && this.orderDetail.departTime,
				destination: this.orderDetail && this.orderDetail.destination,
				userPhone: this.orderDetail && this.orderDetail.userPhone,
				wizardPhone: this.orderDetail && this.orderDetail.wizardPhone,
				customerPhone: this.orderDetail && this.orderDetail.customerPhone
			};
			const localMsg = this.buildTmpMessage({
				groupId: this.group.id,
				type: this.$enums.MESSAGE_TYPE.ORDER_CARD,
				content: JSON.stringify(card)
			});
			// this.chatStore.insertMessage(localMsg, this.chat);
			this.$http({
				url: `/order/group/send`,
				method: 'POST',
				data: { orderOn: orderNo }
			}).then(() => {
				localMsg.status = this.$enums.MESSAGE_STATUS.DELIVERED;
			});
		},
		onCancelOrder() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			uni.showModal({
				title: '取消订单',
				content: '确认取消该订单？',
				success: (res) => {
					if (res.confirm) {
						const localMsg = this.buildTmpMessage({
							groupId: this.group.id,
							type: this.$enums.MESSAGE_TYPE.TIP_TEXT,
							content: `已发起取消订单`
						});
						// this.chatStore.insertMessage(localMsg, this.chat);
						this.$http({
							url: `/order/cancel`,
							method: 'POST',
							data: { orderOn: orderNo }
						}).then(() => {
							// 调用退款接口
							this.$http({
								url: `/payment/huifu/refund`,
								method: 'POST',
								data: {
									orderNo: orderNo,
									reqSeqId: 'REFUND' + new Date().getTime(),
									totalAmount: this.orderDetail.price,
									refundAmount: this.orderDetail.price,
									orgReqDate: this.$date.formatDate(new Date())
								}
							}).then(() => {
								uni.showToast({ title: '已取消订单并发起退款', icon: 'success' });
							}).catch((e) => {
								uni.showToast({ title: '订单已取消，退款发起失败:' + e.msg, icon: 'none' });
							});
							
							localMsg.content = '已取消订单';
							localMsg.status = this.$enums.MESSAGE_STATUS.DELIVERED;
							// uni.showToast({ title: '已取消订单', icon: 'success' });
							this.loadOrderCard(this.group);
						});
					}
				}
			})
		},
		onSendLocation() {
			uni.chooseLocation({
				success: (res) => {
					console.log('用户选择的位置', res);
					const payload = {
						name: res.name || '位置',
						address: res.address || '',
						latitude: res.latitude,
						longitude: res.longitude,
						// 添加地图缩略图URL（使用腾讯地图静态地图API）
						mapImageUrl: this.generateMapImageUrl(res.latitude, res.longitude)
					};

					// 创建临时消息并插入到聊天列表
					const localMsg = this.buildTmpMessage({
						groupId: this.group.id,
						type: this.$enums.MESSAGE_TYPE.LOCATION,
						content: JSON.stringify(payload),
					});
					// this.chatStore.insertMessage(localMsg, this.chat);

					// 发送请求到后端
					this.$http({
						url: `/order/group/location`,
						method: 'POST',
						data: {
							orderOn: this.getOrderNo(),
							latitude: payload.latitude,
							longitude: payload.longitude,
							address: payload.address,
							name: payload.name
						},
					}).then(res => {
						// 更新消息状态
						localMsg.status = this.$enums.MESSAGE_STATUS.DELIVERED;
						this.chatStore.updateMessage(localMsg, this.chat);
						this.scrollToBottom();
					}).catch(err => {
						console.log('发送失败', err);
						// 处理发送失败的情况
						localMsg.status = this.$enums.MESSAGE_STATUS.FAILED;
						this.chatStore.updateMessage(localMsg, this.chat);
					});
				},
				fail: (err) => {
					console.error('选择位置失败', err);
					uni.showToast({ title: err.msg || '选择位置失败', icon: 'none' });
				}
			});
		},
		/**
		 * 生成腾讯地图静态地图URL
		 * @param {number} latitude - 纬度
		 * @param {number} longitude - 经度
		 * @returns {string} 静态地图URL
		 */
		generateMapImageUrl(latitude, longitude) {
			return `https://apis.map.qq.com/ws/staticmap/v2/?center=${latitude},${longitude}&zoom=14&size=400*200&maptype=roadmap&markers=size:large|color:0xFFCCFF|label:1|${latitude},${longitude}&key=ZHHBZ-Q34KW-MQRRI-Y23WI-PRMRF-RQBWR`;
		},
		onFinishOrder() {
			const orderNo = this.getOrderNo();
			if (!orderNo) {
				uni.showToast({ title: '未识别订单号', icon: 'none' });
				return;
			}
			uni.showModal({
				title: '结束订单',
				content: '确认服务已完成并结束订单？',
				success: (res) => {
					if (res.confirm) {
						const localMsg = this.buildTmpMessage({
							groupId: this.group.id,
							type: this.$enums.MESSAGE_TYPE.TIP_TEXT,
							content: `已发起结束订单`
						});
						// this.chatStore.insertMessage(localMsg, this.chat);
						this.$http({
							url: `/order/finish`,
							method: 'POST',
							data: { orderOn: orderNo }
						}).then(() => {
							// localMsg.content = '订单已完成';
							// localMsg.status = this.$enums.MESSAGE_STATUS.DELIVERED;
							// uni.showToast({ title: '订单已完成', icon: 'success' });
							this.popupOrderStatusText = '订单已完成';
							this.toggle('center');
							this.loadOrderCard(this.group);
						}).catch((e) => {
							uni.showToast({ title: e.msg || '结束订单失败', icon: 'none' });
						});
					}
				}
			})
		},
		onGroupVideo() {
			// 邀请成员发起通话
			let ids = [this.mine.id];
			this.$refs.selBox.init(ids, ids, []);
			this.$refs.selBox.open();
		},
		onInviteOk(ids) {
			if (ids.length < 2) {
				return;
			}
			let users = [];
			ids.forEach(id => {
				let m = this.groupMembers.find(m => m.userId == id);
				// 只取部分字段,压缩url长度
				users.push({
					id: m.userId,
					nickName: m.showNickName,
					headImage: m.headImage,
					isCamera: false,
					isMicroPhone: true
				})
			})
			const groupId = this.group.id;
			const inviterId = this.mine.id;
			const userInfos = encodeURIComponent(JSON.stringify(users));
			uni.navigateTo({
				url: `/pages/chat/chat-group-video?groupId=${groupId}&isHost=true
						&inviterId=${inviterId}&userInfos=${userInfos}`
			})
		},
		moveChatToTop() {
			let chatIdx = this.chatStore.findChatIdx(this.chat);
			this.chatStore.moveTop(chatIdx);
		},
		switchReceipt() {
			this.isReceipt = !this.isReceipt;
		},
		openAtBox() {
			this.$refs.atBox.init(this.atUserIds);
			this.$refs.atBox.open();
		},
		onAtComplete(atUserIds) {
			this.atUserIds = atUserIds;
		},
		onLongPressHead(msgInfo) {
			if (!msgInfo.selfSend && this.isGroup && this.atUserIds.indexOf(msgInfo.sendId) < 0) {
				this.atUserIds.push(msgInfo.sendId);
			}
		},
		headImage(msgInfo) {
			if (this.isGroup) {
				let member = this.groupMembers.find((m) => m.userId == msgInfo.sendId);
				return member ? member.headImage : "";
			} else {
				return msgInfo.selfSend ? this.mine.headImageThumb : this.chat.headImage
			}
		},
		showName(msgInfo) {
			if (this.isGroup) {
				let member = this.groupMembers.find((m) => m.userId == msgInfo.sendId);
				return member ? member.showNickName : "";
			} else {
				return msgInfo.selfSend ? this.mine.nickName : this.chat.showName
			}
		},
		sendTextMessage() {
			this.editorCtx.getContents({
				success: (e) => {
					// 清空编辑框数据
					this.editorCtx.clear();
					// 检查是否被封禁
					if (this.isBanned) {
						this.showBannedTip();
						return;
					}
					let sendText = "";
					e.delta.ops.forEach((op) => {
						if (op.insert.image) {
							// emo表情
							sendText += `#${op.attributes.alt};`
						} else (
							// 文字
							sendText += op.insert
						)
					})
					// 去除最后的换行符
					sendText = sendText.trim();
					if (!sendText && this.atUserIds.length == 0) {
						return uni.showToast({
							title: "不能发送空白信息",
							icon: "none"
						});
					}
					let receiptText = this.isReceipt ? "【回执消息】" : "";
					let atText = this.createAtText();
					let msgInfo = {
						tmpId: this.generateId(),
						content: receiptText + sendText + atText,
						atUserIds: this.atUserIds,
						receipt: this.isReceipt,
						type: this.$enums.MESSAGE_TYPE.TEXT
					}
					// 清空@成员和回执标记
					this.atUserIds = [];
					this.isReceipt = false;
					// 填充对方id
					this.fillTargetId(msgInfo, this.chat.targetId);
					// 防止发送期间用户切换会话导致串扰
					const chat = this.chat;
					// 回显消息
					let tmpMessage = this.buildTmpMessage(msgInfo);
					this.chatStore.insertMessage(tmpMessage, chat);
					this.moveChatToTop();
					this.sendMessageRequest(msgInfo).then((m) => {
						// 更新消息
						tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
						tmpMessage.id = m.id;
						tmpMessage.status = m.status;
						tmpMessage.content = m.content;
						this.chatStore.updateMessage(tmpMessage, chat);
					}).catch(() => {
						// 更新消息
						tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
						tmpMessage.status = this.$enums.MESSAGE_STATUS.FAILED;
						this.chatStore.updateMessage(tmpMessage, chat);
					})
				}
			})

		},
		createAtText() {
			let atText = "";
			this.atUserIds.forEach((id) => {
				if (id == -1) {
					atText += ` @全体成员`;
				} else {
					let member = this.groupMembers.find((m) => m.userId == id);
					if (member) {
						atText += ` @${member.showNickName}`;
					}
				}
			})
			return atText;
		},
		fillTargetId(msgInfo, targetId) {
			if (this.isGroup) {
				msgInfo.groupId = targetId;
			} else {
				msgInfo.recvId = targetId;
			}
		},
		scrollToBottom() {
			let size = this.messageSize;
			if (size > 0) {
				this.scrollToMsgIdx(size - 1);
			}
		},
		scrollToMsgIdx(idx) {
			// 如果scrollMsgIdx值没变化，滚动条不会移动
			if (idx == this.scrollMsgIdx && idx > 0) {
				this.$nextTick(() => {
					// 先滚动到上一条
					this.scrollMsgIdx = idx - 1;
					// 再滚动目标位置
					this.scrollToMsgIdx(idx);
				});
				return;
			}
			this.$nextTick(() => {
				this.scrollMsgIdx = idx;
			});
		},
		onShowEmoChatTab() {
			this.showRecord = false;
			this.switchChatTabBox('emo')
		},
		onShowToolsChatTab() {
			this.showRecord = false;
			this.switchChatTabBox('tools')
		},
		switchChatTabBox(chatTabBox) {
			if (this.chatTabBox != chatTabBox) {
				this.chatTabBox = chatTabBox;
				if (chatTabBox != 'tools' && this.$refs.fileUpload) {
					this.$refs.fileUpload.hide()
				}
				setTimeout(() => this.reCalChatMainHeight(), 30);
			}
		},
		selectEmoji(emoText) {
			let path = this.$emo.textToPath(emoText)
			// 先把键盘禁用了，否则会重新弹出键盘
			this.isReadOnly = true;
			this.isEmpty = false;
			this.$nextTick(() => {
				this.editorCtx.insertImage({
					src: path,
					alt: emoText,
					extClass: 'emoji-small',
					nowrap: true,
					complete: () => {
						this.isReadOnly = false;
						this.editorCtx.blur();
					}
				});
			})
		},
		onUploadImageBefore(file) {
			// 检查是否被封禁
			if (this.isBanned) {
				this.showBannedTip();
				return;
			}
			let data = {
				originUrl: file.path,
				thumbUrl: file.path
			}
			let msgInfo = {
				tmpId: this.generateId(),
				fileId: file.uid,
				sendId: this.mine.id,
				content: JSON.stringify(data),
				sendTime: new Date().getTime(),
				selfSend: true,
				type: this.$enums.MESSAGE_TYPE.IMAGE,
				readedCount: 0,
				status: this.$enums.MESSAGE_STATUS.SENDING
			}
			// 填充对方id
			this.fillTargetId(msgInfo, this.chat.targetId);
			// 插入消息
			this.chatStore.insertMessage(msgInfo, this.chat);
			// 会话置顶
			this.moveChatToTop();
			// 借助file对象保存
			file.msgInfo = msgInfo;
			file.chat = this.chat;
			// 更新图片宽高
			let chat = this.chat;
			this.getImageSize(file).then(size => {
				msgInfo = JSON.parse(JSON.stringify(msgInfo))
				data.width = size.width;
				data.height = size.height;
				msgInfo.content = JSON.stringify(data)
				this.chatStore.updateMessage(msgInfo, chat);
				this.scrollToBottom();
			})
			return true;
		},
		onUploadImageSuccess(file, res) {
			let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
			msgInfo.content = JSON.stringify(res.data);
			msgInfo.receipt = this.isReceipt
			this.sendMessageRequest(msgInfo).then((m) => {
				msgInfo.id = m.id;
				msgInfo.status = m.status;
				this.isReceipt = false;
				this.chatStore.updateMessage(msgInfo, file.chat);
			})
		},
		onUploadImageFail(file, err) {
			let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
			msgInfo.status = this.$enums.MESSAGE_STATUS.FAILED;
			this.chatStore.updateMessage(msgInfo, file.chat);
		},
		onUploadFileBefore(file) {
			// 检查是否被封禁
			if (this.isBanned) {
				this.showBannedTip();
				return;
			}
			let data = {
				name: file.name,
				size: file.size,
				url: file.path
			}
			let msgInfo = {
				tmpId: this.generateId(),
				sendId: this.mine.id,
				content: JSON.stringify(data),
				sendTime: new Date().getTime(),
				selfSend: true,
				type: this.$enums.MESSAGE_TYPE.FILE,
				readedCount: 0,
				status: this.$enums.MESSAGE_STATUS.SENDING
			}
			// 填充对方id
			this.fillTargetId(msgInfo, this.chat.targetId);
			// 插入消息
			this.chatStore.insertMessage(msgInfo, this.chat);
			// 会话置顶
			this.moveChatToTop();
			// 借助file对象保存
			file.msgInfo = msgInfo;
			file.chat = this.chat;
			return true;
		},
		onUploadFileSuccess(file, res) {
			let data = {
				name: file.name,
				size: file.size,
				url: res.data
			}
			let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
			msgInfo.content = JSON.stringify(data);
			msgInfo.receipt = this.isReceipt
			this.sendMessageRequest(msgInfo).then((m) => {
				msgInfo.id = m.id;
				msgInfo.status = m.status;
				this.isReceipt = false;
				this.chatStore.updateMessage(msgInfo, file.chat);
			})
		},
		onUploadFileFail(file, res) {
			let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
			msgInfo.status = this.$enums.MESSAGE_STATUS.FAILED;
			this.chatStore.updateMessage(msgInfo, file.chat);
		},
		onResendMessage(msgInfo) {
			if (msgInfo.type != this.$enums.MESSAGE_TYPE.TEXT) {
				uni.showToast({
					title: "该消息不支持自动重新发送，建议手动重新发送",
					icon: "none"
				})
				return;
			}
			// 防止发送期间用户切换会话导致串扰
			const chat = this.chat;
			// 删除旧消息
			this.chatStore.deleteMessage(msgInfo, chat);
			// 重新发送
			msgInfo.tmpId = this.generateId();
			let tmpMessage = this.buildTmpMessage(msgInfo);
			this.chatStore.insertMessage(tmpMessage, chat);
			this.moveChatToTop();
			this.sendMessageRequest(msgInfo).then(m => {
				// 更新消息
				tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
				tmpMessage.id = m.id;
				tmpMessage.status = m.status;
				tmpMessage.content = m.content;
				this.chatStore.updateMessage(tmpMessage, chat);
			}).catch(() => {
				// 更新消息
				tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
				tmpMessage.status = this.$enums.MESSAGE_STATUS.FAILED;
				this.chatStore.updateMessage(tmpMessage, chat);
			})
		},
		onDeleteMessage(msgInfo) {
			uni.showModal({
				title: '删除消息',
				content: '确认删除消息?',
				success: (res) => {
					if (!res.cancel) {
						this.chatStore.deleteMessage(msgInfo, this.chat);
						uni.showToast({
							title: "删除成功",
							icon: "none"
						})
					}
				}
			})
		},
		onRecallMessage(msgInfo) {
			uni.showModal({
				title: '撤回消息',
				content: '确认撤回消息?',
				success: (res) => {
					if (!res.cancel) {
						let url = `/message/${this.chat.type.toLowerCase()}/recall/${msgInfo.id}`
						this.$http({
							url: url,
							method: 'DELETE'
						}).then((m) => {
							m.selfSend = true;
							this.chatStore.recallMessage(m, this.chat);
						})
					}
				}
			})
		},
		onCopyMessage(msgInfo) {
			uni.setClipboardData({
				data: msgInfo.content,
				success: () => {
					uni.showToast({ title: '复制成功' });
				},
				fail: () => {
					uni.showToast({ title: '复制失败', icon: 'none' });
				}
			});
		},
		onDownloadFile(msgInfo) {
			let url = JSON.parse(msgInfo.content).url;
			uni.downloadFile({
				url: url,
				success(res) {
					if (res.statusCode === 200) {
						var filePath = encodeURI(res.tempFilePath);
						uni.openDocument({
							filePath: filePath,
							showMenu: true
						});
					}
				},
				fail(e) {
					uni.showToast({
						title: "文件下载失败",
						icon: "none"
					})
				}
			});
		},
		onClickToBottom() {
			this.scrollToBottom();
			// 有些设备滚到底部时会莫名触发滚动到顶部的事件
			// 所以这里延迟100s保证能准确设置底部标志
			setTimeout(() => {
				this.isInBottom = true;
				this.newMessageSize = 0;
			}, 100)
		},
		onScroll(e) {
			// 记录当前滚动条高度
			this.scrollViewHeight = e.detail.scrollHeight;
		},
		onScrollToTop() {
			if (this.showMinIdx > 0) {
				// #ifndef H5
				// 防止滚动条定格在顶部，不能一直往上滚，app和小程序采用scroll-into-view定位
				this.scrollToMsgIdx(this.showMinIdx);
				// #endif
				// #ifdef H5
				// 防止滚动条定格在顶部，不能一直往上滚，h5采用scroll-top定位
				if (uni.getSystemInfoSync().platform == 'ios') {
					this.holdingScrollBar(this.scrollViewHeight);
				}
				// #endif
				// 多展示20条信息
				this.showMinIdx = this.showMinIdx > 20 ? this.showMinIdx - 20 : 0;
			}
			// 清除底部标识
			this.isInBottom = false;
		},
		onScrollToBottom(e) {
			// 设置底部标识
			this.isInBottom = true;
			this.newMessageSize = 0;
		},
		holdingScrollBar(scrollViewHeight) {
			// 内容高度
			const query = uni.createSelectorQuery().in(this);
			setTimeout(() => {
				query.select('.chat-wrap').boundingClientRect();
				query.exec(data => {
					this.scrollTop = data[0].height - scrollViewHeight;
					if (this.scrollTop < 10) {
						// 未渲染完成，重试一次
						this.holdingScrollBar();
					} else {
						// 让页面再滚动一下，解决部分ios手机出现白屏问题
						const delays = [100, 300, 1000];
						delays.forEach(delay => setTimeout(() => this.scrollTop += 5, delay))
					}
				});
			}, 10)
		},
		onShowMore() {
			if (this.isGroup) {
				uni.navigateTo({
					url: "/pages/group/group-info?id=" + this.group.id
				})
			} else {
				uni.navigateTo({
					url: "/pages/common/user-info?id=" + this.userInfo.id
				})
			}
		},
		onTextInput(e) {
			this.isEmpty = e.detail.html == '<p><br></p>'
		},
		onEditorReady() {
			this.$nextTick(() => {
				const query = uni.createSelectorQuery().in(this);
				query.select('#editor').context((res) => {
					this.editorCtx = res.context
				}).exec()
			})
		},
		onEditorFocus(e) {
			this.isFocus = true;
			this.scrollToBottom()
			this.switchChatTabBox('none')

		},
		onEditorBlur(e) {
			this.isFocus = false;
		},
		onAudioStateChange(state, msgInfo) {
			const playingAudio = this.$refs['message' + msgInfo.id][0]
			if (state == 'PLAYING' && playingAudio != this.playingAudio) {
				// 停止之前的录音
				this.playingAudio && this.playingAudio.stopPlayAudio();
				// 记录当前正在播放的消息
				this.playingAudio = playingAudio;
			}
		},
		loadReaded(fid) {
			this.$http({
				url: `/message/private/maxReadedId?friendId=${fid}`,
				method: 'get'
			}).then((id) => {
				this.chatStore.readedMessage({
					friendId: fid,
					maxId: id
				});
			});
		},
		readedMessage() {
			if (this.unreadCount > 0) {
				let url = ""
				if (this.isGroup) {
					url = `/message/group/readed?groupId=${this.chat.targetId}`
				} else {
					url = `/message/private/readed?friendId=${this.chat.targetId}`
				}
				this.$http({
					url: url,
					method: 'PUT'
				}).then(() => {
				})
			}
			this.chatStore.resetUnreadCount(this.chat)
		},
		loadGroup(groupId) {
			this.$http({
				url: `/group/find/${groupId}`,
				method: 'GET'
			}).then((group) => {
				this.group = group;
				this.chatStore.updateChatFromGroup(group);
				this.groupStore.updateGroup(group);
				this.loadOrderCard(group);
			});

			this.$http({
				url: `/group/members/${groupId}`,
				method: 'GET'
			}).then((groupMembers) => {
				this.groupMembers = groupMembers;
			});
		},
		loadOrderCard(group) {
			const name = group.showGroupName || group.name;
			if (!name || name.indexOf('订单-') !== 0) {
				return;
			}
			const orderNo = name.replace('订单-', '');
			this.$http({
				url: `/order/group/detail?orderNo=${orderNo}`,
				method: 'GET'
			}).then((res) => {
				this.orderDetail = res;
				this.userHeadImage = res.wizardAvatar || '';
				this.userName = res.wizardName || '';
				this.wizardLevelText = res.wizardLevel ? `Lv${res.wizardLevel}向导` : '';
				if (res.status === '3') {
					this.popupOrderStatusText = '订单已完成';
				} else if (res.status === '2') {
					this.popupOrderStatusText = '订单服务中';
				} else {
					this.popupOrderStatusText = '订单未完成';
				}
				
				if(res.status === '3') {
					this.showInput = false;
					this.popupOrderStatusText = '订单已完成';
				}else if( res.status === '4'){
					this.showInput = false;
					this.popupOrderStatusText = '订单已取消';
				}else if( res.status === '5'){ 
					this.showInput = false;
					this.popupOrderStatusText = '订单已退款';
				}else{
					this.showInput = true;
				}


				if(res.status === '1'){
					this.showIcon = true;
				} else if(res.status === '2'){
					this.showIcon = false;
				}
			});
		},
		onRewardPrompt() {
			if (this.isOwnerOfOrder) {
				this.toggle('center');
			} else {
				uni.showToast({ title: '仅下单用户可打赏', icon: 'none' });
			}
		},
		loadRewardConfig() {
			this.$http({
				url: `/order/reward/config`,
				method: 'GET'
			}).then((list) => {
				if (Array.isArray(list) && list.length) {
					this.rewardAmounts = list;
					this.selectedAmount = list[0];
				}
			});
		},
		updateFriendInfo() {
			if (this.isFriend) {
				// store的数据不能直接修改，深拷贝一份store的数据
				let friend = JSON.parse(JSON.stringify(this.friend));
				friend.headImage = this.userInfo.headImageThumb;
				friend.nickName = this.userInfo.nickName;
				friend.showNickName = friend.remarkNickName ? friend.remarkNickName : friend.nickName;
				// 更新好友列表中的昵称和头像
				this.friendStore.updateFriend(friend);
				// 更新会话中的头像和昵称
				this.chatStore.updateChatFromFriend(friend);
			} else {
				this.chatStore.updateChatFromUser(this.userInfo);
			}
		},
		loadFriend(friendId) {
			// 获取好友用户信息
			this.$http({
				url: `/user/find/${friendId}`,
				method: 'GET'
			}).then((userInfo) => {
				this.userInfo = userInfo;
				this.updateFriendInfo();
			})
		},
		rpxTopx(rpx) {
			// rpx转换成px
			let info = uni.getSystemInfoSync()
			let px = info.windowWidth * rpx / 750;
			return Math.floor(rpx);
		},
		sendMessageRequest(msgInfo) {
			return new Promise((resolve, reject) => {
				// 请求入队列，防止请求"后发先至"，导致消息错序
				this.reqQueue.push({ msgInfo, resolve, reject });
				this.processReqQueue();
			})
		},
		processReqQueue() {
			if (this.reqQueue.length && !this.isSending) {
				this.isSending = true;
				const reqData = this.reqQueue.shift();
				this.$http({
					url: this.messageAction,
					method: 'post',
					data: reqData.msgInfo
				}).then((res) => {
					reqData.resolve(res)
				}).catch((e) => {
					reqData.reject(e)
				}).finally(() => {
					this.isSending = false;
					// 发送下一条请求
					this.processReqQueue();
				})
			}
		},
		reCalChatMainHeight() {
			let sysInfo = uni.getSystemInfoSync();
			let h = this.windowHeight;
			// 减去标题栏高度
			h -= 50;
			// 减去键盘高度
			if (this.isShowKeyBoard || this.chatTabBox != 'none') {
				// ios app的键盘高度不准，需要减去屏幕和窗口差
				// #ifdef APP-PLUS
				if (sysInfo.platform == 'ios') {
					h += this.screenHeight - this.windowHeight;
				}
				// #endif
				h -= this.keyboardHeight;
				this.scrollToBottom();
			}

			// APP需要减去状态栏高度
			// #ifdef APP-PLUS
			h -= sysInfo.statusBarHeight;
			// #endif
			this.chatMainHeight = h;
			// #ifndef APP
			// ios浏览器键盘把页面顶起后，页面长度不会变化，这里把页面拉到顶部适配一下
			if (uni.getSystemInfoSync().platform == 'ios') {
				// 不同手机需要的延时时间不一致，采用分段延时的方式处理
				const delays = [50, 100, 500];
				delays.forEach((delay) => {
					setTimeout(() => {
						uni.pageScrollTo({
							scrollTop: 0,
							duration: 10
						});
					}, delay);
				})
			}
			// #endif
		},
		listenKeyBoard() {
			// #ifdef H5	
			if (navigator.platform == "Win32") {
				// 电脑端不需要弹出键盘
				console.log("navigator.platform:", navigator.platform)
				return;
			}
			if (uni.getSystemInfoSync().platform == 'ios') {
				// 监听键盘高度，ios13以上开始支持
				if (window.visualViewport) {
					window.visualViewport.addEventListener('resize', this.resizeListener);
				} else {
					// ios h5实现键盘监听
					window.addEventListener('focusin', this.focusInListener);
					window.addEventListener('focusout', this.focusOutListener);
				}
			} else {
				// 安卓h5实现键盘监听
				window.addEventListener('resize', this.resizeListener);
			}
			// #endif
			// #ifndef H5
			// app实现键盘监听
			uni.onKeyboardHeightChange(this.keyBoardListener);
			// #endif
		},
		unListenKeyboard() {
			// #ifdef H5
			window.removeEventListener('focusin', this.focusInListener);
			window.removeEventListener('focusout', this.focusOutListener);
			window.removeEventListener('resize', this.resizeListener);
			if (window.visualViewport) {
				window.visualViewport.removeEventListener('resize', this.resizeListener);
			}
			// #endif
			// #ifndef H5
			uni.offKeyboardHeightChange(this.keyBoardListener);
			// #endif
		},
		keyBoardListener(res) {
			this.isShowKeyBoard = res.height > 0;
			if (this.isShowKeyBoard) {
				this.keyboardHeight = res.height; // 获取并保存键盘高度
			}
			setTimeout(() => this.reCalChatMainHeight(), 30);
		},
		resizeListener() {
			let keyboardHeight = this.initHeight - window.innerHeight;
			// 兼容部分ios浏览器
			if (window.visualViewport && uni.getSystemInfoSync().platform == 'ios') {
				keyboardHeight = this.initHeight - window.visualViewport.height;
			}
			let isShowKeyBoard = keyboardHeight > 150;
			if (isShowKeyBoard) {
				this.keyboardHeight = keyboardHeight;
			}
			if (this.isShowKeyBoard != isShowKeyBoard) {
				this.isShowKeyBoard = isShowKeyBoard;
				setTimeout(() => this.reCalChatMainHeight(), 30);
			}
		},
		focusInListener() {
			this.isShowKeyBoard = true;
			setTimeout(() => this.reCalChatMainHeight(), 30);
		},
		focusOutListener() {
			this.isShowKeyBoard = false;
			setTimeout(() => this.reCalChatMainHeight(), 30);
		},
		showBannedTip() {
			let msgInfo = {
				tmpId: this.generateId(),
				sendId: this.mine.id,
				sendTime: new Date().getTime(),
				type: this.$enums.MESSAGE_TYPE.TIP_TEXT
			}
			if (this.isPrivate) {
				msgInfo.recvId = this.mine.id
				msgInfo.content = "该用户已被管理员封禁,原因:" + this.userInfo.reason
			} else {
				msgInfo.groupId = this.group.id;
				msgInfo.content = "本群聊已被管理员封禁,原因:" + this.group.reason
			}
			this.chatStore.insertMessage(msgInfo, this.chat);
		},
		buildTmpMessage(msgInfo) {
			let message = JSON.parse(JSON.stringify(msgInfo));
			message.sendId = this.mine.id;
			message.sendTime = new Date().getTime();
			message.status = this.$enums.MESSAGE_STATUS.SENDING;
			message.selfSend = true;
			if (this.isGroup) {
				message.readedCount = 0;
			}
			return message;
		},
		getImageSize(file) {
			return new Promise((resolve) => {
				uni.getImageInfo({
					src: file.path,
					success: (res) => {
						resolve(res);
					},
					fail: (err) => {
						console.error('获取图片信息失败', err);
					}
				});
			});
		},
		generateId() {
			// 生成临时id 
			return String(new Date().getTime()) + String(Math.floor(Math.random() * 1000));
		},
		copyPhone(phone) {
			uni.makePhoneCall({
				phoneNumber: phone,
				success: function () {
					uni.showToast({
						title: '拨打电话成功！'
					});
				},
				fail: function () {
					uni.showToast({
						title: '拨打电话失败！'
					});
				}
			});
		},
	},
	computed: {
		mine() {
			return this.userStore.userInfo;
		},
		isFarePaid() {
			try {
				const orderNo = this.getOrderNo();
				if (!this.chat || !Array.isArray(this.chat.messages)) return false;
				for (let i = this.chat.messages.length - 1; i >= 0; i--) {
					const m = this.chat.messages[i];
					if (m.type === this.$enums.MESSAGE_TYPE.TAXI_FEE_REQUEST_CARD) {
						try {
							const data = JSON.parse(m.content);
							if (data.orderNo === orderNo && data.status === 'PAID') {
								return true;
							}
						} catch (e) { }
					}
				}
				return false;
			} catch (e) {
				return false;
			}
		},
		isWizardOfOrder() {
			try {
				return this.orderDetail && this.orderDetail.wizardUserId && this.mine && this.mine.id === this.orderDetail.wizardUserId;
			} catch (e) {
				return false;
			}
		},
		isOwnerOfOrder() {
			try {
				return this.orderDetail && this.orderDetail.userId && this.mine && this.mine.id === this.orderDetail.userId;
			} catch (e) {
				return false;
			}
		},
		isServiceStarted() {
			try {
				return this.orderDetail && this.orderDetail.status === '2';
			} catch (e) {
				return false;
			}
		},
		isOrderFinished() {
			try {
				return this.orderDetail && this.orderDetail.status === '3';
			} catch (e) {
				return false;
			}
		},
		friend() {
			return this.friendStore.findFriend(this.userInfo.id);
		},
		title() {
			if (!this.chat) {
				return "";
			}
			let title = this.chat.showName;
			if (this.isGroup) {
				let size = this.groupMembers.filter(m => !m.quit).length;
				title += `(${size})`;
			}
			return title;
		},
		messageAction() {
			return `/message/${this.chat.type.toLowerCase()}/send`;
		},
		messageSize() {
			if (!this.chat || !this.chat.messages) {
				return 0;
			}
			return this.chat.messages.length;
		},
		unreadCount() {
			if (!this.chat || !this.chat.unreadCount) {
				return 0;
			}
			return this.chat.unreadCount;
		},
		isBanned() {
			return (this.isPrivate && this.userInfo.isBanned) ||
				(this.isGroup && this.group.isBanned)
		},
		atUserItems() {
			let atUsers = [];
			this.atUserIds.forEach((id) => {
				if (id == -1) {
					atUsers.push({
						id: -1,
						showNickName: "全体成员"
					})
					return;
				}
				let member = this.groupMembers.find((m) => m.userId == id);
				if (member) {
					atUsers.push(member);
				}
			})
			return atUsers;
		},
		memberSize() {
			return this.groupMembers.filter(m => !m.quit).length;
		},
		isGroup() {
			return this.chat.type == 'GROUP';
		},
		isPrivate() {
			return this.chat.type == 'PRIVATE';
		},
		loading() {
			return this.chatStore.loading;
		}
	},
	watch: {
		messageSize: function (newSize, oldSize) {
			// 接收到新消息
			if (newSize > oldSize && oldSize > 0) {
				let lastMessage = this.chat.messages[newSize - 1];
				if (this.$msgType.isNormal(lastMessage.type)) {
					if (this.isInBottom || lastMessage.selfSend) {
						// 收到消息,则滚动至底部
						this.scrollToBottom();
					} else {
						// 若滚动条不在底部，说明用户正在翻历史消息，此时滚动条不能动，同时增加新消息提示
						this.newMessageSize++;
					}
				}
			}
		},
		unreadCount: {
			handler(newCount, oldCount) {
				if (newCount > 0) {
					// 消息已读
					this.readedMessage()
				}
			}
		},
		loading: {
			handler(newLoading, oldLoading) {
				// 断线重连后，需要更新一下已读状态
				if (!newLoading && this.isPrivate) {
					this.loadReaded(this.chat.targetId)
				}
			}
		}
	},
	onLoad(options) {
		// 聊天数据
		this.chat = this.chatStore.chats[options.chatIdx];
		// 初始状态只显示20条消息
		let size = this.messageSize;
		this.showMinIdx = size > 20 ? size - 20 : 0;
		// 消息已读
		this.readedMessage()
		// 加载好友或群聊信息
		if (this.isGroup) {
			this.loadGroup(this.chat.targetId);
		} else {
			this.loadFriend(this.chat.targetId);
			this.loadReaded(this.chat.targetId)
		}
		// 激活当前会话
		this.chatStore.activeChat(options.chatIdx);
		// 复位回执消息
		this.isReceipt = false;
		// 清空底部标志
		this.isInBottom = true;
		this.newMessageSize = 0;
		// 监听键盘高度
		this.listenKeyBoard();
		// 计算聊天窗口高度
		this.windowHeight = uni.getSystemInfoSync().windowHeight;
		this.screenHeight = uni.getSystemInfoSync().screenHeight;
		this.reCalChatMainHeight();
		this.$nextTick(() => {
			// 上面获取的windowHeight可能不准，重新计算一次聊天窗口高度
			this.windowHeight = uni.getSystemInfoSync().windowHeight;
			this.reCalChatMainHeight();
			this.scrollToBottom();
			// #ifdef H5
			this.initHeight = window.innerHeight;
			// 兼容ios的h5:禁止页面滚动
			const chatBox = document.getElementById('chatBox')
			chatBox.addEventListener('touchmove', e => {
				e.preventDefault()
			}, { passive: false });
			// #endif
		});
		this.loadRewardConfig();
	},
	onUnload() {
		this.unListenKeyboard();
	}
}
</script>

<style lang="scss">
.chat-box {
	$icon-color: rgba(0, 0, 0, 0.88);
	position: relative;
	background-color: #fafafa;

	.header {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 60rpx;
		padding: 5px;
		background-color: #fafafa;
		line-height: 50px;
		font-size: $im-font-size-large;
		box-shadow: $im-box-shadow-lighter;
		z-index: 1;

		.btn-side {
			position: absolute;
			line-height: 60rpx;
			cursor: pointer;

			&.right {
				right: 30rpx;
			}
		}
	}

	.chat-main-box {
		// #ifndef APP-PLUS
		top: $im-nav-bar-height;
		// #endif
		// #ifdef APP-PLUS
		top: calc($im-nav-bar-height + var(--status-bar-height));
		// #endif
		position: fixed;
		width: 100%;
		display: flex;
		flex-direction: column;
		z-index: 2;
		background: #fff;

		.chat-message {
			flex: 1;
			padding: 0;
			overflow: hidden;
			position: relative;
			background-color: white;

			.scroll-box {
				height: 100%;
			}

			.scroll-to-bottom {
				position: absolute;
				right: 30rpx;
				bottom: 30rpx;
				font-size: $im-font-size;
				color: $im-color-primary;
				font-weight: 600;
				background: white;
				padding: 10rpx 30rpx;
				border-radius: 25rpx;
				box-shadow: $im-box-shadow-dark;
			}
		}

		.chat-at-bar {
			display: flex;
			align-items: center;
			padding: 0 10rpx;

			.icon-at {
				font-size: $im-font-size-larger;
				color: $im-color-primary;
				font-weight: bold;
			}

			.chat-at-scroll-box {
				flex: 1;
				width: 80%;

				.chat-at-items {
					display: flex;
					align-items: center;
					height: 70rpx;

					.chat-at-item {
						padding: 0 3rpx;
					}
				}
			}

		}


		.send-bar {
			display: flex;
			align-items: center;
			padding: 10rpx;
			border-top: $im-border solid 1px;
			background-color: $im-bg;
			min-height: 80rpx;
			padding-bottom: 14rpx;

			.iconfont {
				font-size: 60rpx;
				margin: 0 10rpx;
				color: $icon-color;
			}

			.chat-record {
				flex: 1;
			}

			.send-text {
				flex: 1;
				overflow: auto;
				padding: 14rpx 20rpx;
				background-color: #fff;
				border-radius: 8rpx;
				font-size: $im-font-size;
				box-sizing: border-box;
				margin: 0 10rpx;
				position: relative;

				.send-text-area {
					width: 100%;
					height: 100%;
					min-height: 40rpx;
					max-height: 200rpx;
					font-size: 30rpx;
				}
			}

			.btn-send {
				margin: 5rpx;
			}
		}
	}

	.chat-tab-bar {
		position: fixed;
		bottom: 0;
		background-color: $im-bg;

		.chat-tools {
			padding: 40rpx;
			box-sizing: border-box;

			.chat-tools-list {
				display: flex;
				flex-wrap: wrap;
				align-content: center;

				.chat-tools-item {
					width: 25%;
					padding: 16rpx;
					box-sizing: border-box;
					display: flex;
					flex-direction: column;
					align-items: center;

					.tool-icon {
						padding: 26rpx;
						font-size: 54rpx;
						border-radius: 20%;
						background-color: white;
						color: $icon-color;

						&:active {
							background-color: $im-bg-active;
						}
					}

					.tool-name {
						height: 60rpx;
						line-height: 60rpx;
						font-size: 28rpx;
					}
				}
			}
		}

		.chat-emotion {
			padding: 40rpx;
			box-sizing: border-box;

			.emotion-item-list {
				display: flex;
				flex-wrap: wrap;
				justify-content: space-between;
				align-content: center;

				.emotion-item {
					text-align: center;
					cursor: pointer;
					padding: 5px;
				}
			}
		}

	}
}


.chat-main-card {
	position: fixed;
	top: 20rpx;
	right: 0;
	left: 0;
	width: 688rpx;
	// height: 367rpx;
	padding-bottom: 20rpx;
	background: #FFFFFF;
	box-shadow: 0rpx 0rpx 10rpx 0rpx rgba(17, 17, 17, 0.19);
	border-radius: 20rpx;
	margin: 0 auto;
	z-index: 100;
}


.chat-order-info {
	width: 100%;
	padding: 30rpx;
	// display: flex;
	flex-direction: row;
	justify-content: center;
	align-items: center;
	flex-wrap: wrap;
}

.chat-order-info-item {
	// width: 300rpx;
	font-size: 28rpx;
	padding: 10rpx;
	color: #333333;
	word-break: break-all;
}

.chat-contact-phone {
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-around;
	// margin-top: 40rpx;
}

.chat-contact-phone-item {
	width: 160rpx;
	height: 60rpx;
	background: #333333;
	border-radius: 30rpx;
	// padding: 10rpx;
	color: #fff;
	line-height: 60rpx;
	text-align: center;
}

.popup-header {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	text-align: center;
	padding: 30rpx 0;
}

.user-avatar {
	width: 126rpx;
	height: 126rpx;
	border-radius: 20rpx;
	margin-bottom: 20rpx;
}

.user-name {
	font-size: 30rpx;
	color: #333;
	margin-bottom: 10rpx;
	font-weight: bold;
}

.user-level {
	font-size: 20rpx;
	color: #999;
	background-color: #EAEAEA;
	padding: 5rpx 15rpx;
	border-radius: 15rpx;
	display: flex;
	align-items: center;
}

.level-icon {
	width: 22rpx;
	height: 22rpx;
	margin-right: 10rpx;
}

.popup-content {
	width: 472rpx;
	height: 694rpx;
}

.popup-order {
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
}

.popup-order-status {
	font-size: 28rpx;
	background: #333;
	border-radius: 35rpx 0rpx 35rpx 0rpx;
	width: 220rpx;
	height: 80rpx;
	line-height: 80rpx;
	color: #fff;
	text-align: center;
}

.popup-close {
	width: 40rpx;
	height: 40rpx;
	margin-right: 30rpx;
}

.close-icon {
	width: 40rpx;
	height: 40rpx;
}

.reward-options {
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
	justify-content: flex-start;
	align-items: center;
	margin-left: 30rpx;
}

.reward-option {
	width: 120rpx;
	height: 60rpx;
	line-height: 60rpx;
	margin: 10rpx;
	color: #333;
	text-align: center;
	border-radius: 30rpx;
	gap: 15rpx;
	border: 1px solid #333;
	font-size: 28rpx;
	font-weight: bold;
}

.btn-reward {
	width: 240rpx;
	height: 70rpx;
	line-height: 70rpx;
	margin-top: 40rpx;
	color: #fff;
	background-color: #333;
	border-radius: 40rpx;
}

.reward-option.active {
	background-color: #FDEEEF;
	border-color: #F7BEC1;
}

.simple-popup {
	width: 600rpx;
	background: #fff;
	border-radius: 20rpx;
	padding: 30rpx;
}

.popup-title {
	font-size: 30rpx;
	color: #333;
	margin-bottom: 20rpx;
	text-align: center;
}

.popup-input {
	width: 100%;
	height: 80rpx;
	border: 1rpx solid #ddd;
	border-radius: 12rpx;
	padding: 0 20rpx;
	font-size: 28rpx;
	margin-bottom: 20rpx;
}

.popup-actions {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.btn-cancel,
.btn-ok {
	width: 45%;
	height: 80rpx;
	border-radius: 40rpx;
	border: none;
	font-size: 30rpx;
}

.btn-cancel {
	background: #eee;
	color: #333;
}

.btn-ok {
	background: #333;
	color: #fff;
}

.toggle-order-card {
	position: fixed;
	top: 20rpx;
	right: 30rpx;
	z-index: 101;
	background-color: #333;
	color: white;
	padding: 10rpx 20rpx;
	border-radius: 20rpx;
	font-size: 24rpx;
}
</style>
