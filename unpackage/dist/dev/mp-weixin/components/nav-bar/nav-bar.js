"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "nav-bar",
  props: {
    back: {
      type: Boolean,
      default: false
    },
    title: {
      type: Boolean,
      default: true
    },
    search: {
      type: Boolean,
      default: false
    },
    add: {
      type: Boolean,
      default: false
    },
    more: {
      type: Boolean,
      default: false
    },
    iconFontSize: {
      type: Number,
      default: 24
    }
  },
  data() {
    return {};
  },
  computed: {
    height() {
    }
  },
  methods: {
    handleBackClick() {
      common_vendor.index.navigateBack({
        delta: 1
      });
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
  return common_vendor.e({
    a: $props.title
  }, $props.title ? {} : {}, {
    b: $props.search
  }, $props.search ? {
    c: common_vendor.o(($event) => _ctx.$emit("search")),
    d: common_vendor.p({
      type: "search",
      size: $props.iconFontSize
    })
  } : {}, {
    e: $props.add
  }, $props.add ? {
    f: common_vendor.o(($event) => _ctx.$emit("add")),
    g: common_vendor.p({
      type: "plusempty",
      size: $props.iconFontSize
    })
  } : {}, {
    h: $props.more
  }, $props.more ? {
    i: common_vendor.o(($event) => _ctx.$emit("more")),
    j: common_vendor.p({
      type: "more-filled",
      size: $props.iconFontSize
    })
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e9345f2e"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/nav-bar/nav-bar.js.map
