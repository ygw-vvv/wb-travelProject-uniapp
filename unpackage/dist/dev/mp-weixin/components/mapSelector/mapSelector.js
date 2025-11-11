"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  name: "MapSelector",
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      latitude: 39.90886,
      // 默认纬度
      longitude: 116.39739,
      // 默认经度
      markers: [],
      currentLocationInfo: {
        name: "",
        address: ""
      },
      searchKeyword: "",
      locationList: [],
      selectedLocationId: null,
      // 防抖定时器
      regionChangeTimer: null,
      mapContext: null
    };
  },
  watch: {
    visible: {
      handler(newVal) {
        common_vendor.index.__f__("log", "at components/mapSelector/mapSelector.vue:68", "watch visible", newVal);
        if (newVal) {
          this.$nextTick(() => {
            setTimeout(() => {
              this.initMap();
            }, 100);
          });
        } else {
          this.resetData();
        }
      },
      deep: true,
      immediate: true
    },
    searchKeyword(newVal) {
      if (newVal.trim() === "") {
        this.locationList = [];
        return;
      }
      this.searchLocations(newVal);
    }
  },
  methods: {
    initMap() {
      this.mapContext = common_vendor.index.createMapContext("map", this);
      if (!this.mapContext) {
        common_vendor.index.__f__("log", "at components/mapSelector/mapSelector.vue:96", "创建地图上下文失败");
        return;
      }
      common_vendor.index.__f__("log", "at components/mapSelector/mapSelector.vue:100", "地图上下文创建成功");
      this.getCurrentLocation();
    },
    getCurrentLocation() {
      common_vendor.index.showLoading({
        title: "定位中..."
      });
      common_vendor.index.getLocation({
        type: "gcj02",
        success: (res) => {
          this.latitude = res.latitude;
          this.longitude = res.longitude;
          this.updateMarkers([{
            id: 0,
            latitude: res.latitude,
            longitude: res.longitude,
            iconPath: "/static/icon/location.png",
            width: 30,
            height: 30
          }]);
          this.reverseGeocoder(res.latitude, res.longitude);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at components/mapSelector/mapSelector.vue:130", "获取位置失败:", err);
          common_vendor.index.showToast({
            title: "定位失败",
            icon: "none"
          });
        },
        complete: () => {
          common_vendor.index.hideLoading();
        }
      });
    },
    reverseGeocoder(lat, lng) {
      common_vendor.index.request({
        url: "https://apis.map.qq.com/ws/geocoder/v1/",
        data: {
          location: `${lat},${lng}`,
          key: "ZHHBZ-Q34KW-MQRRI-Y23WI-PRMRF-RQBWR",
          get_poi: 1
        },
        success: (res) => {
          var _a;
          if (res.data.status === 0) {
            const result = res.data.result;
            this.currentLocationInfo = {
              name: ((_a = result.formatted_addresses) == null ? void 0 : _a.recommend) || result.address,
              address: result.address
            };
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at components/mapSelector/mapSelector.vue:160", "逆地址解析失败:", err);
        }
      });
    },
    updateMarkers(newMarkers) {
      this.markers = newMarkers;
    },
    onRegionChange(e) {
      if (e.type === "end") {
        if (!this.mapContext) {
          common_vendor.index.__f__("warn", "at components/mapSelector/mapSelector.vue:172", "mapContext 尚未初始化");
          return;
        }
        clearTimeout(this.regionChangeTimer);
        this.regionChangeTimer = setTimeout(() => {
          this.mapContext.getCenterLocation({
            success: (res) => {
              this.latitude = res.latitude;
              this.longitude = res.longitude;
              this.updateMarkers([{
                id: 1,
                latitude: res.latitude,
                longitude: res.longitude,
                iconPath: "/static/icon/location.png",
                width: 30,
                height: 30
              }]);
              this.reverseGeocoder(res.latitude, res.longitude);
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at components/mapSelector/mapSelector.vue:197", "获取中心点失败:", err);
            }
          });
        }, 500);
      }
    },
    onMapTap(e) {
      const { latitude, longitude } = e.detail;
      this.latitude = latitude;
      this.longitude = longitude;
      this.updateMarkers([{
        id: 2,
        latitude,
        longitude,
        iconPath: "/static/icon/location.png",
        width: 30,
        height: 30
      }]);
      this.reverseGeocoder(latitude, longitude);
    },
    onSearchInput(e) {
      this.searchKeyword = e.detail.value;
    },
    onSearchConfirm(e) {
      this.searchKeyword = e.detail.value;
    },
    searchLocations(keyword) {
      common_vendor.index.request({
        url: "https://apis.map.qq.com/ws/place/v1/search",
        data: {
          keyword,
          location: `${this.latitude},${this.longitude}`,
          radius: 1e3,
          key: "ZHHBZ-Q34KW-MQRRI-Y23WI-PRMRF-RQBWR"
        },
        success: (res) => {
          if (res.data.status === 0) {
            this.locationList = res.data.data.map((item) => ({
              id: item.id,
              name: item.name,
              address: item.address,
              distance: item.distance
            }));
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at components/mapSelector/mapSelector.vue:251", "搜索失败:", err);
        }
      });
    },
    selectLocation(location) {
      this.selectedLocationId = location.id;
      this.latitude = location.latitude || this.latitude;
      this.longitude = location.longitude || this.longitude;
      this.updateMarkers([{
        id: 3,
        latitude: this.latitude,
        longitude: this.longitude,
        iconPath: "/static/icon/location.png",
        width: 30,
        height: 30
      }]);
      this.reverseGeocoder(this.latitude, this.longitude);
    },
    confirm() {
      if (this.selectedLocationId) {
        const selected = this.locationList.find((item) => item.id === this.selectedLocationId);
        this.$emit("confirm", {
          title: selected.name,
          address: selected.address,
          latitude: this.latitude,
          longitude: this.longitude
        });
      } else {
        this.$emit("confirm", {
          title: this.currentLocationInfo.name,
          address: this.currentLocationInfo.address,
          latitude: this.latitude,
          longitude: this.longitude
        });
      }
      this.close();
    },
    close() {
      this.$emit("close");
    },
    resetData() {
      this.latitude = 39.90886;
      this.longitude = 116.39739;
      this.markers = [];
      this.currentLocationInfo = { name: "", address: "" };
      this.searchKeyword = "";
      this.locationList = [];
      this.selectedLocationId = null;
      this.mapContext = null;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.visible
  }, $props.visible ? {
    b: common_vendor.o((...args) => $options.close && $options.close(...args)),
    c: common_vendor.o((...args) => $options.close && $options.close(...args)),
    d: common_vendor.o((...args) => $options.confirm && $options.confirm(...args)),
    e: $data.searchKeyword,
    f: common_vendor.o((...args) => $options.onSearchInput && $options.onSearchInput(...args)),
    g: common_vendor.o((...args) => $options.onSearchConfirm && $options.onSearchConfirm(...args)),
    h: $data.longitude,
    i: $data.latitude,
    j: $data.markers,
    k: common_vendor.o((...args) => $options.onRegionChange && $options.onRegionChange(...args)),
    l: common_vendor.o((...args) => $options.onMapTap && $options.onMapTap(...args)),
    m: common_vendor.f($data.locationList, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.address),
        c: common_vendor.t(item.distance),
        d: $data.selectedLocationId === item.id
      }, $data.selectedLocationId === item.id ? {
        e: common_assets._imports_0$3
      } : {}, {
        f: index,
        g: common_vendor.o(($event) => $options.selectLocation(item), index)
      });
    })
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-faebc03f"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/mapSelector/mapSelector.js.map
