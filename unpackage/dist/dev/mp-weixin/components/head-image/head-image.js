"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "head-image",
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
  props: {
    id: {
      type: Number
    },
    size: {
      type: [Number, String],
      default: "default"
    },
    url: {
      type: String
    },
    name: {
      type: String,
      default: null
    },
    radius: {
      type: String,
      default: "50%"
    },
    online: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    showUserInfo(e) {
      if (this.id && this.id > 0) {
        common_vendor.index.navigateTo({
          url: "/pages/common/user-info?id=" + this.id
        });
      }
    }
  },
  computed: {
    _size() {
      if (typeof this.size === "number") {
        return this.size;
      } else if (typeof this.size === "string") {
        return {
          "default": 96,
          "small": 84,
          "smaller": 72,
          "mini": 60,
          "minier": 48,
          "lage": 108,
          "lager": 120
        }[this.size];
      }
    },
    avatarImageStyle() {
      return `width:${this._size}rpx;
					height:${this._size}rpx;`;
    },
    avatarTextStyle() {
      return `width: ${this._size}rpx;
					height:${this._size}rpx;
					background: linear-gradient(145deg,#ffffff20 25%,#00000060),${this.textColor};
					font-size:${this._size * 0.45}rpx;
					border-radius: ${this.radius};
					`;
    },
    textColor() {
      if (!this.name) {
        return "#fff";
      }
      let hash = 0;
      for (var i = 0; i < this.name.length; i++) {
        hash += this.name.charCodeAt(i);
      }
      return this.colors[hash % this.colors.length];
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  var _a;
  return common_vendor.e({
    a: $props.url
  }, $props.url ? {
    b: $props.url,
    c: common_vendor.s($options.avatarImageStyle)
  } : {}, {
    d: !$props.url
  }, !$props.url ? {
    e: common_vendor.t((_a = $props.name) == null ? void 0 : _a.substring(0, 1).toUpperCase()),
    f: common_vendor.s($options.avatarTextStyle)
  } : {}, {
    g: $props.online
  }, $props.online ? {} : {}, {
    h: common_vendor.o(($event) => $options.showUserInfo($event)),
    i: $props.name
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-aff6adc6"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/head-image/head-image.js.map
