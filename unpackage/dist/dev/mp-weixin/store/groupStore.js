"use strict";
const common_vendor = require("../common/vendor.js");
const common_request = require("../common/request.js");
const useGroupStore = common_vendor.defineStore("groupStore", {
  state: () => {
    return {
      groupMap: /* @__PURE__ */ new Map()
    };
  },
  actions: {
    setGroups(groups) {
      this.groupMap.clear();
      groups.forEach((g) => this.groupMap.set(g.id, g));
    },
    addGroup(group) {
      this.groupMap.set(group.id, group);
    },
    removeGroup(id) {
      this.groupMap.get(id).quit = true;
    },
    updateGroup(group) {
      this.groupMap.set(group.id, group);
    },
    setDnd(id, isDnd) {
      this.groupMap.get(id).isDnd = isDnd;
    },
    clear() {
      this.groupMap.clear();
    },
    loadGroup() {
      return new Promise((resolve, reject) => {
        common_request.request({
          url: "/group/list",
          method: "GET"
        }).then((groups) => {
          this.setGroups(groups);
          resolve();
        }).catch((res) => {
          reject(res);
        });
      });
    }
  },
  getters: {
    groups: (state) => {
      return Array.from(state.groupMap.values());
    },
    findGroup: (state) => (id) => {
      return state.groupMap.get(id);
    },
    isGroup: (state) => (id) => {
      let group = state.findGroup(id);
      return group && !group.quit;
    }
  }
});
exports.useGroupStore = useGroupStore;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/groupStore.js.map
