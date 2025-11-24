<template>
  <view class="message-location">
    <view class="location-header">
      <text class="location-name">{{ locationData.name }}</text>
      <text class="location-address">{{ locationData.address }}</text>
    </view>
    <view class="location-map">
      <image :src="mapImageUrl" class="map-image" @click="openMap" mode="aspectFill" />
    </view>
  </view>
</template>

<script>
const TENCENT_MAP_KEY = 'ZHHBZ-Q34KW-MQRRI-Y23WI-PRMRF-RQBWR'
export default {
  name: 'MessageLocation',
  props: {
    content: {
      type: String,
      required: true
    },
    isMine: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    locationData() {
      let obj = {};
      try {
        obj = JSON.parse(this.content || '{}') || {};
      } catch (e) {
        obj = {};
      }
      const lat = obj.lat ?? obj.latitude;
      const lng = obj.lng ?? obj.longitude;
      return {
        name: obj.name || '位置',
        address: obj.address || '',
        latitude: typeof lat === 'number' ? lat : Number(lat),
        longitude: typeof lng === 'number' ? lng : Number(lng),
        time: obj.time || Date.now(),
        mapImageUrl: obj.mapImageUrl || ''
      };
    },
    mapImageUrl() {
      if (this.locationData.mapImageUrl) return this.locationData.mapImageUrl;
      const lat = this.locationData.latitude;
      const lng = this.locationData.longitude;
      if (!lat || !lng) return '';
      return `https://apis.map.qq.com/ws/staticmap/v2/?center=${lat},${lng}&zoom=14&size=400*200&maptype=roadmap&markers=size:large|color:0xFFCCFF|label:1|${lat},${lng}&key=${TENCENT_MAP_KEY}`;
    }
  },
  methods: {
    openMap() {
      if (!this.locationData.latitude || !this.locationData.longitude) return;
      uni.openLocation({
        latitude: this.locationData.latitude,
        longitude: this.locationData.longitude,
        name: this.locationData.name,
        address: this.locationData.address
      })
    }
  }
}
</script>

<style scoped lang="scss">
.message-location {
  position: relative;
  margin-bottom: 22rpx;
  // padding-left: 110rpx;
  min-height: 80rpx;

  .location-header {
    display: flex;
    flex-direction: column;
    margin-bottom: 10rpx;

    .location-name {
      font-size: 30rpx;
      color: #333333;
      font-weight: bold;
    }

    .location-address {
      font-size: 24rpx;
      color: #666666;
    }
  }

  .location-map {
    width: 520rpx;
    height: 300rpx;
    background: #f0f0f0;
    border-radius: 20rpx;
    overflow: hidden;
  }

  .map-image {
    width: 100%;
    height: 100%;
    border-radius: 20rpx;
    cursor: pointer;
  }
}
</style>