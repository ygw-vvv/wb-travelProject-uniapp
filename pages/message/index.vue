<template>
	<view class="container">
		<!-- 标签栏 -->
		<view class="tab-bar">
			<view class="tab-item" v-for="(tab, index) in tabs" :key="index" :class="{ active: activeTab === index }"
			      @click="switchTab(index)">
				{{ tab.name }}
			</view>
		</view>
		
		<!-- 搜索栏 -->
		<view class="nav-bar" v-if="showSearch">
			<view class="nav-search">
				<uni-search-bar focus="true" radius="100" v-model="searchText" cancelButton="none" placeholder="搜索">
				</uni-search-bar>
			</view>
		</view>
		<system-chat v-if="tabs[activeTab].key === 'system'" :search-text="searchText"/>
		<group v-else-if="tabs[activeTab].key === 'group'" :search-text="searchText"/>
		<chat v-else :chat-type="tabs[activeTab].key" :search-text="searchText"/>
		
		<!-- 内容区域 -->
		<!--        <view class="content-container">-->
		<!--            &lt;!&ndash; 全部消息 &ndash;&gt;-->
		<!--            <view v-show="activeTab === 0" class="tab-content all-content">-->
		<!--                &lt;!&ndash; 系统消息 &ndash;&gt;-->
		<!--                <system-chat :search-text="searchText" />-->
		
		<!--                &lt;!&ndash; 客户消息 &ndash;&gt;-->
		<!--                <chat chat-type="customer" :search-text="searchText" />-->
		
		<!--                &lt;!&ndash; 群聊消息 &ndash;&gt;-->
		<!--                <group :search-text="searchText" />-->
		<!--            </view>-->
		
		<!--            &lt;!&ndash; 系统消息 &ndash;&gt;-->
		<!--            <view v-show="activeTab === 1" class="tab-content">-->
		<!--                <system-chat :search-text="searchText" />-->
		<!--            </view>-->
		
		<!--            &lt;!&ndash; 客户消息 &ndash;&gt;-->
		<!--            &lt;!&ndash; <view v-show="activeTab === 2" class="tab-content">-->
		<!--                <chat chat-type="customer" :search-text="searchText" />-->
		<!--            </view> &ndash;&gt;-->
		
		<!--            &lt;!&ndash; 群聊消息 &ndash;&gt;-->
		<!--            <view v-show="activeTab === 3" class="tab-content">-->
		<!--                <group :search-text="searchText" />-->
		<!--            </view>-->
		<!--        </view>-->
	</view>
</template>

<script>
import chat from '@/pages/chat/chat.vue'
import group from '@/pages/group/group.vue'
import systemChat from '@/pages/systemChat/index.vue'
import messageMix from '@/common/messageMix'

export default {
	mixins: [messageMix],
	components: {
		chat,
		group,
		systemChat
	},
	data() {
		return {
			activeTab: 0,
			showSearch: false,
			searchText: "",
			tabs: [
				{name: '全部', key: 'all'},
				{name: '系统消息', key: 'system'},
				// { name: '客户消息' },
				//{name: '群聊消息', key: 'group'}
			]
		}
	},
	onLoad() {
	},
	onShow() {
		this.refreshUnreadBadge();
	},
	methods: {
		switchTab(index) {
			this.activeTab = index;
            console.log(this.tabs[index].key);
            
		},
		onSearch() {
			this.showSearch = !this.showSearch;
			this.searchText = "";
		}
	}
}
</script>

<style>
.container {
	background-color: #f5f5f5;
	height: 100vh;
	display: flex;
	flex-direction: column;
}

.content-container {
	flex: 1;
	overflow: hidden;
	position: relative;
}

.tab-content {
	height: 100%;
	overflow-y: auto;
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}

.all-content {
	display: flex;
	flex-direction: column;
}

.section-title {
	padding: 20rpx 30rpx 10rpx;
	font-size: 28rpx;
	color: #666;
	background-color: #f5f5f5;
	font-weight: 500;
}

.tab-bar {
	display: flex;
	background-color: #fff;
	border-bottom: none;
	justify-content: center;
	padding: 20rpx 10rpx;
	box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
	flex-shrink: 0;
}

.tab-item {
	flex: 1;
	text-align: center;
	font-size: 26rpx;
	color: #333;
	padding: 10rpx 0;
	transition: all 0.3s;
	background: #fff;
	/* border-radius: 30rpx; */
	margin: 0 10rpx;
}

.tab-item.active {
	color: #fff;
	font-size: 26rpx;
	background: #333;
	/* border-radius: 30rpx; */
}

.nav-bar {
	background-color: #fff;
	padding: 0 20rpx 20rpx;
	flex-shrink: 0;
}
</style>
