"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "group-member-selector",
  props: {
    group: {
      type: Object
    },
    members: {
      type: Array
    },
    maxSize: {
      type: Number,
      default: 50
    }
  },
  data() {
    return {
      searchText: ""
    };
  },
  methods: {
    init(checkedIds, lockedIds, hideIds) {
      this.members.forEach((m) => {
        m.checked = checkedIds.indexOf(m.userId) >= 0;
        m.locked = lockedIds.indexOf(m.userId) >= 0;
        m.hide = hideIds.indexOf(m.userId) >= 0;
      });
    },
    open() {
      this.$refs.popup.open();
    },
    onSwitchChecked(m) {
      if (!m.locked) {
        m.checked = !m.checked;
      }
      if (this.maxSize > 0 && this.checkedIds.length > this.maxSize) {
        m.checked = false;
        common_vendor.index.showToast({
          title: `最多选择${this.maxSize}位用户`,
          icon: "none"
        });
      }
    },
    onClean() {
      this.members.forEach((m) => {
        if (!m.locked && m.checked) {
          m.checked = false;
        }
      });
    },
    onOk() {
      this.$refs.popup.close();
      this.$emit("complete", this.checkedIds);
    }
  },
  computed: {
    checkedIds() {
      return this.checkedMembers.map((m) => m.userId);
    },
    checkedMembers() {
      return this.members.filter((m) => !m.quit && !m.hide && m.checked);
    },
    showMembers() {
      return this.members.filter((m) => !m.quit && !m.hide && m.showNickName.includes(this.searchText));
    }
  }
};
if (!Array) {
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_virtual_scroller2 = common_vendor.resolveComponent("virtual-scroller");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_head_image2 + _easycom_uni_search_bar2 + _easycom_virtual_scroller2 + _easycom_uni_popup2)();
}
const _easycom_head_image = () => "../head-image/head-image.js";
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_virtual_scroller = () => "../virtual-scroller/virtual-scroller.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_head_image + _easycom_uni_search_bar + _easycom_virtual_scroller + _easycom_uni_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $options.onClean()),
    b: common_vendor.t($options.checkedIds.length),
    c: common_vendor.o(($event) => $options.onOk()),
    d: common_vendor.f($options.checkedMembers, (m, k0, i0) => {
      return {
        a: "f693a839-1-" + i0 + ",f693a839-0",
        b: common_vendor.p({
          name: m.showNickName,
          url: m.headImage,
          size: 60
        }),
        c: m.userId
      };
    }),
    e: $options.checkedIds.length > 0,
    f: common_vendor.o(($event) => $data.searchText = $event),
    g: common_vendor.p({
      cancelButton: "none",
      placeholder: "搜索",
      modelValue: $data.searchText
    }),
    h: common_vendor.w(({
      item
    }, s0, i0) => {
      return {
        a: "f693a839-4-" + i0 + ",f693a839-3",
        b: common_vendor.p({
          name: item.showNickName,
          online: item.online,
          url: item.headImage,
          size: 90
        }),
        c: common_vendor.t(item.showNickName),
        d: item.checked,
        e: item.locked,
        f: common_vendor.o(($event) => $options.onSwitchChecked(item)),
        g: common_vendor.o(($event) => $options.onSwitchChecked(item)),
        h: i0,
        i: s0
      };
    }, {
      name: "d",
      path: "h",
      vueId: "f693a839-3,f693a839-0"
    }),
    i: common_vendor.p({
      items: $options.showMembers
    }),
    j: common_vendor.sr("popup", "f693a839-0"),
    k: common_vendor.p({
      type: "bottom"
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f693a839"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/group-member-selector/group-member-selector.js.map
