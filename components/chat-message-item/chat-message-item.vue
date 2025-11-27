<template>
	<view class="chat-message-item">
		<view class="message-tip" v-if="msgInfo.type == $enums.MESSAGE_TYPE.TIP_TEXT">
			{{ msgInfo.content }}
		</view>


		<view class="message-tip" v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.TIP_TIME">
			{{ $date.toTimeText(msgInfo.sendTime) }}
		</view>
		<view v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.ORDER_CARD">
			<MessageOrderCard :msgInfo="msgInfo" @dial="dialPhone" />
		</view>
		<view v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.REWARD_PROMPT_CARD">
			<MessageRewardPromptCard :msgInfo="msgInfo" v-if="isOwnerOfOrder" :isOwnerOfOrder="isOwnerOfOrder"
				@reward="$emit('reward', msgInfo)" />
		</view>
		<view v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.ORDER_MODIFY_CARD">
			<MessageOrderModifyCard :msgInfo="msgInfo" @approve="onApproveModify" @reject="onRejectModify" />
		</view>
		<view v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.INSURANCE_CARD">
			<MessageInsuranceCard v-if="isOwnerOfOrder" :msgInfo="msgInfo" />
		</view>
		<view v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.TAXI_FEE_REQUEST_CARD">
			<MessageTaxiFeeCard :msgInfo="msgInfo" :isOwnerOfOrder="isOwnerOfOrder" @payTaxiFee="$emit('payTaxiFee', JSON.parse(msgInfo.content))" @rejectTaxiFee="$emit('rejectTaxiFee', JSON.parse(msgInfo.content))" />
		</view>
		<view v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.EXTEND_SERVICE_CARD">
			<MessageExtendServiceCard :msgInfo="msgInfo" :isOwnerOfOrder="isOwnerOfOrder" @payExtendService="$emit('payExtendService', JSON.parse(msgInfo.content))" />
		</view>
		<view class="message-normal" v-else-if="isNormal" :class="{ 'message-mine': msgInfo.selfSend }">
            <head-image class="avatar" @longpress.prevent="$emit('longPressHead')" :id="msgInfo.sendId" :url="headImage"
                :name="showName" size="small"></head-image>
            <view class="content">
              <view class="bottom">
                <view class="message-content-wrapper">
                  <MessageText v-if="msgInfo.type == $enums.MESSAGE_TYPE.TEXT" v-bind="contentProps"
                    @select="onSelectMenu" />
                  <MessageImage v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.IMAGE" v-bind="contentProps"
                    @select="onSelectMenu" @preview="onShowFullImage" />
                  <MessageFile v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.FILE" v-bind="contentProps"
                    @select="onSelectMenu" />
                  <MessageAudio v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.AUDIO" v-bind="contentProps"
                    @play="onPlayAudio" />
                  <MessageAction v-else-if="$msgType.isAction(msgInfo.type)" v-bind="contentProps"
                    @call="$emit('call')" />
                  <MessageLocation v-else-if="msgInfo.type == $enums.MESSAGE_TYPE.LOCATION" v-bind="contentProps" />
                  <view v-if="sending && isTextMessage" class="sending">
                    <loading :size="40" icon-color="#656adf" :mask="false"></loading>
                  </view>
                  <view v-else-if="sendFail" @click="onSendFail"
                    class="send-fail iconfont icon-warning-circle-fill"></view>
                </view>
					<view class="message-status" v-if="!isAction && msgInfo.selfSend && !msgInfo.groupId">
						<text class="chat-readed" v-if="msgInfo.status == $enums.MESSAGE_STATUS.READED">已读</text>
						<text class="chat-unread" v-else>未读</text>
					</view>
					<view class="chat-receipt" v-if="msgInfo.receipt" @click="onShowReadedBox">
						<text v-if="msgInfo.receiptOk" class="tool-icon iconfont icon-ok"></text>
						<text v-else>{{ msgInfo.readedCount }}人已读</text>
					</view>
				</view>
			</view>
		</view>
		<chat-group-readed ref="chatGroupReaded" :groupMembers="groupMembers" :msgInfo="msgInfo"></chat-group-readed>
	</view>
</template>

<script>
import MessageText from '@/components/chat-message-item/MessageText.vue'
import MessageImage from '@/components/chat-message-item/MessageImage.vue'
import MessageFile from '@/components/chat-message-item/MessageFile.vue'
import MessageAudio from '@/components/chat-message-item/MessageAudio.vue'
import MessageAction from '@/components/chat-message-item/MessageAction.vue'
import MessageOrderCard from '@/components/chat-message-item/MessageOrderCard.vue'
import MessageOrderModifyCard from '@/components/chat-message-item/MessageOrderModifyCard.vue'
import MessageInsuranceCard from '@/components/chat-message-item/MessageInsuranceCard.vue'
import MessageRewardPromptCard from '@/components/chat-message-item/MessageRewardPromptCard.vue'
import MessageLocation from '@/components/chat-message-item/MessageLocation.vue'
import MessageTaxiFeeCard from '@/components/chat-message-item/MessageTaxiFeeCard.vue'
import MessageExtendServiceCard from '@/components/chat-message-item/MessageExtendServiceCard.vue'

export default {
	name: "chat-message-item",
	props: {
		headImage: {
			type: String,
			required: true
		},
		showName: {
			type: String,
			required: true
		},
		msgInfo: {
			type: Object,
			required: true
		},
		groupMembers: {
			type: Array
		},
		isOwnerOfOrder: {
			type: Boolean,
			default: false
		},
		orderDetail: {
			type: Object,
			default: () => ({})
		},
	},
	components: {
		MessageText,
		MessageImage,
		MessageFile,
		MessageAudio,
		MessageAction,
		MessageOrderCard,
		MessageOrderModifyCard,
		MessageInsuranceCard,
	    MessageRewardPromptCard,
    MessageLocation,
    MessageTaxiFeeCard,
    MessageExtendServiceCard
	},

	data() {
		return {
			audioPlayState: 'STOP',
			innerAudioContext: null,
			menu: {
				show: false,
				style: ""
			}
		}
	},
	methods: {
    

		onSendFail() {
			this.$emit("resend", this.msgInfo);
		},
		dialPhone(phone) {
			uni.makePhoneCall({ phoneNumber: phone })
		},
		onApproveModify(modifyId) {
			if (!modifyId) {
				return
			}
			this.$http({
				url: `/order/modify/audit`,
				method: 'POST',
				data: { modifyId, auditStatus: '1' }
			}).then(() => {
				uni.showToast({ title: '已确认修改', icon: 'success' })
			})
		},
		onRejectModify(modifyId) {
			if (!modifyId) {
				return
			}
			this.$http({
				url: `/order/modify/audit`,
				method: 'POST',
				data: { modifyId, auditStatus: '2' }
			}).then(() => {
				uni.showToast({ title: '已拒绝修改', icon: 'success' })
			})
		},
		onPlayAudio() {
			// 初始化音频播放器
			if (!this.innerAudioContext) {
				this.innerAudioContext = uni.createInnerAudioContext();
				let url = this.contentData.url;
				this.innerAudioContext.src = url;
				this.innerAudioContext.onEnded((e) => {
					console.log('停止')
					this.audioPlayState = "STOP"
					this.emit();
				})
				this.innerAudioContext.onError((e) => {
					this.audioPlayState = "STOP"
					console.log("播放音频出错");
					console.log(e)
					this.emit();
				});
			}
			if (this.audioPlayState == 'STOP') {
				this.innerAudioContext.play();
				this.audioPlayState = "PLAYING";
			} else if (this.audioPlayState == 'PLAYING') {
				this.innerAudioContext.pause();
				this.audioPlayState = "PAUSE"
			} else if (this.audioPlayState == 'PAUSE') {
				this.innerAudioContext.play();
				this.audioPlayState = "PLAYING"
			}
			this.emit();
		},
		onSelectMenu(item) {
			this.$emit(item.key.toLowerCase(), this.msgInfo);
			this.menu.show = false;
		},
		onShowFullImage() {
			let imageUrl = this.contentData.originUrl;
			uni.previewImage({
				urls: [imageUrl]
			})
		},
		onShowReadedBox() {
			this.$refs.chatGroupReaded.open();
		},
		emit() {
			this.$emit("audioStateChange", this.audioPlayState, this.msgInfo);
		},
		stopPlayAudio() {
			if (this.innerAudioContext) {
				this.innerAudioContext.stop();
				this.innerAudioContext = null;
				this.audioPlayState = "STOP"
			}
		},
	},
	computed: {
		sending() {
			return this.msgInfo.status == this.$enums.MESSAGE_STATUS.SENDING;
		},
		sendFail() {
			return this.msgInfo.status == this.$enums.MESSAGE_STATUS.FAILED;
		},
		contentData() {
			return JSON.parse(this.msgInfo.content)
		},
		fileSize() {
			let size = this.contentData.size;
			if (size > 1024 * 1024) {
				return Math.round(size / 1024 / 1024) + "M";
			}
			if (size > 1024) {
				return Math.round(size / 1024) + "KB";
			}
			return size + "B";
		},
		menuItems() {
			let items = [];
			if (this.msgInfo.type == this.$enums.MESSAGE_TYPE.TEXT) {
				items.push({
					key: 'COPY',
					name: '复制',
					icon: 'bars'
				});
			}
			if (this.msgInfo.selfSend && this.msgInfo.id > 0) {
				items.push({
					key: 'RECALL',
					name: '撤回',
					icon: 'refreshempty'
				});
			}
			items.push({
				key: 'DELETE',
				name: '删除',
				icon: 'trash',
				color: '#e64e4e'
			});
			if (this.msgInfo.type == this.$enums.MESSAGE_TYPE.FILE) {
				items.push({
					key: 'DOWNLOAD',
					name: '下载并打开',
					icon: 'download'
				});
			}
			return items;
		},
		isTextMessage() {
			return this.msgInfo.type == this.$enums.MESSAGE_TYPE.TEXT
		},
		isAction() {
			return this.$msgType.isAction(this.msgInfo.type);
		},
		isNormal() {
			const type = this.msgInfo.type;
			return this.$msgType.isNormal(type) || this.$msgType.isAction(type)
		},
		nodesText() {
			let color = this.msgInfo.selfSend ? 'white' : '';
			let text = this.$str.html2Escape(this.msgInfo.content)
			text = this.$url.replaceURLWithHTMLLinks(text, color)
			return this.$emo.transform(text, 'emoji-normal')
		},
		imageStyle() {
			console.log(uni.getSystemInfo())
			let maxSize = uni.getSystemInfoSync().windowWidth * 0.6;
			let minSize = uni.getSystemInfoSync().windowWidth * 0.2;
			let width = this.contentData.width;
			let height = this.contentData.height;
			if (width && height) {
				let ratio = Math.min(width, height) / Math.max(width, height);
				let w = Math.max(width > height ? maxSize : ratio * maxSize, minSize);
				let h = Math.max(width > height ? ratio * maxSize : maxSize, minSize);
				return `width: ${w}px;height:${h}px;`
			} else {
				// 兼容历史版本，历史数据没有记录宽高
				return `max-width: ${maxSize}px;min-width:100px;max-height: ${maxSize}px;min-height:100px;`
			}
		},
		contentComponent() {
			const t = this.msgInfo.type
			if (t == this.$enums.MESSAGE_TYPE.TEXT) return 'MessageText'
			if (t == this.$enums.MESSAGE_TYPE.IMAGE) return 'MessageImage'
			if (t == this.$enums.MESSAGE_TYPE.FILE) return 'MessageFile'
			if (t == this.$enums.MESSAGE_TYPE.AUDIO) return 'MessageAudio'
			if (t == this.$enums.MESSAGE_TYPE.ACT_RT_VOICE) return 'MessageAction'
			if (t == this.$enums.MESSAGE_TYPE.ACT_RT_VIDEO) return 'MessageAction'
			if (t == this.$enums.MESSAGE_TYPE.ORDER_CARD) return 'MessageOrderCard'
			if (t == this.$enums.MESSAGE_TYPE.ORDER_MODIFY_CARD) return 'MessageOrderModifyCard'
			return null
		},
		mine() {
			return this.userStore.userInfo;
		},
		isWizardOfOrder() {
			try {
				return this.orderDetail && this.orderDetail.wizardUserId && this.mine && this.mine.id === this.orderDetail.wizardUserId;
			} catch (e) {
				return false;
			}
		},
		contentProps() {
			const t = this.msgInfo.type
			if (t == this.$enums.MESSAGE_TYPE.TEXT) {
				return {
					menuItems: this.menuItems,
					nodesText: this.nodesText,
					msgInfo: this.msgInfo,
					isMine: this.msgInfo.selfSend
				}
			}
			if (t == this.$enums.MESSAGE_TYPE.IMAGE) {
				return {
					menuItems: this.menuItems,
					contentData: this.contentData,
					imageStyle: this.imageStyle,
					sending: this.sending,
					isMine: this.msgInfo.selfSend
				}
			}
			if (t == this.$enums.MESSAGE_TYPE.FILE) {
				return {
					menuItems: this.menuItems,
					contentData: this.contentData,
					fileSize: this.fileSize,
					sending: this.sending,
					isMine: this.msgInfo.selfSend
				}
			}
			if (t == this.$enums.MESSAGE_TYPE.AUDIO) {
				return {
					menuItems: this.menuItems,
					contentData: this.contentData,
					audioPlayState: this.audioPlayState,
					isMine: this.msgInfo.selfSend
				}
			}
			if (t == this.$enums.MESSAGE_TYPE.ACT_RT_VOICE || t == this.$enums.MESSAGE_TYPE.ACT_RT_VIDEO) {
				return { menuItems: this.menuItems, msgInfo: this.msgInfo, isMine: this.msgInfo.selfSend }
			}
			if (t == this.$enums.MESSAGE_TYPE.ORDER_CARD) {
				return { contentData: this.contentData }
			}
      if (t == this.$enums.MESSAGE_TYPE.ORDER_MODIFY_CARD) {
        return { contentData: this.contentData }
      }
      if (t == this.$enums.MESSAGE_TYPE.LOCATION) {
        return { content: this.msgInfo.content, isMine: this.msgInfo.selfSend }
      }
      return {}
    }
  }
}
</script>

<style scoped lang="scss">
.chat-message-item {
	padding: 2rpx 20rpx;

	.message-tip {
		line-height: 60rpx;
		text-align: center;
		color: $im-text-color-lighter;
		font-size: $im-font-size-smaller-extra;
		padding: 10rpx;
	}

	.reward-prompt-card {
		background: #FFFFFF;
		box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
		border-radius: 20rpx;
		padding: 20rpx;
		display: flex;
		align-items: center;
	}

	.reward-avatar {
		width: 80rpx;
		height: 80rpx;
		border-radius: 10rpx;
		margin-right: 20rpx;
	}

	.reward-info {
		display: flex;
		flex-direction: column;
		gap: 10rpx;
	}

	.reward-title {
		font-size: 28rpx;
		color: #333;
		font-weight: 600;
	}

	.reward-wizard {
		font-size: 24rpx;
		color: #666;
	}

	.reward-btn {
		width: 200rpx;
		height: 60rpx;
		line-height: 60rpx;
		background: #333;
		color: #fff;
		border-radius: 30rpx;
	}

	.message-normal {
		position: relative;
		margin-bottom: 22rpx;
		padding-left: 110rpx;
		min-height: 80rpx;

		.avatar {
			position: absolute;
			top: 0;
			left: 0;
		}

		.content {
			text-align: left;

			.top {
				width: 100%;
				display: flex;
				flex-wrap: nowrap;
				color: $im-text-color-lighter;
				font-size: $im-font-size-smaller;
				line-height: $im-font-size-smaller;
				height: $im-font-size-smaller;
				text-align: center;
			}

			.bottom {
				display: inline-block;
				// padding-right: 80rpx;
				margin-top: 5rpx;

				.message-content-wrapper {
					position: relative;
					display: flex;
					align-items: center;

					.sending {
						position: relative;
						margin: 0 6rpx;

						.icon-loading {
							color: $im-color-primary;
						}
					}

					.send-fail {
						color: #e60c0c;
						font-size: 50rpx;
						margin: 0 5rpx;
					}

					:deep(.message-text) {
						position: relative;
						line-height: 1.6;
						margin-top: 10rpx;
						padding: 16rpx 24rpx;
						background-color: $im-bg;
						border-radius: 20rpx;
						color: $im-text-color;
						font-size: $im-font-size;
						text-align: left;
						display: block;
						word-break: break-word;
						white-space: pre-line;

						&:after {
							content: "";
							position: absolute;
							left: -20rpx;
							top: 26rpx;
							width: 6rpx;
							height: 6rpx;
							border-style: solid dashed dashed;
							border-color: $im-bg transparent transparent;
							overflow: hidden;
							border-width: 18rpx;
						}

						:deep(.order-card) {
							width: 520rpx;
							background: #FFFFFF;
							box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
							border-radius: 20rpx;
							padding: 20rpx;

							.order-info {
								display: flex;
								flex-wrap: wrap;
								justify-content: space-between;

								.order-info-item {
									width: 48%;
									word-break: break-all;
									font-size: 28rpx;
									padding: 10rpx 0;
									color: #333333;
								}
							}

							.order-contact {
								display: flex;
								flex-direction: row;
								align-items: center;
								justify-content: space-around;
								margin-top: 20rpx;

								.order-contact-item {
									width: 160rpx;
									height: 60rpx;
									background: #333333;
									border-radius: 30rpx;
									color: #fff;
									line-height: 60rpx;
									text-align: center;
								}
							}
						}
					}

					:deep(.message-image) {
						display: flex;
						flex-wrap: nowrap;
						flex-direction: row;
						align-items: center;

						.image-box {
							position: relative;

							.send-image {
								cursor: pointer;
								border-radius: 10rpx;
								background: $im-bg;
								border: 6rpx solid $im-color-primary-light-5;
							}
						}

						.send-fail {
							color: $im-color-danger;
							font-size: $im-font-size;
							cursor: pointer;
							margin: 0 20px;
						}
					}

					:deep(.message-file) {
						display: flex;
						flex-wrap: nowrap;
						flex-direction: row;
						align-items: center;
						cursor: pointer;

						.file-box {
							position: relative;
							display: flex;
							flex-wrap: nowrap;
							align-items: center;
							min-height: 60px;
							border-radius: 4px;
							padding: 10px 15px;
							box-shadow: $im-box-shadow-dark;

							.file-info {
								flex: 1;
								height: 100%;
								text-align: left;
								font-size: 14px;
								width: 300rpx;

								.file-name {
									font-weight: 600;
									margin-bottom: 15px;
									word-break: break-all;
								}
							}

							.file-icon {
								font-size: 80rpx;
								color: #d42e07;
							}
						}

						.send-fail {
							color: #e60c0c;
							font-size: 50rpx;
							cursor: pointer;
							margin: 0 20rpx;
						}
					}

					:deep(.message-audio) {
						display: flex;
						align-items: center;

						.chat-audio-text {
							padding-right: 8px;
						}

						.icon-voice-play {
							font-size: 18px;
							padding-right: 8px;
						}
					}

					.order-card {
						width: 520rpx;
						background: #FFFFFF;
						box-shadow: 0 0 10rpx rgba(17, 17, 17, 0.19);
						border-radius: 20rpx;
						padding: 20rpx;

						.order-info {
							display: flex;
							flex-wrap: wrap;
							justify-content: space-between;

							.order-info-item {
								width: 48%;
								font-size: 28rpx;
								padding: 10rpx 0;
								color: #333333;
								word-break: break-all;

							}
						}

						.order-contact {
							display: flex;
							flex-direction: row;
							align-items: center;
							justify-content: space-around;
							margin-top: 20rpx;

							.order-contact-item {
								width: 160rpx;
								height: 60rpx;
								background: #333333;
								border-radius: 30rpx;
								color: #fff;
								line-height: 60rpx;
								text-align: center;
							}
						}
					}
				}

				:deep(.chat-realtime) {
					display: flex;
					align-items: center;

					.iconfont {
						font-size: 20px;
						padding-right: 8px;
					}
				}

				.message-status {
					line-height: $im-font-size-smaller-extra;
					font-size: $im-font-size-smaller-extra;
					padding-top: 2rpx;

					.chat-readed {
						display: block;
						padding-top: 2rpx;
						color: $im-text-color-lighter;
					}

					.chat-unread {
						color: $im-color-danger;
					}
				}

				.chat-receipt {
					font-size: $im-font-size-smaller;
					color: $im-text-color-lighter;
					font-weight: 600;

					.icon-ok {
						font-size: 20px;
						color: $im-color-success;
					}
				}
			}
		}

		&.message-mine {
			text-align: right;
			padding-left: 0;
			padding-right: 110rpx;

			.avatar {
				left: auto;
				right: 0;
			}

			.content {
				text-align: right;

				.bottom {
					// padding-left: 80rpx;
					padding-right: 0;

					.message-content-wrapper {
						flex-direction: row-reverse;
					}

					:deep(.message-text) {
						margin-left: 10px;
						background-color: $im-color-primary-light-2;
						color: #fff;

						&:after {
							left: auto;
							right: -9px;
							border-top-color: $im-color-primary-light-2;
						}
					}

					:deep(.message-audio) {
						flex-direction: row-reverse;

						.chat-audio-text {
							padding-right: 0;
							padding-left: 8px;
						}

						.icon-voice-play {
							transform: rotateY(180deg);
						}
					}

					:deep(.chat-realtime) {
						display: flex;
						flex-direction: row-reverse;

						.iconfont {
							transform: rotateY(180deg);
						}
					}
				}
			}
		}
	}
}

.message-location {
	position: relative;
	margin-bottom: 22rpx;
	// padding-left: 110rpx;
	min-height: 80rpx;

	.location-header {
		display: flex;
		flex-direction: column;
		margin-bottom: 10rpx;

		.location-name {
			font-size: 30rpx;
			color: #333333;
			font-weight: bold;
		}

		.location-address {
			font-size: 24rpx;
			color: #666666;
		}
	}

	.location-map {
		width: 520rpx;
		height: 300rpx;
		background: #f0f0f0;
		border-radius: 20rpx;
		overflow: hidden;
	}

	.map-image {
		width: 100%;
		height: 100%;
		border-radius: 20rpx;
		cursor: pointer;
	}
}
</style>
