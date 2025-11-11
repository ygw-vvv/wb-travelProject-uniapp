<template>
    <view class="appointment-page">
        <!-- 页面标题 -->
        <view class="fixed-title">
            <!-- 返回按钮 -->
            <view class="back-btn" @click="navigateBack">
                <image src="/static/icon/back.png" mode="aspectFill" class="back-icon"></image>
            </view>

            <view class="title">
                预约下单
            </view>
        </view>

        <!-- 用户信息 -->
        <view class="user-info">
            <image :src="userInfo.avatar" class="avatar"></image>
            <view class="user-details">
                <text class="name">{{ userInfo.name }}</text>
                <view class="tags">
                    <text class="tag">{{ userInfo.level }}</text>
                    <text class="tag">{{ userInfo.age }}岁</text>
                    <text class="tag">{{ userInfo.height }}cm</text>
                    <text class="tag">{{ userInfo.weight }}kg</text>
                </view>
            </view>
        </view>

        <!-- 目的地 -->
        <view class="form-item" @click="showMapSelector">
            <text class="label">目的地</text>
            <text class="input location-input">{{ destination || '请输入选择目的地' }}</text>
        </view>

        <!-- 联系电话 -->
        <view class="form-item">
            <text class="label">联系电话</text>
            <text class="value">{{ phone }}</text>
        </view>

        <!-- 预约时长 -->
        <view class="form-item">
            <text class="label">预约时长</text>
            <view class="duration-control">
                <view class="btn-minus" @click="decreaseDuration">
                    <image src="/static/icon/reduce.png" mode="aspectFill" class="reduce-icon"></image>
                </view>
                <text class="duration-text">{{ duration }}小时</text>
                <view class="btn-plus" @click="increaseDuration">
                    <image src="/static/icon/plus.png" mode="aspectFill" class="plus-icon"></image>
                </view>
            </view>
        </view>

        <!-- 预约日期 -->
        <view class="form-item">
            <text class="label">预约日期</text>
            <uni-datetime-picker v-model="selectedDate" type="date" :start="minDate" :end="maxDate"
                placeholder="请选择预约日期" @change="onDateChange" :border="false" />
        </view>

        <!-- 项目选择 -->
        <view class="form-item project-selector">
            <text class="label">项目选择</text>
            <view class="project-grid">
                <block v-for="(item, index) in projects" :key="index">
                    <button class="project-btn" :class="{ active: selectedProject === index }"
                        @click="selectProject(index)">
                        {{ item }}
                    </button>
                </block>
            </view>
        </view>

        <!-- 车费 -->
        <view class="form-item">
            <text class="label">车费</text>
            <text class="price">¥{{ fee }}</text>
        </view>

        <!-- 保险 -->
        <view class="form-item">
            <view class="insurance">
                <text class="label">保险</text>
                <text class="desc">多一份保障，家人更安心</text>
            </view>
            <text class="price">¥{{ insurancePrice }}</text>
        </view>

        <!-- 总价与支付按钮 -->
        <view class="total-section">
            <text class="total-price">¥{{ totalPrice }}</text>
            <view class="pay-btn">去支付</view>
        </view>
    </view>
</template>

<script>

export default {
    data() {    
        return {
            mapSelectorVisible: false,
            userInfo: {
                avatar: '/static/test/1.jpg',
                name: '王小二',
                level: '五级美食向导',
                age: 30,
                height: 168,
                weight: 60
            },
            destination: '',
            phone: '14725883699',
            selectedDate: '', // 当前选择的日期
            minDate: '',      // 最小可选日期（今天）
            maxDate: '2030-12-31', // 最大可选日期
            duration: 1,
            projects: ['景点', '景点', '景点', '景点', '景点', '景点', '景点', '景点', '景点', '景点'],
            selectedProject: 0,
            fee: 258,
            insurancePrice: 258,
            isInsuranceSelected: true
        }
    },
    computed: {
        totalPrice() {
            return this.fee + (this.isInsuranceSelected ? this.insurancePrice : 0);
        }
    },
    mounted() {
        const now = new Date();
        this.minDate = now.toISOString().split('T')[0];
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
            console.log(e.detail.date);
            this.selectedDate = e.detail.date;
        },
        selectProject(index) {
            this.selectedProject = index;
        },
        // 打开地图选择器
        showMapSelector() {
            wx.chooseLocation({
                success: (res) => {
                    console.log(res);
                    this.destination = res.name;
                },
            })
        },

        navigateBack(){
            uni.navigateBack({
                delta: 1
            })
        }
    }
}
</script>

<style scoped>
.appointment-page {
    background-color: #fff;
    padding: 20rpx;
}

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
    align-items: center;
    justify-content: center;
}

.back-btn {
    position: absolute;
    left: 10rpx;
    top: 130rpx;
    transform: translateY(-50%);
    width: 80rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.back-icon {
    width: 18rpx;
    height: 31rpx;
}

.title {
    margin-top: 90rpx;
}

.user-info {
    display: flex;
    align-items: center;
    margin-bottom: 40rpx;
    padding: 20rpx;
    background-color: white;
    border-radius: 12rpx;
    margin-top: 180rpx;
}

.avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    margin-right: 20rpx;
}

.user-details {
    flex: 1;
}

.name {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 10rpx;
}

.tags {
    display: flex;
    gap: 10rpx;
}

.tag {
    font-size: 24rpx;
    color: #666;
    background-color: #eee;
    padding: 4rpx 12rpx;
    border-radius: 12rpx;
}

.form-item {
    margin-bottom: 30rpx;
    background-color: white;
    padding: 20rpx;
    border-radius: 12rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.label {
    font-size: 28rpx;
    color: #333;
}

.input {
    font-size: 28rpx;
    color: #666;
    border: none;
    outline: none;
    flex: 1;
    padding: 0;
    margin-left: 20rpx;
    text-align: right;
}

.value {
    font-size: 28rpx;
    color: #333;
    margin-left: 20rpx;
}

.duration-control {
    display: flex;
    align-items: center;
    gap: 20rpx;
}

.btn-minus,
.btn-plus {
    width: 40rpx;
    height: 40rpx;
    background-color: #eee;
    border: none;
    border-radius: 50%;
    font-size: 28rpx;
    color: #333;
}

.reduce-icon {
    width: 35rpx;
    height: 35rpx;
}

.plus-icon {
    width: 35rpx;
    height: 35rpx;
}

.duration-text {
    font-size: 28rpx;
    color: #333;
}

.project-selector {
    display: inline-block !important;
}

.project-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20rpx;
    margin-top: 20rpx;
}

.project-btn {
    width: 155rpx;
    border: 1rpx solid #ddd;
    border-radius: 8rpx;
    font-size: 20rpx;
    color: #333;
    background-color: white;
}

.project-btn.active {
    background-color: #333;
    color: white;
    border-color: #333;
}

.total-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 40rpx;
    padding: 20rpx;
    background-color: white;
    border-radius: 12rpx;
}

.total-price {
    font-size: 36rpx;
    color: #e64340;
    font-weight: bold;
}

.pay-btn {
    width: 200rpx;
    height: 80rpx;
    background-color: #333;
    color: white;
    font-size: 32rpx;
    border-radius: 40rpx;
    line-height: 80rpx;
    border: none;
    text-align: center;
}

.insurance {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10rpx;
}

.desc {
    font-size: 24rpx;
    color: #e64340;
    margin-left: 10rpx;
}

.location-input {
    font-size: 28rpx;
    color: #666;
    flex: 1;
    padding: 0;
    margin-left: 20rpx;
    text-align: right;
}
</style>