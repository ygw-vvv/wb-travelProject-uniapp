"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../.env.js");
const _sfc_main = {
  data() {
    return {
      chat: {},
      userInfo: {},
      group: {},
      groupMembers: [],
      isReceipt: false,
      // 是否回执消息
      scrollMsgIdx: 0,
      // 滚动条定位为到哪条消息
      chatTabBox: "none",
      showRecord: false,
      chatMainHeight: 800,
      // 聊天窗口高度
      keyboardHeight: 290,
      // 键盘高度
      screenHeight: 1e3,
      // 屏幕高度
      windowHeight: 1e3,
      // 窗口高度
      initHeight: 1e3,
      // h5初始高度
      atUserIds: [],
      showMinIdx: 0,
      // 下标小于showMinIdx的消息不显示，否则可能很卡
      reqQueue: [],
      // 请求队列
      isSending: false,
      // 是否正在发送请求
      isShowKeyBoard: false,
      // 键盘是否正在弹起 
      editorCtx: null,
      // 编辑器上下文
      isEmpty: true,
      // 编辑器是否为空
      isFocus: false,
      // 编辑器是否焦点
      isReadOnly: false,
      // 编辑器是否只读
      playingAudio: null,
      // 当前正在播放的录音消息
      isInBottom: true,
      // 滚动条是否在底部
      newMessageSize: 0,
      // 滚动条不在底部时新的消息数量
      scrollTop: 0,
      // 用于ios h5定位滚动条
      scrollViewHeight: 0
      // 滚动条总长度
    };
  },
  methods: {
    onRecorderInput() {
      this.showRecord = true;
      this.switchChatTabBox("none");
    },
    onKeyboardInput() {
      this.showRecord = false;
      this.switchChatTabBox("none");
    },
    onSendRecord(data) {
      if (this.isBanned) {
        this.showBannedTip();
        return;
      }
      let msgInfo = {
        tmpId: this.generateId(),
        content: JSON.stringify(data),
        type: this.$enums.MESSAGE_TYPE.AUDIO,
        receipt: this.isReceipt
      };
      this.fillTargetId(msgInfo, this.chat.targetId);
      const chat = this.chat;
      let tmpMessage = this.buildTmpMessage(msgInfo);
      this.chatStore.insertMessage(tmpMessage, chat);
      this.moveChatToTop();
      this.sendMessageRequest(msgInfo).then((m) => {
        tmpMessage.id = m.id;
        tmpMessage.status = m.status;
        this.chatStore.updateMessage(tmpMessage, chat);
        this.moveChatToTop();
        this.scrollToBottom();
        this.isReceipt = false;
      });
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
      common_vendor.index.navigateTo({
        url: `/pages/chat/chat-private-video?mode=video&friend=${friendInfo}&isHost=true`
      });
    },
    onPriviteVoice() {
      const friendInfo = encodeURIComponent(JSON.stringify(this.friend));
      common_vendor.index.navigateTo({
        url: `/pages/chat/chat-private-video?mode=voice&friend=${friendInfo}&isHost=true`
      });
    },
    onGroupVideo() {
      let ids = [this.mine.id];
      this.$refs.selBox.init(ids, ids, []);
      this.$refs.selBox.open();
    },
    onInviteOk(ids) {
      if (ids.length < 2) {
        return;
      }
      let users = [];
      ids.forEach((id) => {
        let m = this.groupMembers.find((m2) => m2.userId == id);
        users.push({
          id: m.userId,
          nickName: m.showNickName,
          headImage: m.headImage,
          isCamera: false,
          isMicroPhone: true
        });
      });
      const groupId = this.group.id;
      const inviterId = this.mine.id;
      const userInfos = encodeURIComponent(JSON.stringify(users));
      common_vendor.index.navigateTo({
        url: `/pages/chat/chat-group-video?groupId=${groupId}&isHost=true
						&inviterId=${inviterId}&userInfos=${userInfos}`
      });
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
        return msgInfo.selfSend ? this.mine.headImageThumb : this.chat.headImage;
      }
    },
    showName(msgInfo) {
      if (this.isGroup) {
        let member = this.groupMembers.find((m) => m.userId == msgInfo.sendId);
        return member ? member.showNickName : "";
      } else {
        return msgInfo.selfSend ? this.mine.nickName : this.chat.showName;
      }
    },
    sendTextMessage() {
      this.editorCtx.getContents({
        success: (e) => {
          this.editorCtx.clear();
          if (this.isBanned) {
            this.showBannedTip();
            return;
          }
          let sendText = "";
          e.delta.ops.forEach((op) => {
            if (op.insert.image) {
              sendText += `#${op.attributes.alt};`;
            } else
              // 文字
              sendText += op.insert;
          });
          sendText = sendText.trim();
          if (!sendText && this.atUserIds.length == 0) {
            return common_vendor.index.showToast({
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
          };
          this.atUserIds = [];
          this.isReceipt = false;
          this.fillTargetId(msgInfo, this.chat.targetId);
          const chat = this.chat;
          let tmpMessage = this.buildTmpMessage(msgInfo);
          this.chatStore.insertMessage(tmpMessage, chat);
          this.moveChatToTop();
          this.sendMessageRequest(msgInfo).then((m) => {
            tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
            tmpMessage.id = m.id;
            tmpMessage.status = m.status;
            tmpMessage.content = m.content;
            this.chatStore.updateMessage(tmpMessage, chat);
          }).catch(() => {
            tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
            tmpMessage.status = this.$enums.MESSAGE_STATUS.FAILED;
            this.chatStore.updateMessage(tmpMessage, chat);
          });
        }
      });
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
      });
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
      if (idx == this.scrollMsgIdx && idx > 0) {
        this.$nextTick(() => {
          this.scrollMsgIdx = idx - 1;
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
      this.switchChatTabBox("emo");
    },
    onShowToolsChatTab() {
      this.showRecord = false;
      this.switchChatTabBox("tools");
    },
    switchChatTabBox(chatTabBox) {
      if (this.chatTabBox != chatTabBox) {
        this.chatTabBox = chatTabBox;
        if (chatTabBox != "tools" && this.$refs.fileUpload) {
          this.$refs.fileUpload.hide();
        }
        setTimeout(() => this.reCalChatMainHeight(), 30);
      }
    },
    selectEmoji(emoText) {
      let path = this.$emo.textToPath(emoText);
      this.isReadOnly = true;
      this.isEmpty = false;
      this.$nextTick(() => {
        this.editorCtx.insertImage({
          src: path,
          alt: emoText,
          extClass: "emoji-small",
          nowrap: true,
          complete: () => {
            this.isReadOnly = false;
            this.editorCtx.blur();
          }
        });
      });
    },
    onUploadImageBefore(file) {
      if (this.isBanned) {
        this.showBannedTip();
        return;
      }
      let data = {
        originUrl: file.path,
        thumbUrl: file.path
      };
      let msgInfo = {
        tmpId: this.generateId(),
        fileId: file.uid,
        sendId: this.mine.id,
        content: JSON.stringify(data),
        sendTime: (/* @__PURE__ */ new Date()).getTime(),
        selfSend: true,
        type: this.$enums.MESSAGE_TYPE.IMAGE,
        readedCount: 0,
        status: this.$enums.MESSAGE_STATUS.SENDING
      };
      this.fillTargetId(msgInfo, this.chat.targetId);
      this.chatStore.insertMessage(msgInfo, this.chat);
      this.moveChatToTop();
      file.msgInfo = msgInfo;
      file.chat = this.chat;
      let chat = this.chat;
      this.getImageSize(file).then((size) => {
        msgInfo = JSON.parse(JSON.stringify(msgInfo));
        data.width = size.width;
        data.height = size.height;
        msgInfo.content = JSON.stringify(data);
        this.chatStore.updateMessage(msgInfo, chat);
        this.scrollToBottom();
      });
      return true;
    },
    onUploadImageSuccess(file, res) {
      let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
      msgInfo.content = JSON.stringify(res.data);
      msgInfo.receipt = this.isReceipt;
      this.sendMessageRequest(msgInfo).then((m) => {
        msgInfo.id = m.id;
        msgInfo.status = m.status;
        this.isReceipt = false;
        this.chatStore.updateMessage(msgInfo, file.chat);
      });
    },
    onUploadImageFail(file, err) {
      let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
      msgInfo.status = this.$enums.MESSAGE_STATUS.FAILED;
      this.chatStore.updateMessage(msgInfo, file.chat);
    },
    onUploadFileBefore(file) {
      if (this.isBanned) {
        this.showBannedTip();
        return;
      }
      let data = {
        name: file.name,
        size: file.size,
        url: file.path
      };
      let msgInfo = {
        tmpId: this.generateId(),
        sendId: this.mine.id,
        content: JSON.stringify(data),
        sendTime: (/* @__PURE__ */ new Date()).getTime(),
        selfSend: true,
        type: this.$enums.MESSAGE_TYPE.FILE,
        readedCount: 0,
        status: this.$enums.MESSAGE_STATUS.SENDING
      };
      this.fillTargetId(msgInfo, this.chat.targetId);
      this.chatStore.insertMessage(msgInfo, this.chat);
      this.moveChatToTop();
      file.msgInfo = msgInfo;
      file.chat = this.chat;
      return true;
    },
    onUploadFileSuccess(file, res) {
      let data = {
        name: file.name,
        size: file.size,
        url: res.data
      };
      let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
      msgInfo.content = JSON.stringify(data);
      msgInfo.receipt = this.isReceipt;
      this.sendMessageRequest(msgInfo).then((m) => {
        msgInfo.id = m.id;
        msgInfo.status = m.status;
        this.isReceipt = false;
        this.chatStore.updateMessage(msgInfo, file.chat);
      });
    },
    onUploadFileFail(file, res) {
      let msgInfo = JSON.parse(JSON.stringify(file.msgInfo));
      msgInfo.status = this.$enums.MESSAGE_STATUS.FAILED;
      this.chatStore.updateMessage(msgInfo, file.chat);
    },
    onResendMessage(msgInfo) {
      if (msgInfo.type != this.$enums.MESSAGE_TYPE.TEXT) {
        common_vendor.index.showToast({
          title: "该消息不支持自动重新发送，建议手动重新发送",
          icon: "none"
        });
        return;
      }
      const chat = this.chat;
      this.chatStore.deleteMessage(msgInfo, chat);
      msgInfo.tmpId = this.generateId();
      let tmpMessage = this.buildTmpMessage(msgInfo);
      this.chatStore.insertMessage(tmpMessage, chat);
      this.moveChatToTop();
      this.sendMessageRequest(msgInfo).then((m) => {
        tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
        tmpMessage.id = m.id;
        tmpMessage.status = m.status;
        tmpMessage.content = m.content;
        this.chatStore.updateMessage(tmpMessage, chat);
      }).catch(() => {
        tmpMessage = JSON.parse(JSON.stringify(tmpMessage));
        tmpMessage.status = this.$enums.MESSAGE_STATUS.FAILED;
        this.chatStore.updateMessage(tmpMessage, chat);
      });
    },
    onDeleteMessage(msgInfo) {
      common_vendor.index.showModal({
        title: "删除消息",
        content: "确认删除消息?",
        success: (res) => {
          if (!res.cancel) {
            this.chatStore.deleteMessage(msgInfo, this.chat);
            common_vendor.index.showToast({
              title: "删除成功",
              icon: "none"
            });
          }
        }
      });
    },
    onRecallMessage(msgInfo) {
      common_vendor.index.showModal({
        title: "撤回消息",
        content: "确认撤回消息?",
        success: (res) => {
          if (!res.cancel) {
            let url = `/message/${this.chat.type.toLowerCase()}/recall/${msgInfo.id}`;
            this.$http({
              url,
              method: "DELETE"
            }).then((m) => {
              m.selfSend = true;
              this.chatStore.recallMessage(m, this.chat);
            });
          }
        }
      });
    },
    onCopyMessage(msgInfo) {
      common_vendor.index.setClipboardData({
        data: msgInfo.content,
        success: () => {
          common_vendor.index.showToast({ title: "复制成功" });
        },
        fail: () => {
          common_vendor.index.showToast({ title: "复制失败", icon: "none" });
        }
      });
    },
    onDownloadFile(msgInfo) {
      let url = JSON.parse(msgInfo.content).url;
      common_vendor.index.downloadFile({
        url,
        success(res) {
          if (res.statusCode === 200) {
            var filePath = encodeURI(res.tempFilePath);
            common_vendor.index.openDocument({
              filePath,
              showMenu: true
            });
          }
        },
        fail(e) {
          common_vendor.index.showToast({
            title: "文件下载失败",
            icon: "none"
          });
        }
      });
    },
    onClickToBottom() {
      this.scrollToBottom();
      setTimeout(() => {
        this.isInBottom = true;
        this.newMessageSize = 0;
      }, 100);
    },
    onScroll(e) {
      this.scrollViewHeight = e.detail.scrollHeight;
    },
    onScrollToTop() {
      if (this.showMinIdx > 0) {
        this.scrollToMsgIdx(this.showMinIdx);
        this.showMinIdx = this.showMinIdx > 20 ? this.showMinIdx - 20 : 0;
      }
      this.isInBottom = false;
    },
    onScrollToBottom(e) {
      this.isInBottom = true;
      this.newMessageSize = 0;
    },
    holdingScrollBar(scrollViewHeight) {
      const query = common_vendor.index.createSelectorQuery().in(this);
      setTimeout(() => {
        query.select(".chat-wrap").boundingClientRect();
        query.exec((data) => {
          this.scrollTop = data[0].height - scrollViewHeight;
          if (this.scrollTop < 10) {
            this.holdingScrollBar();
          } else {
            const delays = [100, 300, 1e3];
            delays.forEach((delay) => setTimeout(() => this.scrollTop += 5, delay));
          }
        });
      }, 10);
    },
    onShowMore() {
      if (this.isGroup) {
        common_vendor.index.navigateTo({
          url: "/pages/group/group-info?id=" + this.group.id
        });
      } else {
        common_vendor.index.navigateTo({
          url: "/pages/common/user-info?id=" + this.userInfo.id
        });
      }
    },
    onTextInput(e) {
      this.isEmpty = e.detail.html == "<p><br></p>";
    },
    onEditorReady() {
      this.$nextTick(() => {
        const query = common_vendor.index.createSelectorQuery().in(this);
        query.select("#editor").context((res) => {
          this.editorCtx = res.context;
        }).exec();
      });
    },
    onEditorFocus(e) {
      this.isFocus = true;
      this.scrollToBottom();
      this.switchChatTabBox("none");
    },
    onEditorBlur(e) {
      this.isFocus = false;
    },
    onAudioStateChange(state, msgInfo) {
      const playingAudio = this.$refs["message" + msgInfo.id][0];
      if (state == "PLAYING" && playingAudio != this.playingAudio) {
        this.playingAudio && this.playingAudio.stopPlayAudio();
        this.playingAudio = playingAudio;
      }
    },
    loadReaded(fid) {
      this.$http({
        url: `/message/private/maxReadedId?friendId=${fid}`,
        method: "get"
      }).then((id) => {
        this.chatStore.readedMessage({
          friendId: fid,
          maxId: id
        });
      });
    },
    readedMessage() {
      if (this.unreadCount > 0) {
        let url = "";
        if (this.isGroup) {
          url = `/message/group/readed?groupId=${this.chat.targetId}`;
        } else {
          url = `/message/private/readed?friendId=${this.chat.targetId}`;
        }
        this.$http({
          url,
          method: "PUT"
        }).then(() => {
        });
      }
      this.chatStore.resetUnreadCount(this.chat);
    },
    loadGroup(groupId) {
      this.$http({
        url: `/group/find/${groupId}`,
        method: "GET"
      }).then((group) => {
        this.group = group;
        this.chatStore.updateChatFromGroup(group);
        this.groupStore.updateGroup(group);
      });
      this.$http({
        url: `/group/members/${groupId}`,
        method: "GET"
      }).then((groupMembers) => {
        this.groupMembers = groupMembers;
      });
    },
    updateFriendInfo() {
      if (this.isFriend) {
        let friend = JSON.parse(JSON.stringify(this.friend));
        friend.headImage = this.userInfo.headImageThumb;
        friend.nickName = this.userInfo.nickName;
        friend.showNickName = friend.remarkNickName ? friend.remarkNickName : friend.nickName;
        this.friendStore.updateFriend(friend);
        this.chatStore.updateChatFromFriend(friend);
      } else {
        this.chatStore.updateChatFromUser(this.userInfo);
      }
    },
    loadFriend(friendId) {
      this.$http({
        url: `/user/find/${friendId}`,
        method: "GET"
      }).then((userInfo) => {
        this.userInfo = userInfo;
        this.updateFriendInfo();
      });
    },
    rpxTopx(rpx) {
      let info = common_vendor.index.getSystemInfoSync();
      info.windowWidth * rpx / 750;
      return Math.floor(rpx);
    },
    sendMessageRequest(msgInfo) {
      return new Promise((resolve, reject) => {
        this.reqQueue.push({ msgInfo, resolve, reject });
        this.processReqQueue();
      });
    },
    processReqQueue() {
      if (this.reqQueue.length && !this.isSending) {
        this.isSending = true;
        const reqData = this.reqQueue.shift();
        this.$http({
          url: this.messageAction,
          method: "post",
          data: reqData.msgInfo
        }).then((res) => {
          reqData.resolve(res);
        }).catch((e) => {
          reqData.reject(e);
        }).finally(() => {
          this.isSending = false;
          this.processReqQueue();
        });
      }
    },
    reCalChatMainHeight() {
      common_vendor.index.getSystemInfoSync();
      let h = this.windowHeight;
      h -= 50;
      if (this.isShowKeyBoard || this.chatTabBox != "none") {
        h -= this.keyboardHeight;
        this.scrollToBottom();
      }
      this.chatMainHeight = h;
      if (common_vendor.index.getSystemInfoSync().platform == "ios") {
        const delays = [50, 100, 500];
        delays.forEach((delay) => {
          setTimeout(() => {
            common_vendor.index.pageScrollTo({
              scrollTop: 0,
              duration: 10
            });
          }, delay);
        });
      }
    },
    listenKeyBoard() {
      common_vendor.index.onKeyboardHeightChange(this.keyBoardListener);
    },
    unListenKeyboard() {
      common_vendor.index.offKeyboardHeightChange(this.keyBoardListener);
    },
    keyBoardListener(res) {
      this.isShowKeyBoard = res.height > 0;
      if (this.isShowKeyBoard) {
        this.keyboardHeight = res.height;
      }
      setTimeout(() => this.reCalChatMainHeight(), 30);
    },
    resizeListener() {
      let keyboardHeight = this.initHeight - window.innerHeight;
      if (window.visualViewport && common_vendor.index.getSystemInfoSync().platform == "ios") {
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
        sendTime: (/* @__PURE__ */ new Date()).getTime(),
        type: this.$enums.MESSAGE_TYPE.TIP_TEXT
      };
      if (this.isPrivate) {
        msgInfo.recvId = this.mine.id;
        msgInfo.content = "该用户已被管理员封禁,原因:" + this.userInfo.reason;
      } else {
        msgInfo.groupId = this.group.id;
        msgInfo.content = "本群聊已被管理员封禁,原因:" + this.group.reason;
      }
      this.chatStore.insertMessage(msgInfo, this.chat);
    },
    buildTmpMessage(msgInfo) {
      let message = JSON.parse(JSON.stringify(msgInfo));
      message.sendId = this.mine.id;
      message.sendTime = (/* @__PURE__ */ new Date()).getTime();
      message.status = this.$enums.MESSAGE_STATUS.SENDING;
      message.selfSend = true;
      if (this.isGroup) {
        message.readedCount = 0;
      }
      return message;
    },
    getImageSize(file) {
      return new Promise((resolve) => {
        common_vendor.index.getImageInfo({
          src: file.path,
          success: (res) => {
            resolve(res);
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at pages/chat/chat-box.vue:985", "获取图片信息失败", err);
          }
        });
      });
    },
    generateId() {
      return String((/* @__PURE__ */ new Date()).getTime()) + String(Math.floor(Math.random() * 1e3));
    },
    copyPhone(phone) {
      common_vendor.index.makePhoneCall({
        phoneNumber: phone,
        success: function() {
          common_vendor.index.showToast({
            title: "拨打电话成功！"
          });
        },
        fail: function() {
          common_vendor.index.showToast({
            title: "拨打电话失败！"
          });
        }
      });
    }
  },
  computed: {
    mine() {
      return this.userStore.userInfo;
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
        let size = this.groupMembers.filter((m) => !m.quit).length;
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
      return this.isPrivate && this.userInfo.isBanned || this.isGroup && this.group.isBanned;
    },
    atUserItems() {
      let atUsers = [];
      this.atUserIds.forEach((id) => {
        if (id == -1) {
          atUsers.push({
            id: -1,
            showNickName: "全体成员"
          });
          return;
        }
        let member = this.groupMembers.find((m) => m.userId == id);
        if (member) {
          atUsers.push(member);
        }
      });
      return atUsers;
    },
    memberSize() {
      return this.groupMembers.filter((m) => !m.quit).length;
    },
    isGroup() {
      return this.chat.type == "GROUP";
    },
    isPrivate() {
      return this.chat.type == "PRIVATE";
    },
    loading() {
      return this.chatStore.loading;
    }
  },
  watch: {
    messageSize: function(newSize, oldSize) {
      if (newSize > oldSize && oldSize > 0) {
        let lastMessage = this.chat.messages[newSize - 1];
        if (this.$msgType.isNormal(lastMessage.type)) {
          if (this.isInBottom || lastMessage.selfSend) {
            this.scrollToBottom();
          } else {
            this.newMessageSize++;
          }
        }
      }
    },
    unreadCount: {
      handler(newCount, oldCount) {
        if (newCount > 0) {
          this.readedMessage();
        }
      }
    },
    loading: {
      handler(newLoading, oldLoading) {
        if (!newLoading && this.isPrivate) {
          this.loadReaded(this.chat.targetId);
        }
      }
    }
  },
  onLoad(options) {
    this.chat = this.chatStore.chats[options.chatIdx];
    let size = this.messageSize;
    this.showMinIdx = size > 20 ? size - 20 : 0;
    this.readedMessage();
    if (this.isGroup) {
      this.loadGroup(this.chat.targetId);
    } else {
      this.loadFriend(this.chat.targetId);
      this.loadReaded(this.chat.targetId);
    }
    this.chatStore.activeChat(options.chatIdx);
    this.isReceipt = false;
    this.isInBottom = true;
    this.newMessageSize = 0;
    this.listenKeyBoard();
    this.windowHeight = common_vendor.index.getSystemInfoSync().windowHeight;
    this.screenHeight = common_vendor.index.getSystemInfoSync().screenHeight;
    this.reCalChatMainHeight();
    this.$nextTick(() => {
      this.windowHeight = common_vendor.index.getSystemInfoSync().windowHeight;
      this.reCalChatMainHeight();
      this.scrollToBottom();
    });
  },
  onUnload() {
    this.unListenKeyboard();
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_chat_message_item2 = common_vendor.resolveComponent("chat-message-item");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_chat_record2 = common_vendor.resolveComponent("chat-record");
  const _easycom_file_upload2 = common_vendor.resolveComponent("file-upload");
  const _easycom_image_upload2 = common_vendor.resolveComponent("image-upload");
  const _easycom_chat_at_box2 = common_vendor.resolveComponent("chat-at-box");
  (_easycom_nav_bar2 + _easycom_chat_message_item2 + _easycom_head_image2 + _easycom_chat_record2 + _easycom_file_upload2 + _easycom_image_upload2 + _easycom_chat_at_box2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_chat_message_item = () => "../../components/chat-message-item/chat-message-item.js";
const _easycom_head_image = () => "../../components/head-image/head-image.js";
const _easycom_chat_record = () => "../../components/chat-record/chat-record.js";
const _easycom_file_upload = () => "../../components/file-upload/file-upload.js";
const _easycom_image_upload = () => "../../components/image-upload/image-upload.js";
const _easycom_chat_at_box = () => "../../components/chat-at-box/chat-at-box.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_chat_message_item + _easycom_head_image + _easycom_chat_record + _easycom_file_upload + _easycom_image_upload + _easycom_chat_at_box)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($options.title),
    b: common_vendor.o($options.onShowMore),
    c: common_vendor.p({
      back: true,
      more: true
    }),
    d: common_vendor.o(($event) => $options.copyPhone("13800000000")),
    e: common_vendor.o(($event) => $options.copyPhone("13800000001")),
    f: common_vendor.o(($event) => $options.copyPhone("13800000002")),
    g: $data.chat
  }, $data.chat ? {
    h: common_vendor.f($data.chat.messages, (msgInfo, idx, i0) => {
      return common_vendor.e({
        a: idx >= $data.showMinIdx
      }, idx >= $data.showMinIdx ? {
        b: common_vendor.sr("message" + msgInfo.id, "65794607-1-" + i0, {
          "f": 1
        }),
        c: "message" + msgInfo.id,
        d: common_vendor.o(($event) => $options.onRtCall(msgInfo), idx),
        e: common_vendor.o($options.onResendMessage, idx),
        f: common_vendor.o($options.onRecallMessage, idx),
        g: common_vendor.o($options.onDeleteMessage, idx),
        h: common_vendor.o($options.onCopyMessage, idx),
        i: common_vendor.o(($event) => $options.onLongPressHead(msgInfo), idx),
        j: common_vendor.o($options.onDownloadFile, idx),
        k: common_vendor.o($options.onAudioStateChange, idx),
        l: "chat-item-" + idx,
        m: "65794607-1-" + i0,
        n: common_vendor.p({
          headImage: $options.headImage(msgInfo),
          showName: $options.showName(msgInfo),
          id: "chat-item-" + idx,
          msgInfo,
          groupMembers: $data.groupMembers
        })
      } : {}, {
        o: idx
      });
    })
  } : {}, {
    i: common_vendor.o((...args) => $options.onScrollToTop && $options.onScrollToTop(...args)),
    j: common_vendor.o((...args) => $options.onScroll && $options.onScroll(...args)),
    k: "chat-item-" + $data.scrollMsgIdx,
    l: $data.scrollTop,
    m: !$data.isInBottom
  }, !$data.isInBottom ? {
    n: common_vendor.t($data.newMessageSize > 0 ? $data.newMessageSize + "条新消息" : "回到底部"),
    o: common_vendor.o((...args) => $options.onClickToBottom && $options.onClickToBottom(...args))
  } : {}, {
    p: common_vendor.o(($event) => $options.switchChatTabBox("none")),
    q: $data.atUserIds.length > 0
  }, $data.atUserIds.length > 0 ? common_vendor.e({
    r: $data.atUserIds.length > 0
  }, $data.atUserIds.length > 0 ? {
    s: common_vendor.f($options.atUserItems, (m, k0, i0) => {
      return {
        a: "65794607-2-" + i0,
        b: common_vendor.p({
          name: m.showNickName,
          url: m.headImage,
          size: "minier"
        }),
        c: m.userId
      };
    })
  } : {}, {
    t: common_vendor.o(($event) => $options.openAtBox())
  }) : {}, {
    v: !$data.showRecord
  }, !$data.showRecord ? {
    w: common_vendor.o(($event) => $options.onRecorderInput())
  } : {
    x: common_vendor.o(($event) => $options.onKeyboardInput())
  }, {
    y: $data.showRecord
  }, $data.showRecord ? {
    z: common_vendor.o($options.onSendRecord)
  } : {
    A: $data.isReceipt ? "[回执消息]" : "",
    B: $data.isReadOnly,
    C: common_vendor.o((...args) => $options.onEditorFocus && $options.onEditorFocus(...args)),
    D: common_vendor.o((...args) => $options.onEditorBlur && $options.onEditorBlur(...args)),
    E: common_vendor.o((...args) => $options.onEditorReady && $options.onEditorReady(...args)),
    F: common_vendor.o((...args) => $options.onTextInput && $options.onTextInput(...args))
  }, {
    G: $data.chat && $data.chat.type == "GROUP"
  }, $data.chat && $data.chat.type == "GROUP" ? {
    H: common_vendor.o(($event) => $options.openAtBox())
  } : {}, {
    I: common_vendor.o(($event) => $options.onShowEmoChatTab()),
    J: $data.isEmpty
  }, $data.isEmpty ? {
    K: common_vendor.o(($event) => $options.onShowToolsChatTab())
  } : {}, {
    L: !$data.isEmpty || $data.atUserIds.length
  }, !$data.isEmpty || $data.atUserIds.length ? {
    M: common_vendor.o(($event) => $options.sendTextMessage())
  } : {}, {
    N: $data.chatMainHeight + "px",
    O: $data.chatTabBox == "tools"
  }, $data.chatTabBox == "tools" ? common_vendor.e({
    P: common_vendor.sr("fileUpload", "65794607-4"),
    Q: common_vendor.p({
      onBefore: $options.onUploadFileBefore,
      onSuccess: $options.onUploadFileSuccess,
      onError: $options.onUploadFileFail
    }),
    R: common_vendor.p({
      maxCount: 9,
      sourceType: "album",
      onBefore: $options.onUploadImageBefore,
      onSuccess: $options.onUploadImageSuccess,
      onError: $options.onUploadImageFail
    }),
    S: common_vendor.p({
      sourceType: "camera",
      onBefore: $options.onUploadImageBefore,
      onSuccess: $options.onUploadImageSuccess,
      onError: $options.onUploadImageFail
    }),
    T: common_vendor.o(($event) => $options.onRecorderInput()),
    U: $data.chat.type == "GROUP" && $options.memberSize <= 500
  }, $data.chat.type == "GROUP" && $options.memberSize <= 500 ? {
    V: common_vendor.n($data.isReceipt ? "active" : ""),
    W: common_vendor.o(($event) => $options.switchReceipt())
  } : {}, {
    X: $data.keyboardHeight + "px"
  }) : {}, {
    Y: $data.chatTabBox === "emo"
  }, $data.chatTabBox === "emo" ? {
    Z: common_vendor.f(_ctx.$emo.emoTextList, (emoText, i, i0) => {
      return {
        a: emoText,
        b: _ctx.$emo.textToPath(emoText),
        c: i,
        d: common_vendor.o(($event) => $options.selectEmoji(emoText), i)
      };
    }),
    aa: $data.keyboardHeight + "px"
  } : {}, {
    ab: common_vendor.sr("atBox", "65794607-7"),
    ac: common_vendor.o($options.onAtComplete),
    ad: common_vendor.p({
      ownerId: $data.group.ownerId,
      members: $data.groupMembers
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/chat/chat-box.js.map
