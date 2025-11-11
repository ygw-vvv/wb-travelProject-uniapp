"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "chatItem",
  data() {
    return {};
  },
  props: {
    chat: {
      type: Object
    },
    index: {
      type: Number
    },
    active: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    showChatBox() {
      if (!this.configStore.appInit || this.chatStore.loading) {
        common_vendor.index.showToast({
          title: "正在初始化页面,请稍后...",
          icon: "none"
        });
        return;
      }
      common_vendor.index.navigateTo({
        url: "/pages/chat/chat-box?chatIdx=" + this.index
      });
    }
  },
  computed: {
    isShowSendName() {
      if (!this.chat.sendNickName) {
        return false;
      }
      let size = this.chat.messages.length;
      if (size == 0) {
        return false;
      }
      let lastMsg = this.chat.messages[size - 1];
      return this.$msgType.isNormal(lastMsg.type);
    },
    atText() {
      if (this.chat.atMe) {
        return "[有人@我]";
      } else if (this.chat.atAll) {
        return "[@全体成员]";
      }
      return "";
    },
    isTextMessage() {
      if (this.chat.messages.length == 0) {
        return false;
      }
      let idx = this.chat.messages.length - 1;
      let messageType = this.chat.messages[idx].type;
      return messageType == this.$enums.MESSAGE_TYPE.TEXT;
    },
    nodesText() {
      let text = this.$str.html2Escape(this.chat.lastContent);
      return this.$emo.transform(text, "emoji-small");
    },
    online() {
      if (this.chat.type == "PRIVATE") {
        let friend = this.friendStore.findFriend(this.chat.targetId);
        return friend && friend.online;
      }
      return false;
    }
  }
};
if (!Array) {
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_badge2 = common_vendor.resolveComponent("uni-badge");
  (_easycom_head_image2 + _easycom_uni_badge2)();
}
const _easycom_head_image = () => "../head-image/head-image.js";
const _easycom_uni_badge = () => "../../uni_modules/uni-badge/components/uni-badge/uni-badge.js";
if (!Math) {
  (_easycom_head_image + _easycom_uni_badge)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(($event) => $options.showChatBox()),
    b: common_vendor.p({
      url: $props.chat.headImage,
      name: $props.chat.showName,
      online: $options.online
    }),
    c: common_vendor.t($props.chat.showName),
    d: common_vendor.t(_ctx.$date.toTimeText($props.chat.lastSendTime, true)),
    e: common_vendor.t($options.atText),
    f: $options.isShowSendName
  }, $options.isShowSendName ? {
    g: common_vendor.t($props.chat.sendNickName + ": ")
  } : {}, {
    h: !$options.isTextMessage
  }, !$options.isTextMessage ? {
    i: common_vendor.t($props.chat.lastContent)
  } : {
    j: $options.nodesText
  }, {
    k: $props.chat.isDnd
  }, $props.chat.isDnd ? {} : $props.chat.unreadCount > 0 ? {
    m: common_vendor.p({
      ["max-num"]: 99,
      text: $props.chat.unreadCount
    })
  } : {}, {
    l: $props.chat.unreadCount > 0,
    n: common_vendor.n($props.active ? "active" : "")
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4025332e"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/chat-item/chat-item.js.map
