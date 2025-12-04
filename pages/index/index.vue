<!--
 *                        _oo0oo_
 *                       o8888888o
 *                       88" . "88
 *                       (| -_- |)
 *                       0\  =  /0
 *                     ___/`---'\___
 *                   .' \\|     |// '.
 *                  / \\|||  :  |||// \
 *                 / _||||| -:- |||||- \
 *                |   | \\\  - /// |   |
 *                | \_|  ''\---/''  |_/ |
 *                \  .-\__  '-'  ___/-. /
 *              ___'. .'  /--.--\  `. .'___
 *           ."" '<  `.___\_<|>_/___.' >' "".
 *          | | :  `- \`.;`\ _ /`;.`/ - ` : | |
 *          \  \ `_.   \_ __\ /__ _/   .-` /  /
 *      =====`-.____`.___ \_____/___.-`___.-'=====
 *                        `=---='
 * 
 * 
 *      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
 * 
 *            佛祖保佑     永不宕机     永无BUG    
 * 
 * @Author: 仙人板板你站到 1802607417@qq.com
 * @Date: 2025-11-28 13:43:25
 * @LastEditors: 仙人板板你站到 1802607417@qq.com
 * @LastEditTime: 2025-12-03 16:02:14
 * @FilePath: \im-uniapp\pages\index\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 -->

     <template>
  <view class="container">
    <!-- 全局loading组件 -->
    <loading :show="globalLoading" :text="globalLoadingText"></loading>
    <!-- 内容区域 -->

    <view class="content-wrapper">
      <!-- 搜索框 -->
      <view class="search">
        <view class="city">
          {{ currentCity || "暂无定位" }}
        </view>
        <uni-search-bar
          class="uni-mt-10 uni-search-bar"
          radius="12"
          placeholder="请输入向导名称"
          clearButton="auto"
          cancelButton="none"
          @confirm="handleSearch"
          @input="onSearchInput"
          @clear="onSearchClear"
          background="#fff"
          v-model="searchText"
        />
      </view>

      <!-- 搜索结果列表 -->
      <view
        class="search-results-dropdown"
        v-if="searchResults.length > 0 && searchText"
      >
        <scroll-view class="search-results-scroll" scroll-y="true">
          <view
            class="search-result-item"
            v-for="(item, index) in searchResults"
            :key="index"
            @click="navigateToDetail(item)"
          >
            <view class="result-avatar">
              <image
                :src="item.img"
                mode="aspectFill"
                class="result-avatar-img"
              ></image>
            </view>
            <view class="result-content">
              <text class="result-name">{{ item.wizardName }}</text>
              <text class="result-desc">{{ item.description }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <view
        class="search-overlay"
        v-if="searchResults.length > 0 && searchText"
        @click="closeSearchResults"
      >
      </view>

      <!-- 搜索loading状态 -->
      <view class="search-loading" v-if="searchLoading">
        <view class="loading-content">
          <view class="loading-spinner"></view>
          <text class="loading-text">搜索中...</text>
        </view>
      </view>

      <!-- banner -->
      <view class="banner" v-show="!searchText">
        <swiper
          :indicator-dots="true"
          :autoplay="true"
          :interval="3000"
          :duration="500"
          :circular="true"
          style="border-radius: 16rpx; overflow: hidden"
        >
          <view class="" v-if="bannerList.length > 0">
            <swiper-item v-for="(item, index) in bannerList" :key="index">
              <image
                :src="item.imageUrlReal"
                mode="aspectFill"
                class="banner-img"
              ></image>
            </swiper-item>
          </view>
        </swiper>
      </view>

      <!-- 分类导航 -->
      <view class="category-nav" v-show="!searchText">
        <swiper
          class="category-swiper"
          :indicator-dots="true"
          :autoplay="false"
          :circular="false"
          :current="currentPage"
          @change="onCategoryChange"
        >
          <swiper-item
            v-for="(page, pageIndex) in categoryPages"
            :key="pageIndex"
          >
            <view class="category-grid">
              <view
                class="category-row"
                v-for="(row, rowIndex) in page"
                :key="rowIndex"
              >
                <view
                  class="category-item"
                  v-for="(item, index) in row"
                  :key="index"
                  @click="goToCategory(item)"
                >
                  <view class="category-icon">
                    <image
                      :src="item.icon"
                      class="icon-img"
                      mode="aspectFit"
                    ></image>
                  </view>
                  <text class="category-text">{{ item.name }}</text>
                </view>
              </view>
            </view>
          </swiper-item>
        </swiper>
      </view>

      <!-- 通知栏 -->
      <view class="notification-bar" v-show="!searchText">
        <view class="notification-bar-bg" @click="navigateToAnnouncementList">
          <view class="notification-left-img">
            <image
              src="/static/icon/announcement.png"
              class="notification-icon-img"
              mode="aspectFit"
            />
          </view>
          <!-- 右侧文字轮播 -->
          <view class="notification-right-text">
            <swiper
              class="notice-swiper"
              vertical
              circular
              :autoplay="true"
              :interval="3000"
              :duration="500"
              v-if="notice && notice.length"
            >
              <swiper-item
                v-for="(item, index) in notice"
                :key="item.noticeId || index"
              >
                <view class="notice-item">
                  <text class="notification-text">{{ item.noticeTitle }}</text>
                </view>
              </swiper-item>
            </swiper>
            <text v-else class="notification-text">暂无通知</text>
          </view>
        </view>
      </view>

      <!-- 优惠卷banner -->
      <view
        class="home-coupon"
        v-if="couponList.length > 0 && !searchText"
        @click="onViewCoupon"
      >
        <image class="" src="/static/image/home_coupon.png" />
      </view>

      <!-- 分类列表 -->
      <view class="category-list" v-show="!searchText">
        <!-- Tab切换 -->
        <view class="tab-container">
          <view
            class="tab-item"
            v-for="(tab, index) in tabs"
            :key="index"
            :class="{ active: activeTab === index }"
            @click="switchTab(index)"
          >
            {{ tab.name }}
          </view>
        </view>

        <!-- 内容区域 -->
        <scroll-view class="content-scroll-container" scroll-y="true">
          <view class="content-container" v-if="currentItems.length > 0">
            <view
              class="list-item"
              v-for="(item, index) in currentItems"
              :key="index"
              @click="navigateToDetail(item)"
            >
              <view class="item-avatar">
                <image
                  :src="item.img"
                  mode="aspectFill"
                  class="avatar-img"
                ></image>
              </view>
              <view class="item-content">
                <view class="item-header">
                  <text class="item-name">{{ item.wizardName }}</text>
                </view>
                <view class="item-description">
                  <text class="description-text">{{ item.description }}</text>
                </view>
                <view class="item-tags">
                  <view
                    class="tag-item"
                    v-for="tag in item.wizardTypes"
                    :key="tag"
                    >{{ tag.typeName }}
                  </view>
                </view>
              </view>
            </view>
          </view>

          <view
            class="no-data"
            v-else-if="dataLoaded && currentItems.length === 0"
          >
            <image src="/static/icon/nodata.png"></image>
          </view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>
<script>
import messageMix from "@/common/messageMix";

export default {
  mixins: [messageMix],
  data() {
    return {
      searchText: "",
      currentPage: 0,
      bannerList: [],
      windowWidth: 0,
      categoryPages: [],
      // 分类列表
      categoryList: [],
      // Tab数据
      tabs: [{ name: "为你推荐" }, { name: "排行榜" }],
      activeTab: 0,
      // 推荐列表数据
      recommendList: [],
      // 排行榜数据
      rankingList: [],
      // 位置
      currentCity: "",
      notice: [],
      couponList: [],
      subscriptionChecked: false,
      // 搜索结果
      searchResults: [],
      // 防抖定时器
      searchTimer: null,
      searchLoading: false,
      // 全局loading状态
      globalLoading: false,
      globalLoadingText: "正在加载中...",
      // 数据加载状态
      dataLoaded: false,
    };
  },
  computed: {
    currentItems() {
      return this.activeTab == 1 ? this.rankingList : this.recommendList;
    },
  },
  mounted() {
    // 获取窗口宽度
    uni.getSystemInfo({
      success: (res) => {
        this.windowWidth = res.windowWidth;
      },
    });
  },

  onShow() {
    console.log("onshow");
    // 显示全局loading
    this.globalLoading = true;
    this.dataLoaded = false;
    this.globalLoadingText = "正在加载中...";

    // 使用Promise.all等待所有请求完成
    Promise.all([
      this.getBanner(),
      this.getRecommend(),
      this.getRanking(),
      this.viewCoupon(),
      this.getNoecitList(),
      this.getCategories(),
      this.getLocation(),
    ]).finally(() => {
      // 所有请求完成后隐藏loading
      this.globalLoading = false;
      this.dataLoaded = true;
    });

    // 更新分类页面
    this.updateCategoryPages();
    // 检查用户是否已关注公众号（延迟检查，避免频繁调用）
    // setTimeout(() => {
    // 	this.checkOfficialAccountSubscription();
    // }, 1000);
  },
  methods: {
    // 关闭搜索结果
    closeSearchResults() {
      this.searchText = "";
      this.searchResults = [];
    },

    // 公众号相关
    // 检查用户是否已关注公众号
    // async checkOfficialAccountSubscription() {
    // 	try {
    // 		// 避免重复检查
    // 		if (this.subscriptionChecked) return;

    // 		const res = await this.$http({
    // 			url: "/user/checkOfficialAccountSubscription",
    // 			method: "GET"
    // 		});

    // 		// 如果未关注公众号，则显示引导弹窗
    // 		if (!res.subscribed) {
    // 			this.showSubscribeGuide();
    // 		}

    // 		this.subscriptionChecked = true;
    // 	} catch (error) {
    // 		console.error('检查公众号关注状态失败:', error);
    // 	}
    // },

    // 搜索输入处理
    onSearchInput(value) {
      this.searchText = value;

      // 防抖处理，避免频繁调用接口
      clearTimeout(this.searchTimer);
      this.searchTimer = setTimeout(() => {
        if (this.searchText.trim()) {
          this.performSearch(this.searchText.trim());
        } else {
          this.searchResults = [];
        }
      }, 300);
    },

    // 清空搜索
    onSearchClear() {
      this.searchText = "";
      this.searchResults = [];
    },

    // 执行搜索
    async performSearch(keyword) {
      try {
        this.searchLoading = true; // 开始加载
        const res = await this.$http({
          url: "/guide/list",
          method: "GET",
          data: {
            wizardName: keyword,
          },
        });

        this.searchResults = res.rows || [];
      } catch (error) {
        console.error("搜索失败:", error);
        this.searchResults = [];
      } finally {
        this.searchLoading = false; // 加载完成
      }
    },

    // 查看未领取的优惠券
    viewCoupon() {
      console.log("查看未领取的优惠券");
      return this.$http({
        url: "/template/list",
        method: "GET",
        data: {
          pageNum: 1,
          pageSize: 10,
        },
      }).then((res) => {
        console.log(res, "未领取的优惠券");
        this.couponList = res.rows || [];
      });
    },

    onViewCoupon() {
      uni.navigateTo({
        url: "/pages/mine/unusedCoupon",
      });
    },

    // 获取当前位置经纬度
    getLocation() {
      return new Promise((resolve) => {
        let that = this;
        uni.getStorage({
          key: "cityName",
          success: function (res) {
            that.currentCity = res.data;
            resolve();
          },
          fail: function () {
            resolve();
          },
        });
      });
    },
    // 更新分类页面
    updateCategoryPages() {
      const itemsPerPage = 10;
      const pages = [];
      const itemGroups = [];
      for (let i = 0; i < this.categoryList.length; i += itemsPerPage) {
        itemGroups.push(this.categoryList.slice(i, i + itemsPerPage));
      }
      itemGroups.forEach((group) => {
        const page = [[], []];
        group.forEach((item, index) => {
          page[index % 2].push(item);
        });
        pages.push(page);
      });
      this.categoryPages = pages;
    },
    // 获取banner数据
    getBanner() {
      console.log("获取banner");
      return this.$http({
        url: "/index/banner/list",
        method: "POST",
      }).then((res) => {
        this.bannerList = res;
      });
    },

    // 切换tab
    switchTab(index) {
      this.activeTab = index;
      if (index === 0) {
        console.log("获取推荐数据");
        this.getRecommend();
      } else if (index === 1) {
        console.log("获取排行榜数据");
        this.getRanking();
      }
    },
    // 获取热门推荐向导
    getRecommend() {
      return this.$http({
        url: "/index/guide/list",
        method: "GET",
      }).then((res) => {
        console.log(res);
        this.recommendList = res;
        console.log(this.recommendList, "热门推荐向导");
        this.$forceUpdate;
      });
    },
    // 获取排行榜数据
    getRanking() {
      return this.$http({
        url: "/guide/rank",
        method: "GET",
      }).then((res) => {
        this.rankingList = res.rows;
        console.log(res.rows, "排行榜数据");
      });
    },

    // 获取向导分类数据
    getCategories() {
      console.log("获取向导分类数据");
      return this.$http({
        url: "/guide/categories",
        method: "GET",
      }).then((res) => {
        const list = Array.isArray(res?.rows) ? res.rows : [];
        this.categoryList = list.map((v) => ({
          id: v.wizardTypeId,
          name: v.typeName,
          icon: v.typeImgUrl || v.typeImg,
        }));
        this.updateCategoryPages();
      });
    },

    // 获取通知列表
    getNoecitList() {
      console.log("获取通知列表");
      return this.$http({
        url: "/index/notice/page",
        method: "GET",
        data: {
          pageNum: 1,
          pageSize: 10,
        },
      }).then((res) => {
        console.log("啊实打实大师大师", res);
        this.notice = res.rows;
      });
    },
    // 跳转到向导详情
    navigateToDetail(item) {
      console.log(item, "向导详情");
      uni.navigateTo({
        url: "/pages/guide/pages/guideHomepage?id=" + item.id,
      });
    },
    handleSearch(value) {
      console.log(value);
    },
    onCategoryChange(e) {
      this.currentPage = e.detail.current;
    },

    // 指示器点击功能
    scrollToPage(index) {
      this.currentPage = index;
    },

    // 跳转到分类
    goToCategory(item) {
      console.log("跳转到", item);
      const type = item.id || "other";
      uni.navigateTo({
        url: `/pages/guide/pages/guideDetails?title=${item.name}&type=${type}`,
      });
    },
    // 跳转到公告列表
    navigateToAnnouncementList() {
      uni.navigateTo({
        url: "/pages/announcement/list/index",
      });
    },
  },
};
</script>

<style>
.container {
  background: #fff;
  display: flex;
  flex-direction: column;
}

/* 固定标题样式 */
.fixed-title {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 180rpx;
  line-height: 80rpx;
  text-align: center;
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  background-color: #fff;
  z-index: 999;
  display: flex;
  padding: 0 30rpx;
}

.city {
  font-size: 24rpx;
  color: #666;
  margin-right: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  max-width: 124rpx;
}

.title {
  margin-top: 100rpx;
  position: absolute;
  left: 0;
  right: 0;
}

.content-wrapper {
  margin-top: 80rpx;
  background: #fff;
  flex: 1;
  overflow: hidden;
}

.search {
  padding: 0 20rpx;
  display: flex;
  align-items: center;

  min-width: 0;
}

:deep().uni-searchbar__box {
  box-shadow: 0 4rpx 0 rgba(105, 104, 104, 0.1);
  background: #fff;
}

.uni-search-bar {
  width: 600rpx;
  min-width: 0;
  flex: 1;
}

/* 搜索结果样式 */
.search-results-dropdown {
  position: absolute;
  left: 110rpx;
  right: 20rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.15);
  z-index: 1000;
  height: 400rpx;
  overflow: hidden;
  padding: 0 10rpx;
  overflow-y: scroll;
}

.search-results-scroll {
  height: 400rpx;
  overflow-y: scroll;
}

.search-result-item {
  display: flex;
  padding: 15rpx 20rpx;
  border-bottom: 1rpx solid #eee;
}

.search-result-item:last-child {
  border-bottom: 1rpx solid #ccc;
}

.result-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 10rpx;
  overflow: hidden;
  margin-right: 15rpx;
}

.result-avatar-img {
  width: 100%;
  height: 100%;
}

.result-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.result-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.result-desc {
  font-size: 22rpx;
  color: #666;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* 遮罩层样式 */
.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: transparent;
  z-index: 999;
}

/* loading状态样式 */
.search-loading {
  position: absolute;
  height: 500rpx;
  left: 110rpx;
  right: 20rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.15);
  z-index: 1000;
  padding: 40rpx 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.loading-spinner {
  width: 50rpx;
  height: 50rpx;
  border: 4rpx solid #f3f3f3;
  border-top: 4rpx solid #333;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20rpx;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.loading-text {
  font-size: 26rpx;
  color: #666;
}

/* 空状态样式 */
.search-empty {
  position: absolute;
  left: 112rpx;
  right: 20rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.15);
  z-index: 1000;
  padding: 60rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-image {
  width: 160rpx;
  height: 160rpx;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 26rpx;
  color: #999;
}

.banner {
  margin-top: 20rpx;
  padding: 0 20rpx;
}

.banner-img {
  width: 100%;
  height: 100%;
  border-radius: 16rpx;
}

.category-nav {
  width: 700rpx;
  margin-top: 20rpx;
  overflow: hidden;
  margin-left: 20rpx;
}

.category-swiper {
  width: 100%;
  height: 240rpx;
}

.category-scroll-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 20rpx;
  white-space: nowrap;
  width: 100%;
}

.category-grid {
  display: flex;
  flex-direction: row;
  padding: 20rpx 0;
}

.category-page {
  width: 676rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  flex-shrink: 0;
}

.category-row {
  display: flex;
  gap: 16rpx;
  flex-shrink: 0;
}

.category-item {
  width: 100rpx;
  padding: 10rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-radius: 8rpx;
  flex-shrink: 0;
  min-width: 0;
}

.category-icon {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.icon-img {
  width: 72rpx;
  height: 72rpx;
}

.category-text {
  max-width: 408rpx;
  font-size: 24rpx;
  color: #999;
  line-height: 1.5;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  max-width: 100rpx;
}

.notification-bar {
  padding: 20rpx;
}

.notification-bar-bg {
  padding: 20rpx;
  display: flex;
  flex-direction: row;
  background: #f9f9f9;
  border-radius: 16rpx;
  align-items: center;
}

.notification-left-img {
  border-right: 1px solid #dddddd;
  padding: 0 20rpx;
}

.notification-icon-img {
  width: 93rpx;
  height: 93rpx;
}

.notification-text {
  font-size: 24rpx;
  color: #333;
  margin-left: 20rpx;
  display: -webkit-box;
  line-height: 42rpx;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
  word-wrap: break-word;
}

.notification-right-text {
  flex: 1;
  overflow: hidden;
}

.notice-swiper {
  height: 84rpx;
}

.notice-item {
  height: 84rpx;
  display: flex;
  align-items: center;
}

.notice-empty {
  height: 84rpx;
  display: flex;
  align-items: center;
}

.home-coupon {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.home-coupon image {
  width: 684rpx;
  height: 161rpx;
}

.indicator-dots {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10rpx 0;
}

.indicator-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
  background-color: #e0e0e0;
  margin: 0 8rpx;
  transition: all 0.3s;
}

.indicator-dot.active {
  background-color: pink;
  width: 28rpx;
  border-radius: 8rpx;
}

.category-list {
  margin-top: 20rpx;
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  padding: 0 20rpx;
}

.tab-container {
  display: flex;
}

.tab-item {
  padding: 20rpx 0;
  font-size: 28rpx;
  color: #666;
  margin-right: 60rpx;
  position: relative;
  box-sizing: border-box;
}

.active {
  color: #333;
  font-weight: bold;
  font-size: 32rpx;
}

.content-scroll-container {
  min-height: 320rpx;
  flex: 1;
  overflow-y: auto;
}

.content-container {
  padding: 20rpx;
}

.list-item {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #eee;
}

.list-item:last-child {
  border-bottom: 1rpx solid #eee;
}

.item-avatar {
  width: 208rpx;
  height: 171rpx;
  border-radius: 10rpx;
  overflow: hidden;
  margin-right: 20rpx;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 10rpx;
}

.item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.item-header {
  display: flex;
  align-items: center;
}

.item-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  word-break: break-all;
}

.item-description {
  margin: 10rpx 0;
}

.description-text {
  max-width: 408rpx;
  font-size: 24rpx;
  color: #999;
  line-height: 1.5;

  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
}

.tag-item {
  padding: 6rpx 12rpx;
  background-color: #333333;
  color: white;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.no-data {
  width: 190rpx;
  height: 240rpx;
  margin: 100rpx auto;
}

.no-data image {
  width: 100%;
  height: 100%;
}
</style>