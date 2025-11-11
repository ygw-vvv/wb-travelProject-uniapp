"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "chat-group-readed",
  data() {
    return {
      items: ["已读", "未读"],
      current: 0,
      readedMembers: [],
      unreadMembers: []
    };
  },
  props: {
    msgInfo: {
      type: Object,
      required: true
    },
    groupMembers: {
      type: Array
    }
  },
  methods: {
    open() {
      this.$refs.popup.open();
      this.loadReadedUser();
    },
    loadReadedUser() {
      this.readedMembers = [];
      this.unreadMembers = [];
      this.$http({
        url: `/message/group/findReadedUsers?groupId=${this.msgInfo.groupId}&messageId=${this.msgInfo.id}`,
        method: "Get"
      }).then((userIds) => {
        this.groupMembers.forEach((member) => {
          if (member.userId == this.msgInfo.sendId || member.quit) {
            return;
          }
          if (userIds.find((userId) => member.userId == userId)) {
            this.readedMembers.push(member);
          } else {
            this.unreadMembers.push(member);
          }
        });
        this.items[0] = `已读(${this.readedMembers.length})`;
        this.items[1] = `未读(${this.unreadMembers.length})`;
        let chatInfo = {
          type: "GROUP",
          targetId: this.msgInfo.groupId
        };
        let msgInfo = {
          id: this.msgInfo.id,
          groupId: this.msgInfo.groupId,
          readedCount: this.readedMembers.length
        };
        this.chatStore.updateMessage(msgInfo, chatInfo);
      });
    },
    onClickItem(e) {
      this.current = e.currentIndex;
    }
  }
};
if (!Array) {
  const _easycom_uni_segmented_control2 = common_vendor.resolveComponent("uni-segmented-control");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_virtual_scroller2 = common_vendor.resolveComponent("virtual-scroller");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_segmented_control2 + _easycom_head_image2 + _easycom_virtual_scroller2 + _easycom_uni_popup2)();
}
const _easycom_uni_segmented_control = () => "../../uni_modules/uni-segmented-control/components/uni-segmented-control/uni-segmented-control.js";
const _easycom_head_image = () => "../head-image/head-image.js";
const _easycom_virtual_scroller = () => "../virtual-scroller/virtual-scroller.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_segmented_control + _easycom_head_image + _easycom_virtual_scroller + _easycom_uni_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.onClickItem),
    b: common_vendor.p({
      current: $data.current,
      values: $data.items,
      ["style-type"]: "button"
    }),
    c: $data.current === 0
  }, $data.current === 0 ? {
    d: common_vendor.w(({
      item
    }, s0, i0) => {
      return {
        a: "9a80f5fc-3-" + i0 + ",9a80f5fc-2",
        b: common_vendor.p({
          name: item.showNickName,
          online: item.online,
          url: item.headImage,
          size: 90
        }),
        c: common_vendor.t(item.showNickName),
        d: i0,
        e: s0
      };
    }, {
      name: "d",
      path: "d",
      vueId: "9a80f5fc-2,9a80f5fc-0"
    }),
    e: common_vendor.p({
      items: $data.readedMembers
    })
  } : {}, {
    f: $data.current === 1
  }, $data.current === 1 ? {
    g: common_vendor.w(({
      item
    }, s0, i0) => {
      return {
        a: "9a80f5fc-5-" + i0 + ",9a80f5fc-4",
        b: common_vendor.p({
          name: item.showNickName,
          online: item.online,
          url: item.headImage,
          size: 90
        }),
        c: common_vendor.t(item.showNickName),
        d: i0,
        e: s0
      };
    }, {
      name: "d",
      path: "g",
      vueId: "9a80f5fc-4,9a80f5fc-0"
    }),
    h: common_vendor.p({
      items: $data.unreadMembers
    })
  } : {}, {
    i: common_vendor.sr("popup", "9a80f5fc-0"),
    j: common_vendor.p({
      type: "bottom"
    })
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9a80f5fc"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/chat-group-readed/chat-group-readed.js.map
