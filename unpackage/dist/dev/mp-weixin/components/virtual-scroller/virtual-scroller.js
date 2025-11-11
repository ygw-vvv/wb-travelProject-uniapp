"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "virtual-scroller",
  data() {
    return {
      page: 1,
      isInitEvent: false,
      lockTip: false
    };
  },
  props: {
    height: {
      type: String,
      default: "60vh"
    },
    items: {
      type: Array
    },
    size: {
      type: Number,
      default: 30
    }
  },
  methods: {
    onScrollToBottom(e) {
      if (this.showMaxIdx >= this.items.length) {
        this.showTip();
      } else {
        this.page++;
      }
    },
    showTip() {
      common_vendor.index.showToast({
        title: "已滚动至底部",
        icon: "none"
      });
    }
  },
  computed: {
    showMaxIdx() {
      return Math.min(this.page * this.size, this.items.length);
    },
    showItems() {
      return this.items.slice(0, this.showMaxIdx);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($options.showItems, (item, idx, i0) => {
      return {
        a: "d-" + i0,
        b: common_vendor.r("d", {
          item
        }, i0),
        c: idx
      };
    }),
    b: $props.height,
    c: common_vendor.o((...args) => $options.onScrollToBottom && $options.onScrollToBottom(...args))
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/virtual-scroller/virtual-scroller.js.map
