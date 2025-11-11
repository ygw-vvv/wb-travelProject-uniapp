"use strict";
const uni_modules_uviewPlus_libs_vue = require("../../libs/vue.js");
const uni_modules_uviewPlus_libs_config_props = require("../../libs/config/props.js");
const props = uni_modules_uviewPlus_libs_vue.defineMixin({
  props: {
    // 列表锚点文本内容
    text: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexAnchor.text
    },
    // 列表锚点文字颜色
    color: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexAnchor.color
    },
    // 列表锚点文字大小，单位默认px
    size: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexAnchor.size
    },
    // 列表锚点背景颜色
    bgColor: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexAnchor.bgColor
    },
    // 列表锚点高度，单位默认px
    height: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexAnchor.height
    }
  }
});
exports.props = props;
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uview-plus/components/u-index-anchor/props.js.map
