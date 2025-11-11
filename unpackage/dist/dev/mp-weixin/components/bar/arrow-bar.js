"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "arrow-bar",
  props: {
    title: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      colors: [
        "#5daa31",
        "#c7515a",
        "#e03697",
        "#85029b",
        "#c9b455",
        "#326eb6"
      ]
    };
  },
  computed: {
    textColor() {
      let hash = 0;
      for (var i = 0; i < this.title.length; i++) {
        hash += this.title.charCodeAt(i);
      }
      return this.colors[hash % this.colors.length];
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.n($props.icon),
    b: $options.textColor,
    c: common_vendor.t($props.title),
    d: common_vendor.p({
      type: "right",
      size: "16"
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b22ddecd"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/bar/arrow-bar.js.map
