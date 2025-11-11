"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  name: "frined-item",
  data() {
    return {};
  },
  methods: {
    showFriendInfo() {
      if (this.detail) {
        common_vendor.index.navigateTo({
          url: "/pages/common/user-info?id=" + this.friend.id
        });
      }
    }
  },
  props: {
    friend: {
      type: Object
    },
    detail: {
      type: Boolean,
      default: true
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
      name: $props.friend.nickName,
      online: $props.friend.online,
      url: $props.friend.headImage,
      size: "small"
    }),
    b: common_vendor.t($props.friend.nickName),
    c: $props.friend.onlineWeb,
    d: common_assets._imports_0$2,
    e: $props.friend.onlineApp,
    f: common_assets._imports_1$1,
    g: common_vendor.o(($event) => $options.showFriendInfo())
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/friend-item/friend-item.js.map
