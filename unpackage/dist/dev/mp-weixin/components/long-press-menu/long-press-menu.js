"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "long-press-menu",
  data() {
    return {
      isShowMenu: false,
      isTouchMove: false,
      style: ""
    };
  },
  props: {
    items: {
      type: Array
    }
  },
  methods: {
    onLongPress(e) {
      if (this.isTouchMove) {
        return;
      }
      common_vendor.index.getSystemInfo({
        success: (res) => {
          let touches = e.touches[0];
          let style = "";
          if (touches.clientY > res.windowHeight / 2) {
            style = `bottom:${res.windowHeight - touches.clientY + 20}px;`;
          } else {
            style = `top:${touches.clientY + 20}px;`;
          }
          if (touches.clientX > res.windowWidth / 2) {
            style += `right:${res.windowWidth - touches.clientX}px;`;
          } else {
            style += `left:${touches.clientX}px;`;
          }
          this.menuStyle = style;
          this.$nextTick(() => {
            this.isShowMenu = true;
          });
          this.menuTouch = touches;
        }
      });
    },
    onTouchMove(e) {
      this.isTouchMove = true;
      let touches = e.touches[0];
      if (Math.abs(touches.clientX - this.menuTouch.clientX) > 50 || Math.abs(touches.clientY - this.menuTouch.clientY) > 50) {
        this.onClose();
      }
    },
    onTouchEnd() {
      this.isTouchMove = false;
    },
    onSelectMenu(item) {
      this.$emit("select", item);
      this.isShowMenu = false;
    },
    onClose() {
      this.isShowMenu = false;
    },
    itemStyle(item) {
      if (item.color) {
        return `color:${item.color};`;
      }
      return `color:#000;`;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(($event) => $options.onLongPress($event)),
    b: common_vendor.o((...args) => $options.onTouchMove && $options.onTouchMove(...args)),
    c: common_vendor.o((...args) => $options.onTouchEnd && $options.onTouchEnd(...args)),
    d: $data.isShowMenu
  }, $data.isShowMenu ? {
    e: common_vendor.o(($event) => $options.onClose()),
    f: common_vendor.o(() => {
    })
  } : {}, {
    g: $data.isShowMenu
  }, $data.isShowMenu ? {
    h: common_vendor.f($props.items, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.s($options.itemStyle(item)),
        c: item.key,
        d: common_vendor.o(($event) => $options.onSelectMenu(item), item.key)
      };
    }),
    i: common_vendor.s(_ctx.menuStyle)
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f8cd5c6f"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/long-press-menu/long-press-menu.js.map
