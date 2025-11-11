"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      showSearch: false,
      searchText: ""
    };
  },
  methods: {
    onFocusSearch() {
    },
    onCreateNewGroup() {
      common_vendor.index.navigateTo({
        url: "/pages/group/group-edit"
      });
    }
  },
  computed: {
    hasGroups() {
      return this.groupStore.groups.some((g) => !g.quit);
    }
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_group_item2 = common_vendor.resolveComponent("group-item");
  (_easycom_nav_bar2 + _easycom_uni_search_bar2 + _easycom_group_item2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_group_item = () => "../../components/group-item/group-item.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_uni_search_bar + _easycom_group_item)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.onCreateNewGroup),
    b: common_vendor.o(($event) => $data.showSearch = !$data.showSearch),
    c: common_vendor.p({
      add: true,
      search: true
    }),
    d: $data.showSearch
  }, $data.showSearch ? {
    e: common_vendor.o(($event) => $data.searchText = $event),
    f: common_vendor.p({
      cancelButton: "none",
      radius: "100",
      placeholder: "点击搜索群聊",
      modelValue: $data.searchText
    })
  } : {}, {
    g: !$options.hasGroups
  }, !$options.hasGroups ? {
    h: common_vendor.o((...args) => $options.onCreateNewGroup && $options.onCreateNewGroup(...args))
  } : {
    i: common_vendor.f(_ctx.groupStore.groups, (group, k0, i0) => {
      return common_vendor.e({
        a: !group.quit && group.showGroupName.includes($data.searchText)
      }, !group.quit && group.showGroupName.includes($data.searchText) ? {
        b: "3945b5f1-2-" + i0,
        c: common_vendor.p({
          group
        })
      } : {}, {
        d: group.id
      });
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3945b5f1"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/group/group.js.map
