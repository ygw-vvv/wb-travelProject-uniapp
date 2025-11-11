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
      // 移除 showSearch，因为父组件已处理搜索状态
    };
  },
  methods: {
    onCreateNewGroup() {
      common_vendor.index.navigateTo({
        url: "/pages/group/group-edit"
      });
    }
  },
  computed: {
    hasGroups() {
      return this.groupStore.groups.some((g) => !g.quit);
    },
    // 添加过滤后的群组列表
    filteredGroups() {
      return this.groupStore.groups.filter(
        (group) => !group.quit && group.showGroupName.includes(this.searchText)
      );
    }
  }
};
if (!Array) {
  const _easycom_group_item2 = common_vendor.resolveComponent("group-item");
  _easycom_group_item2();
}
const _easycom_group_item = () => "./components/group-item/group-item.js";
if (!Math) {
  _easycom_group_item();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: !$options.hasGroups
  }, !$options.hasGroups ? {
    b: common_vendor.o((...args) => $options.onCreateNewGroup && $options.onCreateNewGroup(...args))
  } : {
    c: common_vendor.f($options.filteredGroups, (group, k0, i0) => {
      return common_vendor.e({
        a: !group.quit
      }, !group.quit ? {
        b: "3945b5f1-0-" + i0,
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
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/group.js.map
