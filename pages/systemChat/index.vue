<!-- pages/systemChat/index.vue -->
<template>
    <view class="tab-page system-message">
        <view class="system-message-tip" v-if="filteredMessages.length === 0">
            <view class="tip-icon">
                <text class="iconfont icon-system-message"></text>
            </view>
            <view class="tip-title">暂无系统消息</view>
            <view class="tip-content">系统重要通知会在这里显示</view>
        </view>
        <scroll-view class="scroll-bar" v-else scroll-with-animation="true" scroll-y="true">
            <view v-for="(message, index) in filteredMessages" :key="index">
                <view class="system-message-item">
                    <view class="message-avatar">
                        <image class="avatar" :src="message.avatar" mode="aspectFill"></image>
                    </view>
                    <view class="message-content">
                        <view class="message-header">
                            <view class="message-title">{{ message.title }}</view>
                            <view class="message-time">{{ message.time }}</view>
                        </view>
                        <view class="message-body">
                            <text class="message-text">{{ message.content }}</text>
                            <text class="unread-count" v-if="message.unreadCount > 0">{{ message.unreadCount > 99 ?
                                '99+' : message.unreadCount }}</text>
                        </view>
                    </view>
                </view>
            </view>
        </scroll-view>
    </view>
</template>

<script>
export default {
    props: {
        searchText: {
            type: String,
            default: ""
        }
    },
    data() {
        return {
            // 模拟系统消息数据
            messages: [
                {
                    id: 1,
                    title: "账号安全小助手",
                    content: "新设备登录提醒",
                    time: "10:30",
                    avatar: "/static/avatar/system.png",
                    unreadCount: 2,
                    showName: "账号安全小助手"
                },
                {
                    id: 2,
                    title: "系统通知",
                    content: "系统将于今晚00:00-02:00进行维护",
                    time: "昨天",
                    avatar: "/static/avatar/system.png",
                    unreadCount: 0,
                    showName: "系统通知"
                },
                {
                    id: 3,
                    title: "新功能上线",
                    content: "我们新增了群聊功能，快来体验吧！",
                    time: "前天",
                    avatar: "/static/avatar/system.png",
                    unreadCount: 0,
                    showName: "新功能上线"
                },
                {
                    id: 4,
                    title: "安全提醒",
                    content: "请定期修改密码，保障账户安全",
                    time: "05-15",
                    avatar: "/static/avatar/system.png",
                    unreadCount: 0,
                    showName: "安全提醒"
                }
            ]
        }
    },
    computed: {
        // 过滤系统消息
        filteredMessages() {
            if (!this.searchText) {
                return this.messages;
            }
            return this.messages.filter(message =>
                message.showName.includes(this.searchText) ||
                message.content.includes(this.searchText)
            );
        }
    },
    methods: {
        removeMessage(messageIndex) {
            this.messages.splice(messageIndex, 1);
        },
        markAsRead(messageIndex) {
            this.messages[messageIndex].unreadCount = 0;
        }
    }
}
</script>

<style lang="scss" scoped>
.system-message {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    top: 0;

    .system-message-tip {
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

    .scroll-bar {
        flex: 1;
        height: 100%;
    }

    .system-message-item {
        display: flex;
        flex-direction: row;
        padding: 20rpx 30rpx;
        border-bottom: 1rpx solid #eee;
        background-color: #fff;
        position: relative;

        .message-avatar {
            margin-right: 20rpx;

            .avatar {
                width: 80rpx;
                height: 80rpx;
                border-radius: 50%;
            }
        }

        .message-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 5rpx 0;
            margin-left: 10rpx;

            .message-header {
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 10rpx;

                .message-title {
                    font-size: 32rpx;
                    color: #333;
                    font-weight: 500;
                }

                .message-time {
                    font-size: 24rpx;
                    color: #999;
                }
            }

            .message-body {
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: center;

                .message-text {
                    font-size: 20rpx;
                    color: #666;
                    flex: 1;
                    lines: 1;
                    text-overflow: ellipsis;
                    overflow: hidden;
                }

                .unread-count {
                    background-color: #007AFF;
                    color: white;
                    font-size: 20rpx;
                    width: 36rpx;
                    height: 36rpx;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            }
        }
    }
}
</style>