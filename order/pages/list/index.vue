<template>
  <view class="order-page">
    <loading :show="loading" :text="loadingText"></loading>
    <!-- Tab栏 -->
    <view class="tab-bar">
      <view class="tab-item" v-for="(tab, index) in tabs" :key="index" :class="{ active: activeTab === index }"
        @click="switchTab(index)">
        {{ tab.name }}
      </view>
    </view>

    <!-- 订单列表 -->
    <scroll-view class="order-list" scroll-y @scrolltolower="onReachBottom" :refresher-enabled="true"
      :refresher-triggered="refreshing" @refresherrefresh="onPullDownRefresh">
      <view v-for="(order, index) in filteredOrderList" :key="index" class="order-item"
        @click="navigateToDetail(order)">
        <view class="order-header">
          <text class="order-title">订单编号：{{ order.orderNo || '暂无' }}</text>
          <text class="order-status" :class="getStatusClass(order.status)">
            {{ getStatusName(order.status) }}
          </text>
        </view>
        <view class="order-info">
          <text class="info-label">订单日期：</text>
          <text class="info-value">{{ formatOrderTime(order.createTime) }}</text>
        </view>
        <view class="order-info">
          <text class="info-label">订单金额：</text>
          <text class="info-value">¥{{ order.price / 100 }}</text>
        </view>

        <view class="order-info">
          <text class="info-label">目的地：</text>
          <text class="info-value">{{ order.destination || '暂无' }}</text>
        </view>


        <view class="order-info order-btn" v-if="order.status == 1" @click.stop="enterGroupChat(order)">
          <view class="" style="margin: 0 auto;">
            进入群聊
          </view>
        </view>

        <!-- <view class="order-info order-closebtn" v-if="order.status == 0">
          <view class="" style="margin: 0 auto;">
            取消订单
          </view>
        </view> -->
      </view>




      <!-- 加载更多提示 -->
      <view class="loading-more" v-if="loading && filteredOrderList.length > 0">
        <text>加载中...</text>
      </view>

      <!-- 没有更多数据 -->
      <view class="no-more" v-if="!hasMore && !loading && filteredOrderList.length > 0">
        <text>没有更多数据了</text>
      </view>

      <!-- 空状态 -->
      <view v-if="filteredOrderList.length === 0 && !loading && !refreshing" class="empty-state">
        <text class="empty-text">暂无订单</text>
      </view>
    </scroll-view>
  </view>
</template>

<script>
// 引入时间格式化工具
import { formatDateTime, toTimeText } from '@/common/date.js';

export default {
  data() {
    return {
      loading: false,
      loadingText: '加载中...',
      activeTab: 0,
      tabs: [
        { name: '全部', status: null },
        { name: '未付款', status: 0 },
        { name: '进行中', status: 2 },
        { name: '已完成', status: 3 },
        { name: '已取消', status: 4 }
      ],
      orderList: [],
      refreshing: false, // 下拉刷新状态
      loading: false,    // 加载状态
      hasMore: true,     // 是否还有更多数据
      pageNum: 1,        // 当前页码
      pageSize: 10       // 每页条数
    }
  },
  computed: {
    filteredOrderList() {
      return this.orderList;
    }
  },
  onLoad(option) {
    if (option.status !== undefined) {
      this.activeTab = parseInt(option.status);
    }
    this.loadData();
  },
  onShow() {
    this.loadData(true);
  },

  methods: {
    // 获取我的订单
    loadData(refresh = false) {
      if (this.loading || (!refresh && !this.hasMore)) return;

      this.loading = true;

      // 获取当前tab对应的状态值
      const currentTab = this.tabs[this.activeTab];
      const statusValue = currentTab ? currentTab.status : null;

      let filter = {
        pageNum: refresh ? 1 : this.pageNum,
        pageSize: this.pageSize,
      }

      if (statusValue !== null) {
        filter.status = statusValue;
      }
      this.loadingText = '加载订单数据...';
      this.$http({
        url: '/order/my/list',
        method: 'GET',
        data: filter
      }).then(res => {
        if (res && res.length >= 0) {
          if (refresh) {
            // 下拉刷新时替换数据
            this.orderList = [...res];
            this.pageNum = 2; // 下一次加载从第2页开始
          } else {
            // 上拉加载时追加数据
            this.orderList = this.orderList.concat(res);
            this.pageNum++;
          }

          this.hasMore = res.length === this.pageSize;
        } else {
          if (refresh) {
            this.orderList = [];
          }
          this.hasMore = false;
        }

        this.loading = false;
        this.refreshing = false;
      }).catch(() => {
        // 请求失败时也要重置状态
        this.loading = false;
        this.refreshing = false;
      });
    },

    // 下拉刷新
    onPullDownRefresh() {
      this.refreshing = true;
      this.loadData(true);
    },

    // 上拉加载更多
    onReachBottom() {
      if (!this.loading && this.hasMore) {
        this.loadData();
      }
    },

    // 切换tab
    switchTab(index) {
      this.activeTab = index;
      this.pageNum = 1;
      this.hasMore = true;
      this.loadData(true);
    },

    navigateToDetail(order) {
      console.log(order);
      uni.navigateTo({
        url: '/order/pages/list/detailed?orderNo=' + order.orderNo + '&status=' + order.status
      });
    },

    enterGroupChat(order) {
      if (!order || !order.orderNo) {
        uni.showToast({
          title: '订单号缺失',
          icon: 'none'
        });
        return;
      }
      const orderNo = order.orderNo;
      const groupName = '订单-' + orderNo;
      let group = null;
      if (this.groupStore && Array.isArray(this.groupStore.groups)) {
        group = this.groupStore.groups.find(g => (g.showGroupName === groupName || g.name === groupName) && !g.quit);
      }
      const openChatWithGroup = (grp) => {
        const chat = {
          type: 'GROUP',
          targetId: grp.id,
          showName: grp.showGroupName || grp.name,
          headImage: grp.headImageThumb,
          isDnd: grp.isDnd
        };
        this.chatStore.openChat(chat);
        const chatIdx = this.chatStore.findChatIdx(chat);
        uni.navigateTo({
          url: '/pages/chat/chat-box?chatIdx=' + chatIdx
        });
      };
      if (group) {
        openChatWithGroup(group);
      } else if (this.groupStore && typeof this.groupStore.loadGroup === 'function') {
        this.groupStore.loadGroup().then(() => {
          const fresh = this.groupStore.groups.find(g => (g.showGroupName === groupName || g.name === groupName) && !g.quit);
          if (fresh) {
            openChatWithGroup(fresh);
          } else {
            uni.showToast({
              title: '群聊未找到',
              icon: 'none'
            });
          }
        });
      } else {
        uni.showToast({
          title: '群聊未找到',
          icon: 'none'
        });
      }
    },

    getStatusClass(status) {
      switch (status) {
        case "0":
          return 'status-unpaid';
        case "1":
          return 'status-completed';
        case "2":
          return 'status-processing';
        case "3":
          return 'status-completed';
        case "4":
          return 'status-cancelled';
        default:
          return '';
      }
    },

    getStatusName(status) {
      switch (status) {
        case "0":
          return '未付款';
        case "1":
          return '已付款';
        case "2":
          return '进行中';
        case "3":
          return '已完成';
        case "4":
          return '已取消';
        default:
          return '';
      }
    },

    // 格式化订单时间
    formatOrderTime(time) {
      if (!time) return '暂无';
      return formatDateTime(time);
    },

    formatHumanizedTime(time) {
      if (!time) return '暂无';
      return toTimeText(time);
    }
  }
}
</script>

<style>
.order-page {
  background-color: #f8f8f8;
  min-height: 100vh;
}

.tab-bar {
  display: flex;
  background-color: #fff;
  border-bottom: 1rpx solid #eee;
  padding: 20rpx 0;
  position: sticky;
  top: 0;
  z-index: 99;
}

.tab-item {
  flex: 1;
  text-align: center;
  font-size: 28rpx;
  color: #666;
  margin: 0 10rpx;
  border-radius: 40rpx;
  line-height: 60rpx;
  width: 120rpx;
  height: 60rpx;
}

.tab-item.active {
  color: #fff;
  font-weight: bold;
  width: 120rpx;
  height: 60rpx;
  background: #333333;
  border-radius: 40rpx;
  line-height: 60rpx;
  margin: 0 auto;
}

.order-list {
  min-height: calc(100vh - 120rpx);
}

.order-item {
  background-color: white;
  margin: 20rpx;
  padding: 20rpx;
  border-radius: 20rpx;
  position: relative;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-title {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
  font-family: Microsoft YaHei;
  padding: 5rpx 13rpx;
}

.order-status {
  padding: 8rpx 16rpx;
  border-radius: 12rpx;
  font-size: 24rpx;
  border-radius: 0rpx 20rpx 0rpx 20rpx;
  text-align: center;
  line-height: 40rpx;
  position: absolute;
  top: 0;
  right: 0;
  width: 80rpx;
  height: 40rpx;
}

.status-unpaid {
  background-color: #EB545E;
  color: #fff;
}

.status-processing {
  background-color: #14AD79;
  color: #fff;
}

.status-completed {
  background-color: #EEEEEE;
  color: #333333;
}

.status-cancelled {
  background-color: #EEEEEE;
  color: #333333;
}

.order-info {
  display: flex;
  margin-bottom: 10rpx;
  padding: 0 13rpx;
  gap: 20rpx;

}

.info-label {
  width: 140rpx;
  color: #999;
  font-size: 26rpx;
}

.info-value {
  margin-left: -20rpx;
  color: #333;
  font-size: 26rpx;
}

.empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.empty-text {
  color: #999;
  font-size: 28rpx;
}

.loading-more,
.no-more {
  text-align: center;
  padding: 20rpx 0;
  color: #999;
  font-size: 26rpx;
}

.order-btn {
  background-color: #14AD79;
  color: #fff;
  font-size: 24rpx;
  font-weight: bold;
  border-radius: 0 0 20rpx 20rpx;
  line-height: 70rpx;
  /* width: 691rpx; */
  height: 70rpx;
  text-align: center;
  margin-top: 20rpx;
}


.order-closebtn {
  background-color: #EB545E;
  color: #fff;
  font-size: 24rpx;
  font-weight: bold;
  border-radius: 0 0 20rpx 20rpx;
  line-height: 70rpx;
  width: 691rpx;
  height: 70rpx;
  text-align: center;
  margin-top: 20rpx;
}
</style>