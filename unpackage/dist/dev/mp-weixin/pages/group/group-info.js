"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      groupId: null,
      group: {},
      groupMembers: []
    };
  },
  methods: {
    onFocusSearch() {
    },
    onInviteMember() {
      common_vendor.index.navigateTo({
        url: `/pages/group/group-invite?id=${this.groupId}`
      });
    },
    onRemoveMember() {
      let hideIds = [this.group.ownerId];
      this.$refs.removeSelector.init([], [], hideIds);
      this.$refs.removeSelector.open();
    },
    onRemoveComplete(userIds) {
      let data = {
        groupId: this.group.id,
        userIds
      };
      this.$http({
        url: "/group/members/remove",
        method: "DELETE",
        data
      }).then(() => {
        this.loadGroupMembers();
        common_vendor.index.showToast({
          title: `您移除了${userIds.length}位成员`,
          icon: "none"
        });
      });
    },
    onShowMoreMmeber() {
      common_vendor.index.navigateTo({
        url: `/pages/group/group-member?id=${this.groupId}`
      });
    },
    onEditGroup() {
      common_vendor.index.navigateTo({
        url: `/pages/group/group-edit?id=${this.groupId}`
      });
    },
    onSendMessage() {
      let chat = {
        type: "GROUP",
        targetId: this.group.id,
        showName: this.group.showGroupName,
        headImage: this.group.headImageThumb,
        isDnd: this.group.isDnd
      };
      this.chatStore.openChat(chat);
      let chatIdx = this.chatStore.findChatIdx(chat);
      common_vendor.index.navigateTo({
        url: "/pages/chat/chat-box?chatIdx=" + chatIdx
      });
    },
    onQuitGroup() {
      common_vendor.index.showModal({
        title: "确认退出?",
        content: `退出群聊后将不再接受群里的消息，确认退出吗?`,
        success: (res) => {
          if (res.cancel)
            return;
          this.$http({
            url: `/group/quit/${this.groupId}`,
            method: "DELETE"
          }).then(() => {
            common_vendor.index.showToast({
              title: `您退出了群聊'${this.group.name}'`,
              icon: "none"
            });
            setTimeout(() => {
              common_vendor.index.switchTab({
                url: "/pages/group/group"
              });
              this.groupStore.removeGroup(this.groupId);
              this.chatStore.removeGroupChat(this.groupId);
            }, 1500);
          });
        }
      });
    },
    onDissolveGroup() {
      common_vendor.index.showModal({
        title: "确认解散?",
        content: `确认要解散群聊'${this.group.name}'吗?`,
        success: (res) => {
          if (res.cancel)
            return;
          this.$http({
            url: `/group/delete/${this.groupId}`,
            method: "delete"
          }).then(() => {
            common_vendor.index.showToast({
              title: `您解散了群聊'${this.group.name}'`,
              icon: "none"
            });
            setTimeout(() => {
              common_vendor.index.switchTab({
                url: "/pages/group/group"
              });
              this.groupStore.removeGroup(this.groupId);
              this.chatStore.removeGroupChat(this.groupId);
            }, 1500);
          });
        }
      });
    },
    onDndChange(e) {
      let isDnd = e.detail.value;
      let groupId = this.group.id;
      let formData = {
        groupId,
        isDnd
      };
      this.$http({
        url: "/group/dnd",
        method: "PUT",
        data: formData
      }).then(() => {
        this.groupStore.setDnd(groupId, isDnd);
        let chat = this.chatStore.findChatByGroup(groupId);
        if (chat) {
          this.chatStore.setDnd(chat, isDnd);
        }
      });
    },
    onCleanMessage() {
      common_vendor.index.showModal({
        title: "清空聊天记录",
        content: `确认删除群聊'${this.group.name}'的聊天记录吗?`,
        confirmText: "确认",
        success: (res) => {
          if (res.cancel) {
            return;
          }
          this.chatStore.cleanMessage(this.chatIdx);
          common_vendor.index.showToast({
            title: `您清空了'${this.group.name}'的聊天记录`,
            icon: "none"
          });
        }
      });
    },
    loadGroupInfo() {
      this.$http({
        url: `/group/find/${this.groupId}`,
        method: "GET"
      }).then((group) => {
        this.group = group;
        this.chatStore.updateChatFromGroup(group);
        this.groupStore.updateGroup(group);
      });
    },
    loadGroupMembers() {
      this.$http({
        url: `/group/members/${this.groupId}`,
        method: "GET"
      }).then((members) => {
        this.groupMembers = members.filter((m) => !m.quit);
      });
    }
  },
  computed: {
    ownerName() {
      let member = this.groupMembers.find((m) => m.userId == this.group.ownerId);
      return member && member.showNickName;
    },
    isOwner() {
      return this.group.ownerId == this.userStore.userInfo.id;
    },
    showMaxIdx() {
      return this.isOwner ? 8 : 9;
    },
    chatIdx() {
      let chat = this.chatStore.findChatByGroup(this.groupId);
      if (chat) {
        return this.chatStore.findChatIdx(chat);
      }
      return -1;
    }
  },
  onLoad(options) {
    this.groupId = options.id;
    this.loadGroupInfo(options.id);
    this.loadGroupMembers(options.id);
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _component_switch_bar = common_vendor.resolveComponent("switch-bar");
  const _component_bar_group = common_vendor.resolveComponent("bar-group");
  const _component_arrow_bar = common_vendor.resolveComponent("arrow-bar");
  const _component_btn_bar = common_vendor.resolveComponent("btn-bar");
  const _easycom_group_member_selector2 = common_vendor.resolveComponent("group-member-selector");
  (_easycom_nav_bar2 + _easycom_head_image2 + _easycom_uni_icons2 + _component_switch_bar + _component_bar_group + _component_arrow_bar + _component_btn_bar + _easycom_group_member_selector2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_head_image = () => "../../components/head-image/head-image.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_group_member_selector = () => "../../components/group-member-selector/group-member-selector.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_head_image + _easycom_uni_icons + _easycom_group_member_selector)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      back: true
    }),
    b: !$data.group.quit
  }, !$data.group.quit ? common_vendor.e({
    c: common_vendor.f($data.groupMembers, (member, idx, i0) => {
      return common_vendor.e({
        a: idx < $options.showMaxIdx
      }, idx < $options.showMaxIdx ? {
        b: member.userId,
        c: "31ba72e2-1-" + i0,
        d: common_vendor.p({
          id: member.userId,
          name: member.showNickName,
          url: member.headImage,
          size: "small",
          online: member.online
        }),
        e: common_vendor.t(member.showNickName)
      } : {}, {
        f: idx
      });
    }),
    d: common_vendor.p({
      type: "plusempty",
      color: "#888888"
    }),
    e: common_vendor.o(($event) => $options.onInviteMember()),
    f: $options.isOwner
  }, $options.isOwner ? {
    g: common_vendor.o(($event) => $options.onRemoveMember())
  } : {}, {
    h: common_vendor.t(`查看全部群成员${$data.groupMembers.length}人`),
    i: common_vendor.o(($event) => $options.onShowMoreMmeber())
  }) : {}, {
    j: common_vendor.t($data.group.name),
    k: common_vendor.t($options.ownerName),
    l: common_vendor.t($data.group.remarkGroupName),
    m: common_vendor.t($data.group.showNickName),
    n: $data.group.notice
  }, $data.group.notice ? {} : {}, {
    o: $data.group.notice
  }, $data.group.notice ? {
    p: common_vendor.t($data.group.notice)
  } : {}, {
    q: !$data.group.quit
  }, !$data.group.quit ? {
    r: common_vendor.o(($event) => $options.onEditGroup())
  } : {}, {
    s: !$data.group.quit
  }, !$data.group.quit ? {
    t: common_vendor.o($options.onDndChange),
    v: common_vendor.p({
      title: "消息免打扰",
      checked: $data.group.isDnd
    })
  } : {}, {
    w: !$data.group.quit && $options.chatIdx >= 0
  }, !$data.group.quit && $options.chatIdx >= 0 ? {
    x: common_vendor.o(($event) => $options.onCleanMessage()),
    y: common_vendor.p({
      title: "清空聊天记录"
    })
  } : {}, {
    z: !$data.group.quit
  }, !$data.group.quit ? common_vendor.e({
    A: common_vendor.o(($event) => $options.onSendMessage()),
    B: common_vendor.p({
      type: "primary",
      title: "发送消息"
    }),
    C: !$options.isOwner
  }, !$options.isOwner ? {
    D: common_vendor.o(($event) => $options.onQuitGroup()),
    E: common_vendor.p({
      type: "danger",
      title: "退出群聊"
    })
  } : {}, {
    F: $options.isOwner
  }, $options.isOwner ? {
    G: common_vendor.o(($event) => $options.onDissolveGroup()),
    H: common_vendor.p({
      type: "danger",
      title: "解散群聊"
    })
  } : {}) : {}, {
    I: common_vendor.sr("removeSelector", "31ba72e2-11"),
    J: common_vendor.o($options.onRemoveComplete),
    K: common_vendor.p({
      members: $data.groupMembers,
      group: $data.group
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/group/group-info.js.map
