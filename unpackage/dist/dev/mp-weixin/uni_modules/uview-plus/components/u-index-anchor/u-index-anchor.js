"use strict";
const uni_modules_uviewPlus_components_uIndexAnchor_props = require("./props.js");
const uni_modules_uviewPlus_libs_mixin_mpMixin = require("../../libs/mixin/mpMixin.js");
const uni_modules_uviewPlus_libs_mixin_mixin = require("../../libs/mixin/mixin.js");
const uni_modules_uviewPlus_libs_function_index = require("../../libs/function/index.js");
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  name: "u-index-anchor",
  mixins: [uni_modules_uviewPlus_libs_mixin_mpMixin.mpMixin, uni_modules_uviewPlus_libs_mixin_mixin.mixin, uni_modules_uviewPlus_components_uIndexAnchor_props.props],
  data() {
    return {};
  },
  mounted() {
    this.init();
  },
  methods: {
    addUnit: uni_modules_uviewPlus_libs_function_index.addUnit,
    init() {
      const indexList = uni_modules_uviewPlus_libs_function_index.$parent.call(this, "u-index-list");
      if (!indexList) {
        return uni_modules_uviewPlus_libs_function_index.error("u-index-anchor必须要搭配u-index-list组件使用");
      }
      indexList.anchors.push(this);
      const indexListItem = uni_modules_uviewPlus_libs_function_index.$parent.call(this, "u-index-item");
      if (!indexListItem) {
        return uni_modules_uviewPlus_libs_function_index.error("u-index-anchor必须要搭配u-index-item组件使用");
      }
      indexListItem.id = this.text.charCodeAt(0);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t(_ctx.text),
    b: $options.addUnit(_ctx.size),
    c: _ctx.color,
    d: `u-index-anchor-${_ctx.text}`,
    e: $options.addUnit(_ctx.height),
    f: _ctx.bgColor
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-20d39374"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uview-plus/components/u-index-anchor/u-index-anchor.js.map
