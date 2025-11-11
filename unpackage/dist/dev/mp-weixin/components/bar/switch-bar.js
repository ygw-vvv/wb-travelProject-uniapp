"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "switch-bar",
  props: {
    title: {
      type: String,
      required: true
    },
    checked: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      value: this.checked
    };
  },
  methods: {
    onChange(e) {
      this.value = true;
      setTimeout(() => {
        this.value = false;
      }, 100);
      this.$emit("change", e);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($props.title),
    b: $props.checked,
    c: common_vendor.o((...args) => $options.onChange && $options.onChange(...args))
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6d6dc2d1"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/bar/switch-bar.js.map
