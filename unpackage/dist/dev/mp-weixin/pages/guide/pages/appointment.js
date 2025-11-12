"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      mapSelectorVisible: false,
      userInfo: {
        avatar: "/static/test/1.jpg",
        name: "王小二",
        level: "五级美食向导",
        age: 30,
        height: 168,
        weight: 60
      },
      destination: "",
      phone: "14725883699",
      selectedDate: "",
      // 当前选择的日期
      minDate: "",
      // 最小可选日期（今天）
      maxDate: "2030-12-31",
      // 最大可选日期
      duration: 1,
      projects: ["景点", "景点", "景点", "景点", "景点", "景点", "景点", "景点", "景点", "景点"],
      selectedProject: 0,
      fee: 258,
      insurancePrice: 258,
      isInsuranceSelected: true
    };
  },
  computed: {
    totalPrice() {
      return this.fee + (this.isInsuranceSelected ? this.insurancePrice : 0);
    }
  },
  mounted() {
    const now = /* @__PURE__ */ new Date();
    this.minDate = now.toISOString().split("T")[0];
  },
  methods: {
    decreaseDuration() {
      if (this.duration > 1) {
        this.duration--;
      }
    },
    increaseDuration() {
      this.duration++;
    },
    onDateChange(e) {
      common_vendor.index.__f__("log", "at pages/guide/pages/appointment.vue:144", e.detail.date);
      this.selectedDate = e.detail.date;
    },
    selectProject(index) {
      this.selectedProject = index;
    },
    // 打开地图选择器
    showMapSelector() {
      common_vendor.wx$1.chooseLocation({
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/guide/pages/appointment.vue:154", res);
          this.destination = res.name;
        }
      });
    },
    navigateBack() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  _easycom_uni_datetime_picker2();
}
const _easycom_uni_datetime_picker = () => "../../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
if (!Math) {
  _easycom_uni_datetime_picker();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$2,
    b: common_vendor.o((...args) => $options.navigateBack && $options.navigateBack(...args)),
    c: $data.userInfo.avatar,
    d: common_vendor.t($data.userInfo.name),
    e: common_vendor.t($data.userInfo.level),
    f: common_vendor.t($data.userInfo.age),
    g: common_vendor.t($data.userInfo.height),
    h: common_vendor.t($data.userInfo.weight),
    i: common_vendor.t($data.destination || "请输入选择目的地"),
    j: common_vendor.o((...args) => $options.showMapSelector && $options.showMapSelector(...args)),
    k: common_vendor.t($data.phone),
    l: common_assets._imports_1$1,
    m: common_vendor.o((...args) => $options.decreaseDuration && $options.decreaseDuration(...args)),
    n: common_vendor.t($data.duration),
    o: common_assets._imports_2$1,
    p: common_vendor.o((...args) => $options.increaseDuration && $options.increaseDuration(...args)),
    q: common_vendor.o($options.onDateChange),
    r: common_vendor.o(($event) => $data.selectedDate = $event),
    s: common_vendor.p({
      type: "date",
      start: $data.minDate,
      end: $data.maxDate,
      placeholder: "请选择预约日期",
      border: false,
      modelValue: $data.selectedDate
    }),
    t: common_vendor.f($data.projects, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.selectedProject === index ? 1 : "",
        c: common_vendor.o(($event) => $options.selectProject(index), index),
        d: index
      };
    }),
    v: common_vendor.t($data.fee),
    w: common_vendor.t($data.insurancePrice),
    x: common_vendor.t($options.totalPrice)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9cb47b4a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/guide/pages/appointment.js.map
