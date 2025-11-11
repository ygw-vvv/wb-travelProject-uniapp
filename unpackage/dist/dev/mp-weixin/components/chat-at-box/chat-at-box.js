"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "chat-at-box",
  props: {
    ownerId: {
      type: Number
    },
    members: {
      type: Array
    }
  },
  data() {
    return {
      searchText: "",
      showMembers: []
    };
  },
  methods: {
    init(atUserIds) {
      this.showMembers = [];
      let userId = this.userStore.userInfo.id;
      if (this.ownerId == userId) {
        this.showMembers.push({
          userId: -1,
          showNickName: "全体成员"
        });
      }
      this.members.forEach((m) => {
        if (!m.quit && m.userId != userId) {
          m.checked = atUserIds.indexOf(m.userId) >= 0;
          this.showMembers.push(m);
        }
      });
    },
    open() {
      this.$refs.popup.open();
    },
    onSwitchChecked(member) {
      member.checked = !member.checked;
    },
    onClean() {
      this.showMembers.forEach((m) => {
        m.checked = false;
      });
    },
    onOk() {
      this.$refs.popup.close();
    },
    onChange(e) {
      if (!e.show) {
        this.$emit("complete", this.atUserIds);
      }
    }
  },
  computed: {
    atUserIds() {
      return this.showMembers.filter((m) => m.checked).map((m) => m.userId);
    },
    checkedMembers() {
      return this.showMembers.filter((m) => m.checked);
    },
    memberItems() {
      return this.showMembers.filter((m) => m.showNickName.includes(this.searchText));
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
    b: common_vendor.t($options.atUserIds.length),
    c: common_vendor.o(($event) => $options.onOk()),
    d: common_vendor.f($options.checkedMembers, (m, k0, i0) => {
      return {
        a: "4a0f0007-1-" + i0 + ",4a0f0007-0",
        b: common_vendor.p({
          name: m.showNickName,
          url: m.headImage,
          size: "mini"
        }),
        c: m.userId
      };
    }),
    e: $options.atUserIds.length > 0,
    f: common_vendor.o(($event) => $data.searchText = $event),
    g: common_vendor.p({
      cancelButton: "none",
      radius: "100",
      placeholder: "搜索",
      modelValue: $data.searchText
    }),
    h: common_vendor.w(({
      item
    }, s0, i0) => {
      return {
        a: "4a0f0007-4-" + i0 + ",4a0f0007-3",
        b: common_vendor.p({
          name: item.showNickName,
          online: item.online,
          url: item.headImage,
          size: "small"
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
      vueId: "4a0f0007-3,4a0f0007-0"
    }),
    i: common_vendor.p({
      items: $options.memberItems
    }),
    j: common_vendor.sr("popup", "4a0f0007-0"),
    k: common_vendor.o($options.onChange),
    l: common_vendor.p({
      type: "bottom"
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4a0f0007"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/chat-at-box/chat-at-box.js.map
