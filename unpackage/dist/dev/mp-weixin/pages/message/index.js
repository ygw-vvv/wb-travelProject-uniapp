"use strict";
const common_vendor = require("../../common/vendor.js");
const chat = () => "../chat/chat2.js";
const group = () => "../group/group2.js";
const systemChat = () => "../systemChat/index2.js";
const _sfc_main = {
  components: {
    chat,
    group,
    systemChat
  },
  data() {
    return {
      activeTab: 0,
      showSearch: false,
      searchText: "",
      tabs: [
        { name: "全部" },
        { name: "系统消息" },
        { name: "客户消息" },
        { name: "群聊消息" }
      ]
    };
  },
  onLoad() {
  },
  methods: {
    switchTab(index) {
      this.activeTab = index;
    },
    onSearch() {
      this.showSearch = !this.showSearch;
      this.searchText = "";
    }
  }
};
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _component_system_chat = common_vendor.resolveComponent("system-chat");
  const _component_chat = common_vendor.resolveComponent("chat");
  const _component_group = common_vendor.resolveComponent("group");
  (_easycom_uni_search_bar2 + _component_system_chat + _component_chat + _component_group)();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
if (!Math) {
  _easycom_uni_search_bar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.tabs, (tab, index, i0) => {
      return {
        a: common_vendor.t(tab.name),
        b: index,
        c: $data.activeTab === index ? 1 : "",
        d: common_vendor.o(($event) => $options.switchTab(index), index)
      };
    }),
    b: $data.showSearch
  }, $data.showSearch ? {
    c: common_vendor.o(($event) => $data.searchText = $event),
    d: common_vendor.p({
      focus: "true",
      radius: "100",
      cancelButton: "none",
      placeholder: "搜索",
      modelValue: $data.searchText
    })
  } : {}, {
    e: common_vendor.p({
      ["search-text"]: $data.searchText
    }),
    f: common_vendor.p({
      ["chat-type"]: "customer",
      ["search-text"]: $data.searchText
    }),
    g: common_vendor.p({
      ["search-text"]: $data.searchText
    }),
    h: $data.activeTab === 0,
    i: common_vendor.p({
      ["search-text"]: $data.searchText
    }),
    j: $data.activeTab === 1,
    k: common_vendor.p({
      ["chat-type"]: "customer",
      ["search-text"]: $data.searchText
    }),
    l: $data.activeTab === 2,
    m: common_vendor.p({
      ["search-text"]: $data.searchText
    }),
    n: $data.activeTab === 3
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/message/index.js.map
