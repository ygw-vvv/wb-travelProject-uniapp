"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "CouponList",
  data() {
    return {
      currentTab: "unused",
      tabs: [
        { key: "unused", name: "未使用" },
        { key: "used", name: "已使用" },
        { key: "expired", name: "已过期" },
        { key: "unclaimed", name: "待领取" }
      ],
      coupons: [],
      unclaimedCoupons: []
      // 待领取优惠券
    };
  },
  computed: {
    filteredCoupons() {
      if (this.currentTab === "unused") {
        return this.coupons.filter(
          (coupon) => coupon.status === 0 && !this.isExpired(coupon)
        );
      } else if (this.currentTab === "used") {
        return this.coupons.filter(
          (coupon) => coupon.status === 1
        );
      } else if (this.currentTab === "expired") {
        return this.coupons.filter(
          (coupon) => coupon.status === 2 || this.isExpired(coupon) && coupon.status !== 1
        );
      } else if (this.currentTab === "unclaimed") {
        return this.unclaimedCoupons;
      }
      return [];
    }
  },
  mounted() {
    this.loadData();
  },
  methods: {
    // 加载数据
    loadData() {
      if (this.currentTab === "unclaimed") {
        this.getUnclaimedCouponData();
      } else {
        this.getCouponData();
      }
    },
    // 获取我的优惠券数据
    getCouponData() {
      this.$http({
        url: "/template/mycouponList",
        method: "GET"
      }).then((res) => {
        common_vendor.index.__f__("log", "at pages/mine/coupon.vue:111", "我的优惠券:", res);
        if (res.code === 200) {
          this.coupons = res.rows;
        }
      }).catch((err) => {
        common_vendor.index.__f__("error", "at pages/mine/coupon.vue:116", "获取优惠券数据失败:", err);
      });
    },
    // 获取待领取优惠券数据
    getUnclaimedCouponData() {
      common_vendor.index.__f__("log", "at pages/mine/coupon.vue:122", "获取待领取优惠券数据");
      this.$http({
        url: "/template/list",
        method: "GET"
      }).then((res) => {
        common_vendor.index.__f__("log", "at pages/mine/coupon.vue:127", "待领取优惠券:", res);
        if (res.code === 200) {
          this.unclaimedCoupons = res.rows;
        }
      });
    },
    // 切换筛选 tabs
    switchTab(tab) {
      this.currentTab = tab;
      this.$nextTick(() => {
        this.loadData();
      });
    },
    // 检查优惠券是否过期
    isExpired(coupon) {
      const now = /* @__PURE__ */ new Date();
      const endTime = new Date(coupon.validEnd);
      return endTime < now;
    },
    // 获取优惠券状态class
    getCouponStatusClass(coupon) {
      if (this.currentTab === "unclaimed") {
        return "unclaimed";
      }
      if (coupon.status === 1) {
        return "used";
      } else if (coupon.status === 2 || this.isExpired(coupon)) {
        return "expired";
      } else {
        return "unused";
      }
    },
    // 判断优惠券按钮是否禁用
    isCouponDisabled(coupon) {
      return coupon.status === 1 || coupon.status === 2 || coupon.status === 3 || this.isExpired(coupon);
    },
    // 格式化优惠券金额
    formatAmount(coupon) {
      if (coupon.discountRate && coupon.discountRate > 0) {
        return (coupon.discountRate * 10).toFixed(1);
      }
      if (coupon.discountAmount && coupon.discountAmount > 0) {
        return coupon.discountAmount;
      }
      return 0;
    },
    // 获取金额类型（元/折）
    getAmountType(coupon) {
      if (coupon.discountRate && coupon.discountRate > 0) {
        return "折";
      }
      if (coupon.discountAmount && coupon.discountAmount > 0) {
        return "元";
      }
      return "元";
    },
    // 获取使用条件文本
    getConditionText(coupon) {
      if (coupon.minAmountType === 0) {
        return "无门槛";
      } else {
        return "有门槛";
      }
    },
    // 检查日期范围是否有效
    isValidDateRange(coupon) {
      try {
        const startDate = new Date(coupon.validStart);
        const endDate = new Date(coupon.validEnd);
        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
          return false;
        }
        const formatted = this.formatDateRange(coupon);
        return formatted && formatted !== "NaN.NaN.NaN-NaN.NaN.NaN";
      } catch (e) {
        return false;
      }
    },
    // 格式化日期范围
    formatDateRange(coupon) {
      try {
        const startDate = new Date(coupon.validStart);
        const endDate = new Date(coupon.validEnd);
        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
          return "";
        }
        const format = (date) => {
          const year = date.getFullYear();
          const month = (date.getMonth() + 1).toString().padStart(2, "0");
          const day = date.getDate().toString().padStart(2, "0");
          return `${year}.${month}.${day}`;
        };
        return `${format(startDate)}-${format(endDate)}`;
      } catch (e) {
        return "";
      }
    },
    // 获取优惠券按钮文本
    getCouponButtonText(coupon) {
      if (coupon.status === 1)
        return "已使用";
      if (coupon.status === 2)
        return "已过期";
      if (coupon.status === 3)
        return "已作废";
      if (this.isExpired(coupon))
        return "已过期";
      return "立即使用";
    },
    // 处理优惠券操作（使用等）
    handleCouponAction(coupon) {
      if (this.isCouponDisabled(coupon)) {
        return;
      }
      common_vendor.index.showToast({
        title: "使用优惠券",
        icon: "none"
      });
    },
    // 领取优惠券
    claimCoupon(coupon) {
      common_vendor.index.__f__("log", "at pages/mine/coupon.vue:271", "领取优惠券:", coupon);
      this.$http({
        url: "/template/claimCoupon",
        method: "POST",
        data: {
          templateId: coupon.id
        }
      }).then((res) => {
        if (res.code === 200) {
          common_vendor.index.showToast({
            title: "领取成功",
            icon: "success"
          });
          this.getUnclaimedCouponData();
          this.getCouponData();
        } else {
          common_vendor.index.showToast({
            title: res.msg || "领取失败",
            icon: "none"
          });
        }
      }).catch((err) => {
        common_vendor.index.showToast({
          title: "领取失败",
          icon: "none"
        });
      });
    },
    // 获取空状态文案
    getEmptyMessage() {
      switch (this.currentTab) {
        case "unused":
          return "暂无可用优惠券";
        case "used":
          return "暂无已使用优惠券";
        case "expired":
          return "暂无已过期优惠券";
        case "unclaimed":
          return "暂无待领取优惠券";
        default:
          return "暂无优惠券";
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.tabs, (tab, k0, i0) => {
      return {
        a: common_vendor.t(tab.name),
        b: tab.key,
        c: $data.currentTab === tab.key ? 1 : "",
        d: common_vendor.o(($event) => $options.switchTab(tab.key), tab.key)
      };
    }),
    b: $options.filteredCoupons.length > 0
  }, $options.filteredCoupons.length > 0 ? {
    c: common_vendor.f($options.filteredCoupons, (coupon, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t($options.formatAmount(coupon)),
        b: common_vendor.t($options.getAmountType(coupon)),
        c: common_vendor.t($options.getConditionText(coupon)),
        d: common_vendor.t(coupon.couponName),
        e: $options.isValidDateRange(coupon)
      }, $options.isValidDateRange(coupon) ? {
        f: common_vendor.t($options.formatDateRange(coupon))
      } : {
        g: common_vendor.t(coupon.validityDays)
      }, {
        h: coupon.minAmountType === 1
      }, coupon.minAmountType === 1 ? {
        i: common_vendor.t(coupon.minAmount)
      } : {}, $data.currentTab !== "unclaimed" ? {
        j: common_vendor.t($options.getCouponButtonText(coupon)),
        k: $options.isCouponDisabled(coupon),
        l: $options.isCouponDisabled(coupon) ? 1 : "",
        m: common_vendor.o(($event) => $options.handleCouponAction(coupon), coupon.id)
      } : {
        n: common_vendor.o(($event) => $options.claimCoupon(coupon), coupon.id)
      }, {
        o: coupon.id,
        p: common_vendor.n($options.getCouponStatusClass(coupon))
      });
    }),
    d: $data.currentTab !== "unclaimed"
  } : {
    e: common_vendor.t($options.getEmptyMessage())
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-81d7f0be"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/coupon.js.map
