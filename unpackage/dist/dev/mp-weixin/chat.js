"use strict";
const common_vendor = require("./common/vendor.js");
const _sfc_main = {
  props: {
    chatType: {
      type: String,
      default: "all"
      // all, system, customer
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
        items: [
          {
            key: "DELETE",
            name: "删除该聊天",
            icon: "trash",
            color: "#e64e4e"
          },
          {
            key: "TOP",
            name: "置顶该聊天",
            icon: "arrow-up"
          }
        ]
      }
    };
  },
  methods: {
    onSelectMenu(item, chatIdx) {
      switch (item.key) {
        case "DELETE":
          this.removeChat(chatIdx);
          break;
        case "TOP":
          this.moveToTop(chatIdx);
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
      let typeMatch = false;
      switch (this.chatType) {
        case "system":
          typeMatch = chat.isSystem === true;
          break;
        case "customer":
          typeMatch = !chat.isSystem && !chat.isGroup;
          break;
        default:
          typeMatch = true;
      }
      const searchMatch = !this.searchText || chat.showName.includes(this.searchText) || chat.lastMessage.includes(this.searchText);
      return typeMatch && searchMatch;
    },
    getRealIndex(chat) {
      return this.chatStore.chats.findIndex((c) => c.id === chat.id);
    },
    refreshUnreadBadge() {
      if (this.unreadCount > 0) {
        common_vendor.index.setTabBarBadge({
          index: 0,
          text: this.unreadCount + ""
        });
      } else {
        common_vendor.index.removeTabBarBadge({
          index: 0,
          complete: () => {
          }
        });
      }
    }
  },
  computed: {
    // 过滤聊天列表
    filteredChats() {
      return this.chatStore.chats.filter((chat) => {
        if (chat.delete) {
          return false;
        }
        switch (this.chatType) {
          case "system":
            return chat.isSystem === true;
          case "customer":
            return !chat.isSystem && !chat.isGroup;
          default:
            return true;
        }
      });
    },
    unreadCount() {
      let count = 0;
      this.chatStore.chats.forEach((chat) => {
        if (!chat.isDnd && !chat.delete) {
          switch (this.chatType) {
            case "system":
              if (chat.isSystem)
                count += chat.unreadCount;
              break;
            case "customer":
              if (!chat.isSystem && !chat.isGroup)
                count += chat.unreadCount;
              break;
            default:
              count += chat.unreadCount;
          }
        }
      });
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
};
if (!Array) {
  const _easycom_loading2 = common_vendor.resolveComponent("loading");
  const _easycom_chat_item2 = common_vendor.resolveComponent("chat-item");
  const _easycom_long_press_menu2 = common_vendor.resolveComponent("long-press-menu");
  (_easycom_loading2 + _easycom_chat_item2 + _easycom_long_press_menu2)();
}
const _easycom_loading = () => "./components/loading/loading.js";
const _easycom_chat_item = () => "./components/chat-item/chat-item.js";
const _easycom_long_press_menu = () => "./components/long-press-menu/long-press-menu.js";
if (!Math) {
  (_easycom_loading + _easycom_chat_item + _easycom_long_press_menu)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $options.loading
  }, $options.loading ? {
    b: common_vendor.p({
      size: 50,
      mask: false
    })
  } : $options.initializing ? {
    d: common_vendor.p({
      size: 50,
      mask: false
    })
  } : {}, {
    c: $options.initializing,
    e: !$options.initializing && !$options.loading && $options.filteredChats.length == 0
  }, !$options.initializing && !$options.loading && $options.filteredChats.length == 0 ? {} : {
    f: common_vendor.f($options.filteredChats, (chat, index, i0) => {
      return common_vendor.e({
        a: $options.isShowChat(chat)
      }, $options.isShowChat(chat) ? {
        b: "52dc6309-3-" + i0 + "," + ("52dc6309-2-" + i0),
        c: common_vendor.p({
          chat,
          index,
          active: $data.menu.chatIdx == $options.getRealIndex(chat)
        }),
        d: common_vendor.o(($event) => $options.onSelectMenu($event, $options.getRealIndex(chat)), index),
        e: "52dc6309-2-" + i0,
        f: common_vendor.p({
          items: $data.menu.items
        })
      } : {}, {
        g: index
      });
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/chat.js.map
