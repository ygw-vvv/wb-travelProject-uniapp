"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const common_request = require("./common/request.js");
const common_messageType = require("./common/messageType.js");
const common_enums = require("./common/enums.js");
const common_wssocket = require("./common/wssocket.js");
const _env = require("./.env.js");
const common_emotion = require("./common/emotion.js");
const common_url = require("./common/url.js");
const common_str = require("./common/str.js");
const common_date = require("./common/date.js");
const uni_modules_uviewPlus_index = require("./uni_modules/uview-plus/index.js");
const store_chatStore = require("./store/chatStore.js");
const store_friendStore = require("./store/friendStore.js");
const store_groupStore = require("./store/groupStore.js");
const store_configStore = require("./store/configStore.js");
const store_userStore = require("./store/userStore.js");
const common_recorderApp = require("./common/recorder-app.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/classification/index.js";
  "./pages/message/index.js";
  "./pages/chat/chat.js";
  "./pages/login/login.js";
  "./pages/register/register.js";
  "./pages/friend/friend.js";
  "./pages/group/group.js";
  "./pages/systemChat/index.js";
  "./pages/mine/mine.js";
  "./pages/common/user-info.js";
  "./pages/chat/chat-box.js";
  "./pages/chat/chat-private-video.js";
  "./pages/chat/chat-group-video.js";
  "./pages/friend/friend-add.js";
  "./pages/group/group-info.js";
  "./pages/group/group-edit.js";
  "./pages/group/group-invite.js";
  "./pages/group/group-member.js";
  "./pages/mine/mine-edit.js";
  "./pages/mine/mine-password.js";
  "./pages/mine/settle.js";
  "./pages/mine/coupon.js";
  "./pages/guide/pages/guideDetails.js";
  "./pages/guide/pages/guideHomepage.js";
  "./pages/guide/pages/appointment.js";
}
const _sfc_main = {
  data() {
    return {
      isExit: false,
      // 是否已退出
      audioTip: null,
      reconnecting: false,
      // 正在重连标志
      privateMessagesBuffer: [],
      groupMessagesBuffer: []
    };
  },
  methods: {
    init() {
      this.reconnecting = false;
      this.isExit = false;
      this.loadStore().then(() => {
        this.initWebSocket();
      }).catch((e) => {
        common_vendor.index.__f__("log", "at App.vue:28", e);
        this.exit();
      });
    },
    initWebSocket() {
      let loginInfo = common_vendor.index.getStorageSync("loginInfo");
      common_wssocket.connect(_env.UNI_APP.WS_URL, loginInfo.accessToken);
      common_wssocket.onConnect(() => {
        if (this.reconnecting) {
          this.onReconnectWs();
        } else {
          this.pullOfflineMessage();
          this.configStore.setAppInit(true);
        }
      });
      common_wssocket.onMessage((cmd, msgInfo) => {
        if (cmd == 2) {
          common_vendor.index.showModal({
            content: "您已在其他地方登录，将被强制下线",
            showCancel: false
          });
          this.exit();
        } else if (cmd == 3) {
          if (!this.configStore.appInit || this.chatStore.loading) {
            this.privateMessagesBuffer.push(msgInfo);
          } else {
            this.handlePrivateMessage(msgInfo);
          }
        } else if (cmd == 4) {
          if (!this.configStore.appInit || this.chatStore.loading) {
            this.privateMessagesBuffer.push(msgInfo);
          } else {
            this.handleGroupMessage(msgInfo);
          }
        } else if (cmd == 5) {
          this.handleSystemMessage(msgInfo);
        }
      });
      common_wssocket.onClose((res) => {
        common_vendor.index.__f__("log", "at App.vue:75", "ws断开", res);
        if (!this.reconnecting) {
          this.reconnectWs();
          this.configStore.setAppInit(false);
        }
      });
    },
    initCityCode() {
      let cityCode = common_vendor.index.getStorageSync("cityCode");
      if (!cityCode) {
        common_vendor.index.getLocation({
          type: "gcj02",
          success: (res) => {
            common_vendor.index.__f__("log", "at App.vue:90", "定位成功", res);
            let latitude = res.latitude;
            let longitude = res.longitude;
            this.$http({
              url: "/system/geocoder",
              method: "GET",
              data: {
                lat: latitude,
                lng: longitude
              }
            }).then((res2) => {
              common_vendor.index.__f__("log", "at App.vue:101", "获取城市编码成功", res2);
              let cityCode2 = res2.result.ad_info.adcode;
              common_vendor.index.setStorageSync("cityCode", String.prototype.slice.call(cityCode2, 0, 4));
            }).catch((err) => {
              common_vendor.index.__f__("error", "at App.vue:105", "获取城市编码失败", err);
              common_vendor.index.showToast({
                title: "获取城市编码失败",
                icon: "none"
              });
            });
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at App.vue:113", "定位失败", err);
            common_vendor.index.showToast({
              title: "定位失败，请检查定位权限",
              icon: "none"
            });
          }
        });
      }
    },
    loadStore() {
      return this.userStore.loadUser().then(() => {
        const promises = [];
        promises.push(this.friendStore.loadFriend());
        promises.push(this.groupStore.loadGroup());
        promises.push(this.chatStore.loadChat());
        promises.push(this.configStore.loadConfig());
        return Promise.all(promises);
      });
    },
    unloadStore() {
      this.friendStore.clear();
      this.groupStore.clear();
      this.chatStore.clear();
      this.configStore.clear();
      this.userStore.clear();
    },
    pullOfflineMessage() {
      this.chatStore.setLoading(true);
      const promises = [];
      promises.push(this.pullPrivateOfflineMessage(this.chatStore.privateMsgMaxId));
      promises.push(this.pullGroupOfflineMessage(this.chatStore.groupMsgMaxId));
      Promise.all(promises).then((messages) => {
        messages[0].forEach((m) => this.handlePrivateMessage(m));
        messages[1].forEach((m) => this.handleGroupMessage(m));
        this.privateMessagesBuffer.forEach((m) => this.handlePrivateMessage(m));
        this.groupMessagesBuffer.forEach((m) => this.handleGroupMessage(m));
        this.privateMessagesBuffer = [];
        this.groupMessagesBuffer = [];
        this.chatStore.setLoading(false);
        this.chatStore.refreshChats();
      }).catch((e) => {
        common_vendor.index.__f__("log", "at App.vue:160", e);
        common_vendor.index.showToast({
          title: "拉取离线消息失败",
          icon: "none"
        });
        this.exit();
      });
    },
    pullPrivateOfflineMessage(minId) {
      return this.$http({
        url: "/message/private/loadOfflineMessage?minId=" + minId,
        method: "GET",
        timeout: 6e4
      });
    },
    pullGroupOfflineMessage(minId) {
      return this.$http({
        url: "/message/group/loadOfflineMessage?minId=" + minId,
        method: "GET",
        timeout: 6e4
      });
    },
    handlePrivateMessage(msg) {
      msg.selfSend = msg.sendId == this.userStore.userInfo.id;
      let friendId = msg.selfSend ? msg.recvId : msg.sendId;
      let chatInfo = {
        type: "PRIVATE",
        targetId: friendId
      };
      if (msg.type == common_enums.MESSAGE_TYPE.READED) {
        this.chatStore.resetUnreadCount(chatInfo);
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.RECEIPT) {
        this.chatStore.readedMessage({
          friendId: msg.sendId
        });
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.RECALL) {
        this.chatStore.recallMessage(msg, chatInfo);
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.FRIEND_NEW) {
        this.friendStore.addFriend(JSON.parse(msg.content));
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.FRIEND_DEL) {
        this.friendStore.removeFriend(friendId);
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.FRIEND_DND) {
        this.friendStore.setDnd(friendId, JSON.parse(msg.content));
        this.chatStore.setDnd(chatInfo, JSON.parse(msg.content));
        return;
      }
      let friend = this.loadFriendInfo(friendId);
      this.insertPrivateMessage(friend, msg);
    },
    insertPrivateMessage(friend, msg) {
      if (common_messageType.isRtcPrivate(msg.type)) {
        return;
      }
      if (common_messageType.isNormal(msg.type) || common_messageType.isTip(msg.type) || common_messageType.isAction(msg.type)) {
        let chatInfo = {
          type: "PRIVATE",
          targetId: friend.id,
          showName: friend.nickName,
          headImage: friend.headImage,
          isDnd: friend.isDnd
        };
        this.chatStore.openChat(chatInfo);
        this.chatStore.insertMessage(msg, chatInfo);
        if (!friend.isDnd && !this.chatStore.loading && !msg.selfSend && common_messageType.isNormal(msg.type) && msg.status != common_enums.MESSAGE_STATUS.READED) {
          this.playAudioTip();
        }
      }
    },
    handleGroupMessage(msg) {
      msg.selfSend = msg.sendId == this.userStore.userInfo.id;
      let chatInfo = {
        type: "GROUP",
        targetId: msg.groupId
      };
      if (msg.type == common_enums.MESSAGE_TYPE.READED) {
        this.chatStore.resetUnreadCount(chatInfo);
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.RECEIPT) {
        let msgInfo = {
          id: msg.id,
          groupId: msg.groupId,
          readedCount: msg.readedCount,
          receiptOk: msg.receiptOk
        };
        this.chatStore.updateMessage(msgInfo, chatInfo);
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.RECALL) {
        this.chatStore.recallMessage(msg, chatInfo);
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.GROUP_NEW) {
        this.groupStore.addGroup(JSON.parse(msg.content));
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.GROUP_DEL) {
        this.groupStore.removeGroup(msg.groupId);
        return;
      }
      if (msg.type == common_enums.MESSAGE_TYPE.GROUP_DND) {
        this.groupStore.setDnd(msg.groupId, JSON.parse(msg.content));
        this.chatStore.setDnd(chatInfo, JSON.parse(msg.content));
        return;
      }
      let group = this.loadGroupInfo(msg.groupId);
      this.insertGroupMessage(group, msg);
    },
    handleSystemMessage(msg) {
      if (msg.type == common_enums.MESSAGE_TYPE.USER_BANNED) {
        common_wssocket.close(3099);
        common_vendor.index.showModal({
          content: "您的账号已被管理员封禁，原因:" + msg.content,
          showCancel: false
        });
        this.exit();
      }
    },
    insertGroupMessage(group, msg) {
      if (common_messageType.isRtcGroup(msg.type)) {
        return;
      }
      if (common_messageType.isNormal(msg.type) || common_messageType.isTip(msg.type) || common_messageType.isAction(msg.type)) {
        let chatInfo = {
          type: "GROUP",
          targetId: group.id,
          showName: group.showGroupName,
          headImage: group.headImageThumb,
          isDnd: group.isDnd
        };
        this.chatStore.openChat(chatInfo);
        this.chatStore.insertMessage(msg, chatInfo);
        if (!group.isDnd && !this.chatStore.loading && !msg.selfSend && common_messageType.isNormal(msg.type) && msg.status != common_enums.MESSAGE_STATUS.READED) {
          this.playAudioTip();
        }
      }
    },
    loadFriendInfo(id, callback) {
      let friend = this.friendStore.findFriend(id);
      if (!friend) {
        common_vendor.index.__f__("log", "at App.vue:395", "未知用户:", id);
        friend = {
          id,
          showNickName: "未知用户",
          headImage: ""
        };
      }
      return friend;
    },
    loadGroupInfo(id) {
      let group = this.groupStore.findGroup(id);
      if (!group) {
        group = {
          id,
          showGroupName: "未知群聊",
          headImageThumb: ""
        };
      }
      return group;
    },
    exit() {
      common_vendor.index.__f__("log", "at App.vue:416", "exit");
      this.isExit = true;
      common_wssocket.close(3099);
      common_vendor.index.removeStorageSync("loginInfo");
      common_vendor.index.reLaunch({
        url: "/pages/login/login"
      });
      this.unloadStore();
    },
    playAudioTip() {
    },
    refreshToken(loginInfo) {
      return new Promise((resolve, reject) => {
        if (!loginInfo || !loginInfo.refreshToken) {
          reject();
          return;
        }
        common_request.request({
          url: "/refreshToken",
          method: "PUT",
          header: {
            refreshToken: loginInfo.refreshToken
          }
        }).then((newLoginInfo) => {
          common_vendor.index.setStorageSync("loginInfo", newLoginInfo);
          resolve();
        }).catch((e) => {
          reject(e);
        });
      });
    },
    reconnectWs() {
      if (this.isExit) {
        return;
      }
      this.reconnecting = true;
      this.userStore.loadUser().then((userInfo) => {
        common_vendor.index.showToast({
          title: "连接已断开，尝试重新连接...",
          icon: "none"
        });
        let loginInfo = common_vendor.index.getStorageSync("loginInfo");
        common_wssocket.reconnect(_env.UNI_APP.WS_URL, loginInfo.accessToken);
      }).catch(() => {
        setTimeout(() => {
          this.reconnectWs();
        }, 5e3);
      });
    },
    onReconnectWs() {
      this.reconnecting = false;
      const promises = [];
      promises.push(this.friendStore.loadFriend());
      promises.push(this.groupStore.loadGroup());
      Promise.all(promises).then(() => {
        common_vendor.index.showToast({
          title: "已重新连接",
          icon: "none"
        });
        this.pullPrivateOfflineMessage(this.chatStore.privateMsgMaxId);
        this.pullGroupOfflineMessage(this.chatStore.groupMsgMaxId);
        this.configStore.setAppInit(true);
      }).catch((e) => {
        common_vendor.index.__f__("log", "at App.vue:490", e);
        this.exit();
      });
    },
    closeSplashscreen(delay) {
    }
  },
  onLaunch() {
    this.$mountStore();
    this.closeSplashscreen(1e3);
    let loginInfo = common_vendor.index.getStorageSync("loginInfo");
    this.refreshToken(loginInfo).then(() => {
      this.init();
      this.closeSplashscreen(0);
    }).catch(() => {
      common_vendor.index.navigateTo({
        url: "/pages/login/login"
      });
    });
    this.initCityCode();
  }
};
const barGroup = () => "./components/bar/bar-group.js";
const arrowBar = () => "./components/bar/arrow-bar.js";
const btnBar = () => "./components/bar/btn-bar.js";
const switchBar = () => "./components/bar/switch-bar.js";
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.use(uni_modules_uviewPlus_index.uviewPlus);
  app.use(common_vendor.createPinia());
  app.component("bar-group", barGroup);
  app.component("arrow-bar", arrowBar);
  app.component("btn-bar", btnBar);
  app.component("switch-bar", switchBar);
  app.config.globalProperties.$http = common_request.request;
  app.config.globalProperties.$wsApi = common_wssocket.socketApi;
  app.config.globalProperties.$msgType = common_messageType.messageType;
  app.config.globalProperties.$emo = common_emotion.emotion;
  app.config.globalProperties.$url = common_url.url;
  app.config.globalProperties.$str = common_str.str;
  app.config.globalProperties.$enums = common_enums.enums;
  app.config.globalProperties.$date = common_date.date;
  app.config.globalProperties.$rc = common_recorderApp.recorder;
  app.config.globalProperties.$mountStore = () => {
    app.config.globalProperties.chatStore = store_chatStore.useChatStore();
    app.config.globalProperties.friendStore = store_friendStore.useFriendStore();
    app.config.globalProperties.groupStore = store_groupStore.useGroupStore();
    app.config.globalProperties.configStore = store_configStore.useConfigStore();
    app.config.globalProperties.userStore = store_userStore.useUserStore();
  };
  return {
    app,
    pinia: common_vendor.pinia
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
