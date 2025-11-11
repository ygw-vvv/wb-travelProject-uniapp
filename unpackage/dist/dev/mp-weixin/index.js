"use strict";
const common_vendor = require("./common/vendor.js");
const _sfc_main = {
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
    };
  },
  computed: {
    // 过滤系统消息
    filteredMessages() {
      if (!this.searchText) {
        return this.messages;
      }
      return this.messages.filter(
        (message) => message.showName.includes(this.searchText) || message.content.includes(this.searchText)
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
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $options.filteredMessages.length === 0
  }, $options.filteredMessages.length === 0 ? {} : {
    b: common_vendor.f($options.filteredMessages, (message, index, i0) => {
      return common_vendor.e({
        a: message.avatar,
        b: common_vendor.t(message.title),
        c: common_vendor.t(message.time),
        d: common_vendor.t(message.content),
        e: message.unreadCount > 0
      }, message.unreadCount > 0 ? {
        f: common_vendor.t(message.unreadCount > 99 ? "99+" : message.unreadCount)
      } : {}, {
        g: index
      });
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ddbc6c3d"]]);
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/index.js.map
