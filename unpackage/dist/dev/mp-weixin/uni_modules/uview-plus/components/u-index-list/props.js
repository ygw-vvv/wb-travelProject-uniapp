"use strict";
const uni_modules_uviewPlus_libs_vue = require("../../libs/vue.js");
const uni_modules_uviewPlus_libs_config_props = require("../../libs/config/props.js");
const props = uni_modules_uviewPlus_libs_vue.defineMixin({
  props: {
    // 右边锚点非激活的颜色
    inactiveColor: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexList.inactiveColor
    },
    // 右边锚点激活的颜色
    activeColor: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexList.activeColor
    },
    // 索引字符列表，数组形式
    indexList: {
      type: Array,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexList.indexList
    },
    // 是否开启锚点自动吸顶
    sticky: {
      type: Boolean,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexList.sticky
    },
    // 自定义导航栏的高度
    customNavHeight: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.indexList.customNavHeight
    }
  }
});
exports.props = props;
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uview-plus/components/u-index-list/props.js.map
