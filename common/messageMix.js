export default {
    methods: {
        refreshUnreadBadge() {
            if (this.unreadCount > 0) {
                uni.setTabBarBadge({
                    index: 2,
                    text: this.unreadCount + ""
                })
            } else {
                uni.removeTabBarBadge({
                    index: 2,
                    complete: () => {
                    }
                })
            }
        },
    },
    computed: {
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