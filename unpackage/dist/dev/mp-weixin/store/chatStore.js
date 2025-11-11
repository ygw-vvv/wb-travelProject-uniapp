"use strict";
const common_vendor = require("../common/vendor.js");
const common_enums = require("../common/enums.js");
const store_friendStore = require("./friendStore.js");
const store_groupStore = require("./groupStore.js");
const store_userStore = require("./userStore.js");
let cacheChats = [];
const useChatStore = common_vendor.defineStore("chatStore", {
  state: () => {
    return {
      chats: [],
      privateMsgMaxId: 0,
      groupMsgMaxId: 0,
      loading: false
    };
  },
  actions: {
    initChats(chatsData) {
      cacheChats = [];
      this.chats = [];
      for (let chat of chatsData.chats) {
        chat.stored = false;
        cacheChats.push(JSON.parse(JSON.stringify(chat)));
        if (this.chats.length < 15) {
          this.chats.push(chat);
        }
      }
      this.privateMsgMaxId = chatsData.privateMsgMaxId || 0;
      this.groupMsgMaxId = chatsData.groupMsgMaxId || 0;
    },
    openChat(chatInfo) {
      let chats = this.curChats;
      let chat = null;
      for (let idx in chats) {
        if (chats[idx].type == chatInfo.type && chats[idx].targetId === chatInfo.targetId) {
          chat = chats[idx];
          this.moveTop(idx);
          break;
        }
      }
      if (chat == null) {
        chat = {
          targetId: chatInfo.targetId,
          type: chatInfo.type,
          showName: chatInfo.showName,
          headImage: chatInfo.headImage,
          isDnd: chatInfo.isDnd,
          lastContent: "",
          lastSendTime: (/* @__PURE__ */ new Date()).getTime(),
          unreadCount: 0,
          hotMinIdx: 0,
          readedMessageIdx: 0,
          messages: [],
          atMe: false,
          atAll: false,
          stored: false
        };
        chats.unshift(chat);
        this.saveToStorage();
      }
    },
    activeChat(idx) {
      let chats = this.curChats;
      if (idx >= 0) {
        chats[idx].unreadCount = 0;
      }
    },
    resetUnreadCount(chatInfo) {
      let chats = this.curChats;
      for (let idx in chats) {
        if (chats[idx].type == chatInfo.type && chats[idx].targetId == chatInfo.targetId) {
          chats[idx].unreadCount = 0;
          chats[idx].atMe = false;
          chats[idx].atAll = false;
          chats[idx].stored = false;
          this.saveToStorage();
        }
      }
    },
    readedMessage(pos) {
      let chat = this.findChatByFriend(pos.friendId);
      if (!chat)
        return;
      for (let idx = chat.readedMessageIdx; idx < chat.messages.length; idx++) {
        let m = chat.messages[idx];
        if (m.id && m.selfSend && m.status < common_enums.MESSAGE_STATUS.RECALL) {
          if (!pos.maxId || m.id <= pos.maxId) {
            m.status = common_enums.MESSAGE_STATUS.READED;
            chat.readedMessageIdx = idx;
            chat.stored = false;
          }
        }
      }
      if (!chat.stored) {
        this.saveToStorage();
      }
    },
    cleanMessage(idx) {
      let chat = this.curChats[idx];
      chat.lastContent = "";
      chat.hotMinIdx = 0;
      chat.unreadCount = 0;
      chat.atMe = false;
      chat.atAll = false;
      chat.stored = false;
      chat.messages = [];
      this.saveToStorage(true);
    },
    removeChat(idx) {
      let chats = this.curChats;
      chats[idx].delete = true;
      chats[idx].stored = false;
      this.saveToStorage();
    },
    removePrivateChat(userId) {
      let chats = this.curChats;
      for (let idx in chats) {
        if (chats[idx].type == "PRIVATE" && chats[idx].targetId == userId) {
          this.removeChat(idx);
        }
      }
    },
    removeGroupChat(groupId) {
      let chats = this.curChats;
      for (let idx in chats) {
        if (chats[idx].type == "GROUP" && chats[idx].targetId == groupId) {
          this.removeChat(idx);
        }
      }
    },
    moveTop(idx) {
      if (this.loading) {
        return;
      }
      let chats = this.curChats;
      if (idx > 0) {
        let chat = chats[idx];
        chats.splice(idx, 1);
        chats.unshift(chat);
        chat.lastSendTime = (/* @__PURE__ */ new Date()).getTime();
        chat.stored = false;
        this.saveToStorage();
      }
    },
    insertMessage(msgInfo, chatInfo) {
      let type = chatInfo.type;
      if (msgInfo.id && type == "PRIVATE" && msgInfo.id > this.privateMsgMaxId) {
        this.privateMsgMaxId = msgInfo.id;
      }
      if (msgInfo.id && type == "GROUP" && msgInfo.id > this.groupMsgMaxId) {
        this.groupMsgMaxId = msgInfo.id;
      }
      let chat = this.findChat(chatInfo);
      let message = this.findMessage(chat, msgInfo);
      if (message) {
        common_vendor.index.__f__("log", "at store/chatStore.js:168", "message:", message);
        Object.assign(message, msgInfo);
        chat.stored = false;
        this.saveToStorage();
        return;
      }
      if (msgInfo.type == common_enums.MESSAGE_TYPE.IMAGE) {
        chat.lastContent = "[图片]";
      } else if (msgInfo.type == common_enums.MESSAGE_TYPE.FILE) {
        chat.lastContent = "[文件]";
      } else if (msgInfo.type == common_enums.MESSAGE_TYPE.AUDIO) {
        chat.lastContent = "[语音]";
      } else if (msgInfo.type == common_enums.MESSAGE_TYPE.ACT_RT_VOICE) {
        chat.lastContent = "[语音通话]";
      } else if (msgInfo.type == common_enums.MESSAGE_TYPE.ACT_RT_VIDEO) {
        chat.lastContent = "[视频通话]";
      } else if (msgInfo.type == common_enums.MESSAGE_TYPE.TEXT || msgInfo.type == common_enums.MESSAGE_TYPE.RECALL || msgInfo.type == common_enums.MESSAGE_TYPE.TIP_TEXT) {
        chat.lastContent = msgInfo.content;
      }
      chat.lastSendTime = msgInfo.sendTime;
      chat.sendNickName = msgInfo.sendNickName;
      if (!msgInfo.selfSend && msgInfo.status != common_enums.MESSAGE_STATUS.READED && msgInfo.status != common_enums.MESSAGE_STATUS.RECALL && msgInfo.type != common_enums.MESSAGE_TYPE.TIP_TEXT) {
        chat.unreadCount++;
      }
      if (!msgInfo.selfSend && chat.type == "GROUP" && msgInfo.atUserIds && msgInfo.status != common_enums.MESSAGE_STATUS.READED) {
        const userStore = store_userStore.useUserStore();
        let userId = userStore.userInfo.id;
        if (msgInfo.atUserIds.indexOf(userId) >= 0) {
          chat.atMe = true;
        }
        if (msgInfo.atUserIds.indexOf(-1) >= 0) {
          chat.atAll = true;
        }
      }
      if (!chat.lastTimeTip || chat.lastTimeTip < msgInfo.sendTime - 600 * 1e3) {
        chat.messages.push({
          sendTime: msgInfo.sendTime,
          type: common_enums.MESSAGE_TYPE.TIP_TIME
        });
        chat.lastTimeTip = msgInfo.sendTime;
      }
      chat.messages.push(msgInfo);
      chat.stored = false;
      this.saveToStorage();
    },
    updateMessage(msgInfo, chatInfo) {
      let chat = this.findChat(chatInfo);
      let message = this.findMessage(chat, msgInfo);
      if (message) {
        Object.assign(message, msgInfo);
        chat.stored = false;
        this.saveToStorage();
      }
    },
    deleteMessage(msgInfo, chatInfo) {
      let isColdMessage = false;
      let chat = this.findChat(chatInfo);
      let delIdx = -1;
      for (let idx in chat.messages) {
        if (chat.messages[idx].id && chat.messages[idx].id == msgInfo.id) {
          delIdx = idx;
          break;
        }
        if (chat.messages[idx].tmpId && chat.messages[idx].tmpId == msgInfo.tmpId) {
          delIdx = idx;
          break;
        }
      }
      if (delIdx >= 0) {
        chat.messages.splice(delIdx, 1);
        if (delIdx < chat.hotMinIdx) {
          isColdMessage = true;
          chat.hotMinIdx--;
        }
        if (delIdx < chat.readedMessageIdx) {
          chat.readedMessageIdx--;
        }
        chat.stored = false;
        this.saveToStorage(isColdMessage);
      }
    },
    recallMessage(msgInfo, chatInfo) {
      let chat = this.findChat(chatInfo);
      if (!chat)
        return;
      let isColdMessage = false;
      let id = msgInfo.content;
      let name = msgInfo.selfSend ? "你" : chat.type == "PRIVATE" ? "对方" : msgInfo.sendNickName;
      for (let idx in chat.messages) {
        let m = chat.messages[idx];
        if (m.id && m.id == id) {
          m.status = common_enums.MESSAGE_STATUS.RECALL;
          m.content = name + "撤回了一条消息";
          m.type = common_enums.MESSAGE_TYPE.TIP_TEXT;
          chat.lastContent = m.content;
          chat.lastSendTime = msgInfo.sendTime;
          chat.sendNickName = "";
          if (!msgInfo.selfSend && msgInfo.status != common_enums.MESSAGE_STATUS.READED) {
            chat.unreadCount++;
          }
          isColdMessage = idx < chat.hotMinIdx;
        }
        if (m.quoteMessage && m.quoteMessage.id == msgInfo.id) {
          m.quoteMessage.content = "引用内容已撤回";
          m.quoteMessage.status = common_enums.MESSAGE_STATUS.RECALL;
          m.quoteMessage.type = common_enums.MESSAGE_TYPE.TIP_TEXT;
        }
      }
      chat.stored = false;
      this.saveToStorage(isColdMessage);
    },
    updateChatFromFriend(friend) {
      let chat = this.findChatByFriend(friend.id);
      if (chat && (chat.headImage != friend.headImage || chat.showName != friend.nickName)) {
        chat.headImage = friend.headImage;
        chat.showName = friend.nickName;
        chat.stored = false;
        this.saveToStorage();
      }
    },
    updateChatFromUser(user) {
      let chat = this.findChatByFriend(user.id);
      if (chat && (chat.headImage != user.headImageThumb || chat.showName != user.nickName)) {
        chat.headImage = user.headImageThumb;
        chat.showName = user.nickName;
        chat.stored = false;
        this.saveToStorage();
      }
    },
    updateChatFromGroup(group) {
      let chat = this.findChatByGroup(group.id);
      if (chat && (chat.headImage != group.headImageThumb || chat.showName != group.showGroupName)) {
        chat.headImage = group.headImageThumb;
        chat.showName = group.showGroupName;
        chat.stored = false;
        this.saveToStorage();
      }
    },
    setLoading(loading) {
      this.loading = loading;
    },
    setDnd(chatInfo, isDnd) {
      let chat = this.findChat(chatInfo);
      if (chat) {
        chat.isDnd = isDnd;
      }
    },
    refreshChats() {
      let chats = cacheChats || this.chats;
      const friendStore = store_friendStore.useFriendStore();
      const groupStore = store_groupStore.useGroupStore();
      chats.forEach((chat) => {
        if (chat.type == "PRIVATE") {
          let friend = friendStore.findFriend(chat.targetId);
          if (friend) {
            chat.isDnd = friend.isDnd;
          }
        } else if (chat.type == "GROUP") {
          let group = groupStore.findGroup(chat.targetId);
          if (group) {
            chat.isDnd = group.isDnd;
          }
        }
      });
      chats.sort((chat1, chat2) => chat2.lastSendTime - chat1.lastSendTime);
      this.fliterMessage(chats, 5e3, 1e3);
      chats.forEach((chat) => {
        if (!chat.hotMinIdx || chat.hotMinIdx != chat.messages.length) {
          chat.hotMinIdx = chat.messages.length;
          chat.stored = false;
        }
      });
      this.chats = chats;
      cacheChats = null;
      this.saveToStorage(true);
    },
    fliterMessage(chats, maxTotalSize, maxPerChatSize) {
      let remainTotalSize = 0;
      chats.forEach((chat) => {
        if (chat.messages.length > maxPerChatSize) {
          let idx = chat.messages.length - maxPerChatSize;
          chat.messages = chat.messages.slice(idx);
        }
        remainTotalSize += chat.messages.length;
      });
      if (remainTotalSize > maxTotalSize) {
        this.fliterMessage(chats, maxTotalSize, maxPerChatSize / 2);
      }
    },
    saveToStorage(withColdMessage) {
      if (this.loading) {
        return;
      }
      const userStore = store_userStore.useUserStore();
      let userId = userStore.userInfo.id;
      let key = "chats-app-" + userId;
      let chatKeys = [];
      this.chats.forEach((chat) => {
        let chatKey = `${key}-${chat.type}-${chat.targetId}`;
        if (!chat.stored) {
          if (chat.delete) {
            common_vendor.index.removeStorageSync(chatKey);
          } else {
            if (withColdMessage) {
              let coldChat = Object.assign({}, chat);
              coldChat.messages = chat.messages.slice(0, chat.hotMinIdx);
              common_vendor.index.setStorageSync(chatKey, coldChat);
            }
            let hotKey = chatKey + "-hot";
            let hotChat = Object.assign({}, chat);
            hotChat.messages = chat.messages.slice(chat.hotMinIdx);
            common_vendor.index.setStorageSync(hotKey, hotChat);
          }
          chat.stored = true;
        }
        if (!chat.delete) {
          chatKeys.push(chatKey);
        }
      });
      let chatsData = {
        privateMsgMaxId: this.privateMsgMaxId,
        groupMsgMaxId: this.groupMsgMaxId,
        chatKeys
      };
      common_vendor.index.setStorageSync(key, chatsData);
      this.chats = this.chats.filter((chat) => !chat.delete);
    },
    clear(state) {
      cacheChats = [];
      this.chats = [];
      this.privateMsgMaxId = 0;
      this.groupMsgMaxId = 0;
      this.loadingPrivateMsg = false;
      this.loadingGroupMsg = false;
    },
    loadChat() {
      return new Promise((resolve, reject) => {
        let userStore = store_userStore.useUserStore();
        let userId = userStore.userInfo.id;
        let chatsData = common_vendor.index.getStorageSync("chats-app-" + userId);
        if (chatsData) {
          if (chatsData.chatKeys) {
            chatsData.chats = [];
            chatsData.chatKeys.forEach((key) => {
              let coldChat = common_vendor.index.getStorageSync(key);
              let hotChat = common_vendor.index.getStorageSync(key + "-hot");
              if (!coldChat && !hotChat) {
                return;
              }
              hotChat && hotChat.messages.forEach((msg) => {
                if (msg.status == common_enums.MESSAGE_STATUS.SENDING) {
                  msg.status = common_enums.MESSAGE_STATUS.FAILED;
                }
              });
              let chat = Object.assign({}, coldChat, hotChat);
              if (hotChat && coldChat) {
                chat.messages = coldChat.messages.concat(hotChat.messages);
              }
              chat.readedMessageIdx = chat.readedMessageIdx || 0;
              chatsData.chats.push(chat);
            });
          }
          this.initChats(chatsData);
        }
        resolve();
      });
    }
  },
  getters: {
    curChats: (state) => {
      if (cacheChats && state.loading) {
        return cacheChats;
      }
      return state.chats;
    },
    findChatIdx: (state) => (chat) => {
      let chats = state.curChats;
      for (let idx in chats) {
        if (chats[idx].type == chat.type && chats[idx].targetId === chat.targetId) {
          chat = state.chats[idx];
          return idx;
        }
      }
    },
    findChat: (state) => (chat) => {
      let chats = state.curChats;
      let idx = state.findChatIdx(chat);
      return chats[idx];
    },
    findChatByFriend: (state) => (fid) => {
      return state.curChats.find((chat) => chat.type == "PRIVATE" && chat.targetId == fid);
    },
    findChatByGroup: (state) => (gid) => {
      return state.curChats.find((chat) => chat.type == "GROUP" && chat.targetId == gid);
    },
    findMessage: (state) => (chat, msgInfo) => {
      if (!chat) {
        return null;
      }
      if (msgInfo.id) {
        for (let idx = chat.messages.length - 1; idx >= 0; idx--) {
          let m = chat.messages[idx];
          if (m.id && msgInfo.id == m.id) {
            return m;
          }
          if (m.id && m.id < msgInfo.id) {
            break;
          }
        }
      }
      if (msgInfo.selfSend && msgInfo.tmpId) {
        for (let idx = chat.messages.length - 1; idx >= 0; idx--) {
          let m = chat.messages[idx];
          if (!m.selfSend || !m.tmpId) {
            continue;
          }
          if (msgInfo.tmpId == m.tmpId) {
            return m;
          }
          if (m.tmpId && m.tmpId < msgInfo.tmpId) {
            break;
          }
        }
      }
      return null;
    }
  }
});
exports.useChatStore = useChatStore;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/chatStore.js.map
