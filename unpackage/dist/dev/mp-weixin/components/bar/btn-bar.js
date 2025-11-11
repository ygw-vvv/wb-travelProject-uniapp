"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "btn-bar",
  props: {
    title: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      required: false
    },
    type: {
      type: String,
      default: "normal"
    },
    color: {
      type: String,
      default: "#000"
    }
  },
  computed: {
    style() {
      let color = "#000";
      switch (this.type) {
        case "danger":
          color = "#f14747";
          break;
        case "primary":
          color = "#35567f";
          break;
      }
      return `color: ${color};`;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.icon
  }, $props.icon ? {
    b: common_vendor.n($props.icon)
  } : {}, {
    c: common_vendor.t($props.title),
    d: common_vendor.s($options.style)
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ff28c47e"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/bar/btn-bar.js.map
