"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      userInfo: {}
    };
  },
  methods: {
    onShowFullImage() {
      let imageUrl = this.userInfo.headImage;
      if (imageUrl) {
        common_vendor.index.previewImage({
          urls: [imageUrl]
        });
      }
    },
    onSendMessage() {
      let chat = {
        type: "PRIVATE",
        targetId: this.userInfo.id,
        showName: this.userInfo.nickName,
        headImage: this.userInfo.headImageThumb
      };
      if (this.isFriend) {
        chat.isDnd = this.friendInfo.isDnd;
      }
      this.chatStore.openChat(chat);
      let chatIdx = this.chatStore.findChatIdx(chat);
      common_vendor.index.navigateTo({
        url: "/pages/chat/chat-box?chatIdx=" + chatIdx
      });
    },
    onAddFriend() {
      this.$http({
        url: "/friend/add?friendId=" + this.userInfo.id,
        method: "POST"
      }).then((data) => {
        let friend = {
          id: this.userInfo.id,
          nickName: this.userInfo.nickName,
          headImage: this.userInfo.headImageThumb,
          online: this.userInfo.online,
          deleted: false
        };
        this.friendStore.addFriend(friend);
        common_vendor.index.showToast({
          title: "对方已成为您的好友",
          icon: "none"
        });
      });
    },
    onDelFriend() {
      common_vendor.index.showModal({
        title: "确认删除",
        content: `确认删除 '${this.userInfo.nickName}',并删除聊天记录吗?`,
        success: (res) => {
          if (res.cancel)
            return;
          this.$http({
            url: `/friend/delete/${this.userInfo.id}`,
            method: "delete"
          }).then((data) => {
            this.friendStore.removeFriend(this.userInfo.id);
            this.chatStore.removePrivateChat(this.userInfo.id);
            common_vendor.index.showToast({
              title: `与 '${this.userInfo.nickName}'的好友关系已解除`,
              icon: "none"
            });
          });
        }
      });
    },
    onCleanMessage() {
      common_vendor.index.showModal({
        title: "清空聊天记录",
        content: `确认删除与'${this.userInfo.nickName}'的聊天记录吗?`,
        confirmText: "确认",
        success: (res) => {
          if (res.cancel)
            return;
          this.chatStore.cleanMessage(this.chatIdx);
          common_vendor.index.showToast({
            title: `您清空了'${this.userInfo.nickName}'的聊天记录`,
            icon: "none"
          });
        }
      });
    },
    onDndChange(e) {
      let isDnd = e.detail.value;
      let friendId = this.userInfo.id;
      let formData = {
        friendId,
        isDnd
      };
      this.$http({
        url: "/friend/dnd",
        method: "PUT",
        data: formData
      }).then(() => {
        this.friendStore.setDnd(friendId, isDnd);
        let chat = this.chatStore.findChatByFriend(friendId);
        if (chat) {
          this.chatStore.setDnd(chat, isDnd);
        }
      });
    },
    updateFriendInfo() {
      if (this.isFriend) {
        let friend = JSON.parse(JSON.stringify(this.friendInfo));
        friend.headImage = this.userInfo.headImageThumb;
        friend.nickName = this.userInfo.nickName;
        this.friendStore.updateFriend(friend);
        this.chatStore.updateChatFromFriend(this.userInfo);
      }
    },
    loadUserInfo(id) {
      this.$http({
        url: "/user/find/" + id,
        method: "GET"
      }).then((user) => {
        this.userInfo = user;
        this.updateFriendInfo();
      });
    }
  },
  computed: {
    isFriend() {
      return this.friendStore.isFriend(this.userInfo.id);
    },
    friendInfo() {
      return this.friendStore.findFriend(this.userInfo.id);
    },
    chatIdx() {
      let chat = this.chatStore.findChatByFriend(this.userInfo.id);
      if (chat) {
        return this.chatStore.findChatIdx(chat);
      }
      return -1;
    }
  },
  onLoad(options) {
    this.loadUserInfo(options.id);
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  const _component_switch_bar = common_vendor.resolveComponent("switch-bar");
  const _component_bar_group = common_vendor.resolveComponent("bar-group");
  const _component_arrow_bar = common_vendor.resolveComponent("arrow-bar");
  const _component_btn_bar = common_vendor.resolveComponent("btn-bar");
  (_easycom_nav_bar2 + _easycom_head_image2 + _easycom_uni_card2 + _component_switch_bar + _component_bar_group + _component_arrow_bar + _component_btn_bar)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_head_image = () => "../../components/head-image/head-image.js";
const _easycom_uni_card = () => "../../uni_modules/uni-card/components/uni-card/uni-card.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_head_image + _easycom_uni_card)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      back: true
    }),
    b: common_vendor.o(($event) => $options.onShowFullImage()),
    c: common_vendor.p({
      name: $data.userInfo.nickName,
      url: $data.userInfo.headImageThumb,
      size: 160
    }),
    d: common_vendor.t($data.userInfo.nickName),
    e: $data.userInfo.sex == 0,
    f: $data.userInfo.sex == 1,
    g: common_vendor.t($data.userInfo.userName),
    h: common_vendor.t($data.userInfo.signature),
    i: common_vendor.p({
      ["is-shadow"]: false,
      ["is-full"]: true,
      border: false
    }),
    j: $options.isFriend
  }, $options.isFriend ? {
    k: common_vendor.o($options.onDndChange),
    l: common_vendor.p({
      title: "消息免打扰",
      checked: $options.friendInfo.isDnd
    })
  } : {}, {
    m: $options.chatIdx >= 0
  }, $options.chatIdx >= 0 ? {
    n: common_vendor.o(($event) => $options.onCleanMessage()),
    o: common_vendor.p({
      title: "清空聊天记录"
    })
  } : {}, {
    p: $options.isFriend,
    q: common_vendor.o(($event) => $options.onSendMessage()),
    r: common_vendor.p({
      type: "primary",
      title: "发送消息"
    }),
    s: !$options.isFriend,
    t: common_vendor.o(($event) => $options.onAddFriend()),
    v: common_vendor.p({
      type: "primary",
      title: "加为好友"
    }),
    w: $options.isFriend,
    x: common_vendor.o(($event) => $options.onDelFriend()),
    y: common_vendor.p({
      type: "danger",
      title: "删除好友"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b2c82734"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/common/user-info.js.map
