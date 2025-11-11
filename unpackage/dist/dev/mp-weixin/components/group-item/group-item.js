"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "group-item",
  data() {
    return {};
  },
  methods: {
    showGroupInfo() {
      common_vendor.index.navigateTo({
        url: "/pages/group/group-info?id=" + this.group.id
      });
    }
  },
  props: {
    group: {
      type: Object
    }
  }
};
if (!Array) {
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  _easycom_head_image2();
}
const _easycom_head_image = () => "../head-image/head-image.js";
if (!Math) {
  _easycom_head_image();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      name: $props.group.showGroupName,
      url: $props.group.headImageThumb,
      size: "small"
    }),
    b: common_vendor.t($props.group.showGroupName),
    c: common_vendor.o(($event) => $options.showGroupInfo())
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/group-item/group-item.js.map
