"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      groupId: null,
      searchText: "",
      groupMembers: [],
      friendItems: []
    };
  },
  methods: {
    onInviteFriends() {
      let inviteVo = {
        groupId: this.groupId,
        friendIds: []
      };
      this.friendItems.forEach((f) => {
        if (f.checked && !f.disabled) {
          inviteVo.friendIds.push(f.id);
        }
      });
      if (inviteVo.friendIds.length > 0) {
        this.$http({
          url: "/group/invite",
          method: "POST",
          data: inviteVo
        }).then(() => {
          common_vendor.index.showToast({
            title: "邀请成功",
            icon: "none"
          });
          setTimeout(() => {
            let pages = getCurrentPages();
            let prevPage = pages[pages.length - 2];
            prevPage.$vm.loadGroupMembers();
            common_vendor.index.navigateBack();
          }, 1e3);
        });
      }
    },
    onShowUserInfo(userId) {
      common_vendor.index.navigateTo({
        url: "/pages/common/user-info?id=" + userId
      });
    },
    onSwitchChecked(friend) {
      if (!friend.disabled) {
        friend.checked = !friend.checked;
      }
    },
    initFriendItems() {
      this.friendItems = [];
      let friends = this.friendStore.friends;
      friends.filter((f) => !f.deleted).forEach((f) => {
        let item = {
          id: f.id,
          headImage: f.headImage,
          nickName: f.nickName,
          online: f.online
        };
        item.disabled = this.isGroupMember(f.id);
        item.checked = item.disabled;
        this.friendItems.push(item);
      });
    },
    loadGroupMembers(id) {
      this.$http({
        url: `/group/members/${id}`,
        method: "GET"
      }).then((members) => {
        this.groupMembers = members.filter((m) => !m.quit);
        this.initFriendItems();
      });
    },
    isGroupMember(id) {
      return this.groupMembers.some((m) => m.userId == id);
    }
  },
  computed: {
    inviteSize() {
      return this.friendItems.filter((f) => !f.disabled && f.checked).length;
    },
    showFriends() {
      return this.friendItems.filter((f) => f.nickName.includes(this.searchText));
    }
  },
  onLoad(options) {
    this.groupId = options.id;
    this.loadGroupMembers(options.id);
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_friend_item2 = common_vendor.resolveComponent("friend-item");
  const _easycom_virtual_scroller2 = common_vendor.resolveComponent("virtual-scroller");
  (_easycom_nav_bar2 + _easycom_uni_search_bar2 + _easycom_friend_item2 + _easycom_virtual_scroller2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_friend_item = () => "../../components/friend-item/friend-item.js";
const _easycom_virtual_scroller = () => "../../components/virtual-scroller/virtual-scroller.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_uni_search_bar + _easycom_friend_item + _easycom_virtual_scroller)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      back: true
    }),
    b: common_vendor.o(($event) => $data.searchText = $event),
    c: common_vendor.p({
      radius: "100",
      cancelButton: "none",
      placeholder: "输入好友昵称搜索",
      modelValue: $data.searchText
    }),
    d: common_vendor.w(({
      item
    }, s0, i0) => {
      return {
        a: common_vendor.o(($event) => $options.onSwitchChecked(item)),
        b: item.disabled,
        c: item.checked,
        d: common_vendor.o(($event) => $options.onSwitchChecked(item)),
        e: "fd91ec59-3-" + i0 + ",fd91ec59-2",
        f: common_vendor.p({
          friend: item,
          detail: false
        }),
        g: i0,
        h: s0
      };
    }, {
      name: "d",
      path: "d",
      vueId: "fd91ec59-2"
    }),
    e: common_vendor.p({
      height: "100%",
      items: $options.showFriends
    }),
    f: common_vendor.t($options.inviteSize),
    g: $options.inviteSize == 0,
    h: common_vendor.o(($event) => $options.onInviteFriends())
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-fd91ec59"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/group/group-invite.js.map
