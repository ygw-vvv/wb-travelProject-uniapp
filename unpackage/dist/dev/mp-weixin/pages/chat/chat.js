"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      showSearch: false,
      searchText: "",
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
      return !this.searchText || chat.showName.includes(this.searchText);
    },
    onSearch() {
      this.showSearch = !this.showSearch;
      this.searchText = "";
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
    unreadCount() {
      let count = 0;
      this.chatStore.chats.forEach((chat) => {
        if (!chat.isDnd && !chat.delete) {
          count += chat.unreadCount;
        }
      });
      return count;
    },
    loading() {
      return this.chatStore.loading;
    },
    initializing() {
      return !this.configStore.appInit;
    },
    showChats() {
      this.chatStore.chats.filter((chat) => !chat.delete && chat.showName && chat.showName.includes(this.searchText));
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
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_loading2 = common_vendor.resolveComponent("loading");
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_chat_item2 = common_vendor.resolveComponent("chat-item");
  const _easycom_long_press_menu2 = common_vendor.resolveComponent("long-press-menu");
  (_easycom_nav_bar2 + _easycom_loading2 + _easycom_uni_search_bar2 + _easycom_chat_item2 + _easycom_long_press_menu2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_loading = () => "../../components/loading/loading.js";
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_chat_item = () => "../../components/chat-item/chat-item.js";
const _easycom_long_press_menu = () => "../../components/long-press-menu/long-press-menu.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_loading + _easycom_uni_search_bar + _easycom_chat_item + _easycom_long_press_menu)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(($event) => $options.onSearch()),
    b: common_vendor.p({
      search: true
    }),
    c: $options.loading
  }, $options.loading ? {
    d: common_vendor.p({
      size: 50,
      mask: false
    })
  } : $options.initializing ? {
    f: common_vendor.p({
      size: 50,
      mask: false
    })
  } : {}, {
    e: $options.initializing,
    g: $data.showSearch
  }, $data.showSearch ? {
    h: common_vendor.o(($event) => $data.searchText = $event),
    i: common_vendor.p({
      focus: "true",
      radius: "100",
      cancelButton: "none",
      placeholder: "搜索",
      modelValue: $data.searchText
    })
  } : {}, {
    j: !$options.initializing && !$options.loading && _ctx.chatStore.chats.length == 0
  }, !$options.initializing && !$options.loading && _ctx.chatStore.chats.length == 0 ? {} : {
    k: common_vendor.f(_ctx.chatStore.chats, (chat, index, i0) => {
      return common_vendor.e({
        a: $options.isShowChat(chat)
      }, $options.isShowChat(chat) ? {
        b: "52dc6309-5-" + i0 + "," + ("52dc6309-4-" + i0),
        c: common_vendor.p({
          chat,
          index,
          active: $data.menu.chatIdx == index
        }),
        d: common_vendor.o(($event) => $options.onSelectMenu($event, index), index),
        e: "52dc6309-4-" + i0,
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
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/chat/chat.js.map
