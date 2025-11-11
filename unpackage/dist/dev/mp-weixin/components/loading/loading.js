"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {};
  },
  props: {
    size: {
      type: Number,
      default: 100
    },
    iconColor: {
      type: String,
      default: ""
    },
    mask: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    icontStyle() {
      let style = `font-size:${this.size}rpx;`;
      if (this.iconColor) {
        style += `color: ${this.iconColor};`;
      } else if (this.mask) {
        style += "color: #eee;";
      }
      return style;
    },
    loadingStyle() {
      return this.mask ? "background: rgba(0, 0, 0, 0.3);" : "";
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.s($options.icontStyle),
    b: common_vendor.s($options.loadingStyle)
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d980cb9a"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/loading/loading.js.map
