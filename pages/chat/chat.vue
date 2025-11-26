<!-- pages/chat/chat.vue -->
<template>
	<view class="tab-page">
		<view v-if="loading" class="chat-loading">
			<loading :size="50" :mask="false">
				<view>消息接收中...</view>
			</loading>
		</view>
		<view v-else-if="initializing" class="chat-loading">
			<loading :size="50" :mask="false">
				<view>正在初始化...</view>
			</loading>
		</view>
		
		<view class="chat-tip" v-if="!initializing && !loading && filteredChats.length == 0">
			<view class="tip-icon">
				<text class="iconfont icon-chat"></text>
			</view>
			<view class="tip-title">还没有聊天</view>
			<view class="tip-content">添加好友或创建群聊，开始精彩的对话吧</view>
		</view>
		<scroll-view class="scroll-bar" v-else scroll-with-animation="true" scroll-y="true">
			<view v-for="(chat, index) in filteredChats" :key="index">
				<long-press-menu v-if="isShowChat(chat)" :items="menu.items" @select="onSelectMenu($event, getRealIndex(chat))">
					<chat-item :chat="chat" :index="index" :active="menu.chatIdx == getRealIndex(chat)"></chat-item>
				</long-press-menu>
			</view>
		</scroll-view>
	</view>
</template>

<script>
export default {
	props: {
		chatType: {
			type: String,
			default: 'all' // all, system, private, group
		},
		searchText: {
			type: String,
			default: ""
		}
	},
	data() {
		return {
			menu: {
				show: false,
				style: "",
				chatIdx: -1,
				isTouchMove: false,
				items: [{
						key: 'DELETE',
						name: '删除该聊天',
						icon: 'trash',
						color: '#e64e4e'
					},
					{
						key: 'TOP',
						name: '置顶该聊天',
						icon: 'arrow-up'
					}
				]
			}
		}
	},
	methods: {
		onSelectMenu(item, chatIdx) {
			switch (item.key) {
				case 'DELETE':
					this.removeChat(chatIdx);
					break;
				case 'TOP':
					this.moveToTop(chatIdx);
					break;
				default:
					break;
			}
			this.menu.show = false;
		},
		removeChat(chatIdx) {
			this.chatStore.removeChat(chatIdx);
		},
		moveToTop(chatIdx) {
			this.chatStore.moveTop(chatIdx);
		},
		isShowChat(chat) {
			if (chat.delete) {
				return false;
			}

			// 根据 chatType 过滤消息（使用现有chat.type: 'PRIVATE' | 'GROUP'）
			let typeMatch = true;
			switch(this.chatType) {
				case 'system': // 系统消息不在此页面展示
					typeMatch = false;
					break;
				case 'private': // 仅展示私聊
					typeMatch = chat.type === 'PRIVATE';
					break;
				case 'customer': // 兼容旧值，等同于private
					typeMatch = chat.type === 'PRIVATE';
					break;
				case 'group': // 仅展示群聊
					typeMatch = chat.type === 'GROUP';
					break;
				case 'all':
				default:
					typeMatch = chat.type === 'PRIVATE' || chat.type === 'GROUP';
			}

			// 根据搜索文本过滤
			const searchMatch = !this.searchText ||
				(chat.showName && chat.showName.includes(this.searchText)) ||
				(chat.lastContent && chat.lastContent.includes(this.searchText));

			return typeMatch && searchMatch;
		},
		getRealIndex(chat) {
			return this.chatStore.chats.findIndex(c => c.id === chat.id);
		},
		refreshUnreadBadge() {
			if (this.unreadCount > 0) {
				uni.setTabBarBadge({
					index: 2,
					text: this.unreadCount + ""
				})
			} else {
				uni.removeTabBarBadge({
					index: 2,
					complete: () => {}
				})
			}
		}
	},
	computed: {
		// 过滤聊天列表
		filteredChats() {
			return this.chatStore.chats.filter(chat => {
				if (chat.delete) {
					return false;
				}
				switch(this.chatType) {
					case 'system':
						return false; // 系统消息独立页面展示
					case 'private':
						return chat.type === 'PRIVATE';
					case 'customer': // 兼容旧值
						return chat.type === 'PRIVATE';
					case 'group':
						return chat.type === 'GROUP';
					case 'all':
					default:
						return chat.type === 'PRIVATE' || chat.type === 'GROUP';
				}
			});
		},
		unreadCount() {
			let count = 0;
			this.chatStore.chats.forEach(chat => {
				if (!chat.isDnd && !chat.delete) {
					// 根据类型计算未读数
					switch(this.chatType) {
						case 'system':
							break; // 不在此页面统计系统消息
						case 'private':
							if (chat.type === 'PRIVATE') count += chat.unreadCount;
							break;
						case 'customer': // 兼容旧值
							if (chat.type === 'PRIVATE') count += chat.unreadCount;
							break;
						case 'group':
							if (chat.type === 'GROUP') count += chat.unreadCount;
							break;
						case 'all':
						default:
							if (chat.type === 'PRIVATE' || chat.type === 'GROUP') count += chat.unreadCount;
					}
				}
			})
			return count;
		},
		loading() {
			return this.chatStore.loading;
		},
		initializing() {
			return !this.configStore.appInit;
		}
	},
	watch: {
		unreadCount(newCount, oldCount) {
			this.refreshUnreadBadge();
		}
	},
	onShow() {
		this.refreshUnreadBadge();
	}
}
</script>

<style lang="scss">
.tab-page {
	position: relative;
	display: flex;
	flex-direction: column;
	min-height: 300rpx !important; /* 设置最小高度确保可见 */
	top: 0;
}

.chat-tip {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 40rpx;
	text-align: center;
	width: 80%;
	
	.tip-icon {
		width: 120rpx;
		height: 120rpx;
		background: linear-gradient(135deg, #f8f9fa, #e9ecef);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 40rpx;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
		border: 1rpx solid #eee;
		
		.iconfont {
			font-size: 60rpx;
			color: #999;
		}
	}

	.tip-title {
		font-size: 36rpx;
		color: #333;
		font-weight: 500;
		margin-bottom: 20rpx;
	}

	.tip-content {
		font-size: 28rpx;
		color: #999;
		line-height: 1.6;
		margin-bottom: 50rpx;
	}
}

.chat-loading {
	display: block;
	width: 100%;
	height: 120rpx;
	background: white;
	color: #999;

	.loading-box {
		position: relative;
	}
}

.scroll-bar {
	flex: 1;
	min-height: 200rpx;
}
</style>