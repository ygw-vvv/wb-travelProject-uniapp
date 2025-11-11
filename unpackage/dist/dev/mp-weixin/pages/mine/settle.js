"use strict";
const common_vendor = require("../../common/vendor.js");
const imageUpload = () => "../../components/image-upload/image-upload.js";
const _sfc_main = {
  components: {
    imageUpload
  },
  data() {
    return {
      formData: {
        wizardName: "",
        phone: "",
        sex: "1",
        description: "",
        idcardno: "",
        wizardType: ""
      },
      genderOptions: [
        { label: "男", value: "1" },
        { label: "女", value: "2" }
      ],
      guideTypeOptions: [
        { label: "景色向导", value: "景色向导" },
        { label: "娱乐向导", value: "娱乐向导" },
        { label: "美食向导", value: "美食向导" }
      ],
      selectedGuideType: {},
      idCardImages: {
        idcardfront: "",
        idcardback: ""
      },
      currentCity: {
        name: "",
        code: ""
      },
      cityCode: "",
      location: {
        latitude: "",
        longitude: ""
      }
    };
  },
  mounted() {
    this.getCurrentLocation();
  },
  methods: {
    // 处理向导类型选择
    onGuideTypeChange(e) {
      const selectedIndex = e.detail.value;
      this.selectedGuideType = this.guideTypeOptions[selectedIndex];
      this.formData.wizardType = this.selectedGuideType.value;
    },
    // 处理图片
    onIdCardUploadSuccess(side, file, res) {
      if (res.code === 200) {
        if (side === "front") {
          this.idCardImages.idcardfront = res.data.originUrl;
        } else {
          this.idCardImages.idcardback = res.data.originUrl;
        }
        common_vendor.index.showToast({ title: `${side === "front" ? "正面" : "反面"}上传成功`, icon: "success" });
      } else {
        common_vendor.index.showToast({ title: res.message || "上传失败", icon: "none" });
      }
    },
    // TUP: 图片上传失败处理
    onIdCardUploadError(file, error) {
      common_vendor.index.__f__("error", "at pages/mine/settle.vue:164", "图片上传失败:", error);
      common_vendor.index.showToast({ title: "图片上传失败", icon: "none" });
    },
    // 处理性别
    mapGender(sex) {
      return sex === 1 ? "female" : "male";
    },
    // 获取当前位置
    getCurrentLocation() {
      common_vendor.index.getSetting({
        success: (res) => {
          if (!res.authSetting["scope.userLocation"]) {
            this.requestLocationPermission();
          } else {
            this.doGetLocation();
          }
        },
        fail: () => {
          this.doGetLocation();
        }
      });
    },
    // 请求位置权限
    requestLocationPermission() {
      common_vendor.index.authorize({
        scope: "scope.userLocation",
        success: () => {
          this.doGetLocation();
        },
        fail: () => {
          common_vendor.index.showModal({
            title: "权限申请",
            content: "需要获取您的位置信息以提供更好的服务，请在设置中开启定位权限",
            showCancel: true,
            confirmText: "去设置",
            success: (res) => {
              if (res.confirm) {
                common_vendor.index.openSetting({
                  success: (setting) => {
                    if (setting.authSetting["scope.userLocation"]) {
                      this.doGetLocation();
                    }
                  }
                });
              }
            }
          });
        }
      });
    },
    // 实际获取位置的方法
    doGetLocation() {
      common_vendor.index.getLocation({
        type: "gcj02",
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/mine/settle.vue:228", "定位成功", res);
          this.location.latitude = res.latitude;
          this.location.longitude = res.longitude;
          this.getCityCode(res.latitude, res.longitude);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/mine/settle.vue:234", "定位失败", err);
          common_vendor.index.showToast({
            title: "定位失败，请检查定位权限",
            icon: "none"
          });
        }
      });
    },
    // 调用后端接口获取城市编码
    getCityCode(latitude, longitude) {
      common_vendor.index.__f__("log", "at pages/mine/settle.vue:245", "getCityCode", latitude, longitude);
      this.$http({
        url: "/system/geocoder",
        method: "GET",
        data: {
          lat: latitude,
          lng: longitude
        }
      }).then((res) => {
        common_vendor.index.__f__("log", "at pages/mine/settle.vue:254", "获取城市编码成功", res);
        if (res.result && res.result.ad_info && res.result.ad_info.adcode) {
          this.cityCode = res.result.ad_info.adcode;
          common_vendor.index.__f__("log", "at pages/mine/settle.vue:257", "城市编码", this.cityCode);
        }
      }).catch((err) => {
        common_vendor.index.__f__("error", "at pages/mine/settle.vue:260", "获取城市编码失败", err);
        common_vendor.index.showToast({
          title: "获取城市编码失败",
          icon: "none"
        });
      });
    },
    validateForm() {
      if (!this.formData.wizardName) {
        common_vendor.index.showToast({ title: "请输入姓名", icon: "none" });
        return false;
      }
      if (!this.formData.phone) {
        common_vendor.index.showToast({ title: "请输入手机号码", icon: "none" });
        return false;
      }
      if (!/^1[3-9]\d{9}$/.test(this.formData.phone)) {
        common_vendor.index.showToast({ title: "手机号格式不正确", icon: "none" });
        return false;
      }
      if (!this.formData.wizardType) {
        common_vendor.index.showToast({ title: "请选择向导类型", icon: "none" });
        return false;
      }
      if (!this.formData.description) {
        common_vendor.index.showToast({ title: "请输入个人介绍", icon: "none" });
        return false;
      }
      if (!this.formData.idcardno) {
        common_vendor.index.showToast({ title: "请输入身份证号码", icon: "none" });
        return false;
      }
      if (!this.idCardImages.idcardfront) {
        common_vendor.index.showToast({ title: "请上传身份证正面", icon: "none" });
        return false;
      }
      if (!this.idCardImages.idcardback) {
        common_vendor.index.showToast({ title: "请上传身份证反面", icon: "none" });
        return false;
      }
      return true;
    },
    submitForm() {
      if (!this.validateForm()) {
        return;
      }
      const submitData = {
        ...this.formData,
        idcardfront: this.idCardImages.idcardfront,
        idcardback: this.idCardImages.idcardback,
        cityCode: this.cityCode,
        latitude: this.location.latitude,
        longitude: this.location.longitude
      };
      this.$http({
        url: "/guide/apply",
        method: "POST",
        data: submitData
      }).then((res) => {
        common_vendor.index.__f__("log", "at pages/mine/settle.vue:333", "提交成功", res);
        common_vendor.index.showToast({ title: "提交成功", icon: "success" });
      }).catch((err) => {
        common_vendor.index.__f__("error", "at pages/mine/settle.vue:336", "提交失败", err);
        common_vendor.index.showToast({ title: "提交失败，请稍后重试", icon: "none" });
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_image_upload2 = common_vendor.resolveComponent("image-upload");
  (_easycom_uni_icons2 + _easycom_image_upload2)();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_image_upload = () => "../../components/image-upload/image-upload.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_image_upload)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.formData.wizardName,
    b: common_vendor.o(($event) => $data.formData.wizardName = $event.detail.value),
    c: $data.formData.phone,
    d: common_vendor.o(($event) => $data.formData.phone = $event.detail.value),
    e: common_vendor.f($data.genderOptions, (item, k0, i0) => {
      return {
        a: item.value,
        b: $data.formData.sex === item.value,
        c: common_vendor.o(($event) => $data.formData.sex = item.value, item.value),
        d: common_vendor.t(item.label),
        e: item.value
      };
    }),
    f: !$data.selectedGuideType.label
  }, !$data.selectedGuideType.label ? {} : {
    g: common_vendor.t($data.selectedGuideType.label)
  }, {
    h: common_vendor.p({
      type: "arrowdown",
      size: "14",
      color: "#999"
    }),
    i: $data.guideTypeOptions,
    j: common_vendor.o((...args) => $options.onGuideTypeChange && $options.onGuideTypeChange(...args)),
    k: $data.formData.description,
    l: common_vendor.o(($event) => $data.formData.description = $event.detail.value),
    m: common_vendor.t($data.formData.description.length),
    n: $data.formData.idcardno,
    o: common_vendor.o(($event) => $data.formData.idcardno = $event.detail.value),
    p: $data.idCardImages.idcardfront
  }, $data.idCardImages.idcardfront ? {
    q: $data.idCardImages.idcardfront
  } : {
    r: common_vendor.p({
      type: "plusempty",
      size: "40",
      color: "#ccc"
    })
  }, {
    s: $data.idCardImages.idcardfront ? 1 : "",
    t: common_vendor.p({
      maxCount: 1,
      isPermanent: true,
      thumbSize: 100,
      onSuccess: (file, res) => $options.onIdCardUploadSuccess("front", file, res),
      onError: $options.onIdCardUploadError
    }),
    v: $data.idCardImages.idcardback
  }, $data.idCardImages.idcardback ? {
    w: $data.idCardImages.idcardback
  } : {
    x: common_vendor.p({
      type: "plusempty",
      size: "40",
      color: "#ccc"
    })
  }, {
    y: $data.idCardImages.idcardback ? 1 : "",
    z: common_vendor.p({
      maxCount: 1,
      isPermanent: true,
      thumbSize: 100,
      onSuccess: (file, res) => $options.onIdCardUploadSuccess("back", file, res),
      onError: $options.onIdCardUploadError
    }),
    A: common_vendor.o((...args) => $options.submitForm && $options.submitForm(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-27c60a53"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/settle.js.map
