<template>
    <view class="guide-page">
        <!-- 头像 -->
        <view class="avatar-wrap">
            <image-upload :maxCount="1" :thumbSize="120" :onSuccess="handleAvatarUpload">
                <view class="avatar-box">
                    <image class="avatar" :src="avatarUrl || '/static/image/defaultAvatar.png'" mode="aspectFill" />
                    <image class="edit-icon" src="/static/icon/edit.png" />
                </view>
            </image-upload>
        </view>

        <!-- 表单列表 -->
        <view class="list">
            <!-- 城市选择 -->
            <view class="list-item" @click.stop>
                <view class="item-content">
                    <text class="label">入驻城市</text>
                    <picker mode="selector" :range="cityList" range-key="name" @change="onCityChange">
                        <view class="custom-picker">
                            <view class="value" :class="{ 'picker-selected': cityIndex >= 0 }">
                                {{ (cityIndex >= 0 && cityList[cityIndex] && cityList[cityIndex].name) || '请选择入驻城市' }}
                            </view>
                        </view>
                    </picker>
                </view>
                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>

            <!-- 代理选择 -->
            <view class="list-item" @click.stop v-if="cityIndex >= 0">
                <view class="item-content">
                    <text class="label">所属代理</text>
                    <picker mode="selector" :range="agentList" range-key="companyName" @change="onAgentChange">
                        <view class="custom-picker">
                            <view class="value" :class="{ 'picker-selected': agentIndex >= 0 }">
                                {{ (agentIndex >= 0 && agentList[agentIndex] && agentList[agentIndex].companyName) ||
                                    '请选择所属代理' }}
                            </view>
                        </view>
                    </picker>
                </view>
                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>

            <view class="list-item">
                <text class="label">昵称</text>
                <input class="value" :class="{ 'input-has-value': name }" v-model="name" placeholder="请输入昵称" />
            </view>

            <view class="list-item">
                <text class="label">联系电话</text>
                <input class="value" :disabled="true" @click="phoneInput" :class="{ 'input-has-value': phone }" v-model="userInfo.phone" placeholder="请输入联系电话" />
            </view>

            <!-- 性别选择器 -->
            <view class="list-item" @click.stop>
                <view class="item-content">
                    <text class="label">性别</text>
                    <view class="custom-picker" @click="showGenderPicker">
                        <view class="value" :class="{ 'picker-selected': genderIndex >= 0 }">
                            {{ (genderIndex >= 0 && genderArray[genderIndex] && genderArray[genderIndex].label) ||
                                '请选择性别' }}
                        </view>
                    </view>
                </view>
                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>

            <!-- 年龄选择器 -->
            <view class="list-item" @click.stop>
                <view class="item-content">
                    <text class="label">年龄</text>
                    <picker mode="date" :value="birthday" :start="startDate" :end="endDate" @change="bindDateChange">
                        <view class="custom-picker">
                            <view class="value" :class="{ 'picker-selected': birthday }">
                                {{ birthday ? age + '岁' : '请选择年龄' }}
                            </view>
                        </view>
                    </picker>
                </view>

                <image class="arrow" src="/individual/static/icon/right.png" />
            </view>

            <view class="list-item">
                <text class="label">身高</text>
                <input class="value" :class="{ 'input-has-value': height }" v-model="height" placeholder="请输入身高" />
            </view>

            <view class="list-item">
                <text class="label">体重</text>
                <input class="value" :class="{ 'input-has-value': weight }" v-model="weight" placeholder="请输入体重" />
            </view>

            <view class="list-item multiline">
                <text class="label">自我介绍</text>
                <textarea class="value textarea" :class="{ 'input-has-value': introduction }" v-model="introduction"
                    :maxlength="200" placeholder="请输入自我介绍"></textarea>
            </view>

            <!-- 向导标签（多选） -->
            <view class="list-item tags-container">
                <text class="label">向导标签</text>
                <view class="tags-wrapper">
                    <view v-for="(tag, index) in tagArray" :key="index" class="tag-item"
                        :class="{ selected: selectedTags.includes(index) }" @click="toggleTagSelection(index)">
                        {{ tag.label }}
                    </view>
                </view>
            </view>

            <view class="list-item" @click="openLocation">
                <view class="item-content">
                    <text class="label">我的位置</text>
                    <view class="value location">
                        <image class="loc-icon" src="/static/icon/location.png" />
                        <text>{{ locationText }}</text>
                    </view>
                </view>
                <view class="">
                    <image class="arrow" src="/individual/static/icon/right.png" />
                </view>
            </view>

            <!-- 上传营业执照 -->
            <view class="list-item-img upload-row">
                <text class="label">上传营业执照</text>
                <view class="bg-list">
                    <!-- 已上传的营业执照 -->
                    <view v-if="businessLicenseImages.length > 0" class="bg-item" @click="reuploadBusinessLicense">
                        <image class="bg-img" :src="businessLicenseImages[0]" mode="aspectFill" />
                        <view class="del" @click.stop="removeBusinessLicenseImage(0)">×</view>
                    </view>

                    <!-- 上传按钮（仅在未上传时显示） -->
                    <image-upload v-else :maxCount="1" :thumbSize="200"
                        :onSuccess="(file, res) => handleBusinessLicenseUpload(res)">
                        <view class="add-box">
                            <text class="plus">+</text>
                        </view>
                    </image-upload>
                </view>
            </view>
            <!-- 上传背景图 / 相册 -->
            <view class="list-item-img upload-row">
                <text class="label">上传背景图</text>
                <view class="bg-list">
                    <view v-for="(img, idx) in albumImages" :key="'album' + idx" class="bg-item">
                        <image class="bg-img" :src="img" mode="aspectFill" />
                        <view class="del" @click.stop="removeAlbumImage(idx)">×</view>
                    </view>

                    <image-upload :maxCount="5" :thumbSize="200" :onSuccess="(file, res) => handleAlbumUpload(res)">
                        <view class="add-box">
                            <text class="plus">+</text>
                        </view>
                    </image-upload>
                </view>
            </view>
        </view>

        <!-- 性别选择弹窗 -->
        <uni-popup ref="genderPopup" type="bottom">
            <view class="popup-content">
                <view class="popup-header">
                    <text class="popup-title">选择性别</text>
                    <text class="popup-cancel" @click="hideGenderPicker">取消</text>
                </view>
                <view class="picker-list radio-group">
                    <label v-for="(item, index) in genderArray" :key="index" class="radio-item"
                        @click="selectGender(index)">
                        <text class="radio-label">{{ item.label }}</text>
                        <radio :value="index.toString()" :checked="tempGenderIndex === index" color="#333"
                            style="transform: scale(0.7);" />
                    </label>
                </view>
                <view class="popup-confirm" @click="confirmGender">确定</view>
            </view>
        </uni-popup>
        <!-- 底部提交 -->
        <view class="footer">
            <button class="submit" @click="submit">立即入驻</button>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            avatarUrl: '',
            name: '',
            genderArray: [{
                value: '0',
                label: '男'
            }, {
                value: '1',
                label: '女'
            }],
            genderIndex: -1, // 不设置默认值
            tempGenderIndex: -1, // 临时存储选择的性别
            birthday: '',// 出生日期
            height: '',
            weight: '',
            introduction: '',
            tagArray: [],
            selectedTags: [],
            albumImages: [],
            businessLicenseImages: [],
            locationText: '',
            phone: '',
            locationLng: '',
            locationLat: '',
            cityList: [],
            agentList: [],
            cityIndex: -1,
            agentIndex: -1,
            selectedCity: null,
            selectedAgent: null,
            currentLocationCityName: ''
        }
    },
    computed: {
        userInfo() {
            return this.uni.setStorage.userInfo
        },
        startDate() {
            return '1950-01-01';
        },
        endDate() {
            const now = new Date();
            return `${now.getFullYear() - 18}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        },
        age() {
            if (!this.birthday) return '';
            const birthDate = new Date(this.birthday);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            return age;
        }
    },
    mounted() {
        this.getCurrentLocation()
        this.getGuideCategories()
        this.getCityList()
    },
    methods: {

        reuploadBusinessLicense() {
            // 用户点击已上传的营业执照时提示操作方式
            uni.showToast({
                title: '如需重新上传，请先删除当前图片',
                icon: 'none'
            });
        },


        // 获取城市列表
        getCityList() {
            this.$http({
                url: '/guide/cities',
                method: 'GET'
            }).then(res => {
                if (res) {
                    this.cityList = res;
                    this.matchCurrentCity();
                }
            })
        },

        // 匹配当前城市
        matchCurrentCity() {
            if (this.cityIndex === -1 && this.currentLocationCityName && this.cityList.length > 0) {
                // 尝试完全匹配或包含匹配
                const index = this.cityList.findIndex(city =>
                    this.currentLocationCityName === city.name ||
                    this.currentLocationCityName.includes(city.name) ||
                    city.name.includes(this.currentLocationCityName)
                );

                if (index !== -1) {
                    this.cityIndex = index;
                    this.selectedCity = this.cityList[index];
                    this.getAgentList(this.selectedCity.code);
                    uni.showToast({
                        title: `已自动定位到${this.selectedCity.name}`,
                        icon: 'none'
                    });
                }
            }
        },

        // 城市选择变更
        onCityChange(e) {
            this.cityIndex = e.detail.value;
            this.selectedCity = this.cityList[this.cityIndex];
            this.agentIndex = -1;
            this.selectedAgent = null;
            this.agentList = [];
            this.getAgentList(this.selectedCity.code);
        },

        // 获取代理列表
        getAgentList(cityCode) {
            this.$http({
                url: `/guide/cities/${cityCode}/agents`,
                method: 'GET'
            }).then(res => {
                if (res) {
                    this.agentList = res;
                }
            })
        },

        // 代理选择变更
        onAgentChange(e) {
            this.agentIndex = e.detail.value;
            this.selectedAgent = this.agentList[this.agentIndex];
        },

        // 生日选择变更处理
        onBirthdayChange(value) {
            this.birthday = value;
        },
        // 获取向导分类
        getGuideCategories() {
            this.$http({
                url: '/guide/categories/list',
                method: 'GET',
            }).then(res => {
                console.log(res, '向导分类')
                if (res) {
                    this.tagArray = res.map(item => ({
                        value: item.wizardTypeId,
                        label: item.typeName
                    }));
                    console.log('转换后的tagArray:', this.tagArray);
                }
            }).catch(err => {
                console.error('获取向导分类失败', err);
                uni.showToast({ title: '获取向导分类失败，请稍后重试', icon: 'none' });
            })
        },

        phoneInput() {
            uni.showToast({
                title: '联系电话不可修改，如有变更请联系管理员',
                icon: 'none'
            });
        },
        // 获取当前经纬度
        getCurrentLocation() {
            uni.getLocation({
                type: 'wgs84',
                success: (res) => {
                    this.locationLng = res.longitude
                    this.locationLat = res.latitude
                    // 调用后端逆解析地址接口
                    this.$http({
                        url: "/system/geocoder",
                        method: "GET",
                        data: {
                            lat: res.latitude,
                            lng: res.longitude,
                        }
                    }).then(res => {
                        console.log(res, '逆解析地址')
                        this.locationText = res.result.address

                        // 尝试提取城市名称
                        if (res.result && res.result.address_component) {
                            this.currentLocationCityName = res.result.address_component.city;
                        } else if (res.result && res.result.addressComponent) {
                            this.currentLocationCityName = res.result.addressComponent.city;
                        }

                        this.matchCurrentCity();
                    })
                }
            });
        },

        // 上传头像
        handleAvatarUpload(file, res) {
            if (res && res.data && res.data.originUrl) {
                this.avatarUrl = res.data.originUrl;
            }
        },

        // 上传营业执照
        handleBusinessLicenseUpload(res) {
            if (res && res.data && res.data.originUrl) {
                this.businessLicenseImages = [res.data.originUrl];
            }
        },

        // 删除营业执照
        removeBusinessLicenseImage(index) {
            this.businessLicenseImages.splice(index, 1);
        },

        // 上传背景图
        handleAlbumUpload(res) {
            if (res && res.data && res.data.originUrl) {
                if (this.albumImages.length < 5) {
                    this.albumImages.push(res.data.originUrl);
                } else {
                    uni.showToast({ title: '最多上传5张背景图', icon: 'none' });
                }
            }
        },

        // 删除背景图
        removeAlbumImage(index) {
            this.albumImages.splice(index, 1);
        },

        // 显示性别选择器
        showGenderPicker() {
            this.tempGenderIndex = this.genderIndex;
            this.$refs.genderPopup.open();
        },

        // 隐藏性别选择器
        hideGenderPicker() {
            this.$refs.genderPopup.close();
        },

        // 选择性别项
        selectGender(index) {
            this.tempGenderIndex = index;
        },

        // 确认性别选择
        confirmGender() {
            this.genderIndex = this.tempGenderIndex;
            this.$refs.genderPopup.close();
        },

        // 日期选择变化
        bindDateChange(e) {
            this.birthday = e.detail.value;
        },

        // 切换标签选择状态（多选）
        toggleTagSelection(index) {
            const selectedIndex = this.selectedTags.indexOf(index);
            if (selectedIndex > -1) {
                this.selectedTags.splice(selectedIndex, 1);
            } else {
                this.selectedTags.push(index);
            }
        },

        // 打开地图选择位置
        openLocation() {
            uni.chooseLocation({
                success: (res) => {
                    this.locationText = res.name || (res.address || '已选位置');
                    this.locationLng = res.longitude
                    this.locationLat = res.latitude
                }
            })
        },

        // 验证手机号格式
        validatePhone(phone) {
            const phoneRegex = /^1[3-9]\d{9}$/;
            return phoneRegex.test(phone);
        },

        // 提交
        submit() {
            // 基本非空验证
            if (!this.selectedCity) {
                uni.showToast({ title: '请选择入驻城市', icon: 'none' });
                return;
            }
            if (!this.selectedAgent) {
                uni.showToast({ title: '请选择所属代理', icon: 'none' });
                return;
            }
            if (!this.avatarUrl) {
                uni.showToast({ title: '请上传头像', icon: 'none' });
                return;
            }

            if (!this.name.trim()) {
                uni.showToast({ title: '请输入昵称', icon: 'none' });
                return;
            }

            if (!this.phone) {
                uni.showToast({ title: '请输入联系电话', icon: 'none' });
                return;
            }

            if (!this.validatePhone(this.phone)) {
                uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
                return;
            }

            if (this.genderIndex < 0) {
                uni.showToast({ title: '请选择性别', icon: 'none' });
                return;
            }

            if (!this.birthday) {
                uni.showToast({ title: '请选择年龄', icon: 'none' });
                return;
            }

            if (this.businessLicenseImages.length === 0) {
                uni.showToast({ title: '请上传营业执照', icon: 'none' });
                return;
            }

            if (!this.locationText) {
                uni.showToast({ title: '请选择位置', icon: 'none' });
                return;
            }

            // 检查向导标签是否已选择
            if (this.selectedTags.length === 0) {
                uni.showToast({ title: '请选择向导标签', icon: 'none' });
                return;
            }

            // 构造选中的标签值数组
            const selectedTagValues = this.selectedTags.map(index => this.tagArray[index].value);

            const payload = {
                cityCode: this.selectedCity.code,
                cityName: this.selectedCity.name,
                tenantId: this.selectedAgent.tenantId,
                img: this.avatarUrl,
                wizardName: this.name,
                phone: this.userInfo.phone,
                sex: this.genderArray[this.genderIndex].value,
                age: this.age,
                height: this.height,
                weight: this.weight,
                description: this.introduction,
                wizardTypeId: selectedTagValues.join(','),
                locationName: this.locationText,
                backgroundImgs: this.albumImages.join(','),
                business: this.businessLicenseImages.join(','),
                locationLng: this.locationLng,
                locationLat: this.locationLat
            };

            console.log('提交数据', payload);
            this.$http({
                url: '/guide/apply',
                method: 'POST',
                data: payload
            }).then(res => {
                console.log('提交成功', res);
                uni.showToast({ title: '提交成功，等待审核', icon: 'success' });
                setTimeout(() => {
                    uni.navigateBack({
                        delta: 2,
                    });
                }, 1500);
            }).catch(err => {
                console.error('提交失败', err);
                uni.showToast({ title: '提交失败，请稍后重试', icon: 'none' });
            })
        }
    }
}
</script>

<style scoped>
.guide-page {
    background: #fff;
    min-height: 100vh;
    padding-bottom: 120rpx;
}

.avatar-wrap {
    display: flex;
    justify-content: center;
    padding: 20rpx 0 10rpx;
}

.avatar-box {
    position: relative;
    width: 160rpx;
    height: 160rpx;
    border-radius: 80rpx;
    overflow: hidden;
}

.avatar {
    width: 100%;
    height: 100%;
}

.edit-icon {
    position: absolute;
    right: 26rpx;
    bottom: 21rpx;
    width: 44rpx;
    height: 44rpx;
}

.list {
    margin-top: 10rpx;
    background: #fff;
}

.list-item {
    display: flex;
    align-content: center;
    padding: 26rpx 30rpx;
    border-bottom: 1px solid #f0f0f0;
}

.list-item-img {
    display: flex;
    flex-direction: column;
    padding: 26rpx 30rpx;
    border-bottom: 1px solid #f0f0f0;
}

.item-content {
    display: flex;
    flex-direction: row;
    align-content: center;
    flex: 1;
}

.label {
    width: 210rpx;
    color: #333;
    font-size: 28rpx;
}

.value {
    color: #999;
    font-size: 30rpx;
}

.value.input-has-value {
    color: #333;
}

.value.picker-selected {
    color: #333;
}

.value input,
.value textarea,
.value .uni-input {
    text-align: left;
}

.arrow {
    width: 14rpx;
    height: 22rpx;
    margin-left: 10rpx;
}

.multiline {
    align-items: flex-start;
}

.textarea {
    width: 64%;
    height: 200rpx;
    font-size: 28rpx;
    color: #999;
    text-align: left;
    border: none;
    resize: none;
}

.textarea.input-has-value {
    color: #333;
}

.location {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10rpx;
}

.loc-icon {
    width: 28rpx;
    height: 28rpx;
    margin-right: 8rpx;
}

.upload-row .bg-list {
    display: flex;
    align-items: center;
    gap: 18rpx;
    margin-top: 20rpx;
    flex: 1;
}

.bg-item {
    position: relative;
    width: 160rpx;
    height: 120rpx;
    border-radius: 8rpx;
    overflow: hidden;
}

.bg-img {
    width: 100%;
    height: 100%;
}

.del {
    position: absolute;
    top: 0;
    right: 0;
    width: 40rpx;
    height: 40rpx;
    background: #ff4d4f;
    color: #fff;
    border-radius: 20rpx;
    text-align: center;
    line-height: 40rpx;
    font-size: 34rpx;
    z-index: 10;
}

.add-box {
    width: 160rpx;
    height: 160rpx;
    border: 2rpx dashed #e6e6e6;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.plus {
    font-size: 56rpx;
    color: #ccc;
}

.footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 28rpx;
    padding: 0 30rpx;
    z-index: 10;
}

.submit {
    width: 100%;
    height: 86rpx;
    border-radius: 43rpx;
    background: #333;
    color: #fff;
    font-size: 32rpx;
    border: none;
}

.submit.disabled {
    opacity: 0.6;
    background: #e6e6e6;
}

/* 自定义选择器样式 */
.custom-picker {
    flex: 1;
    height: 100%;
}

/* 向导标签样式 */
.tags-container {
    flex-direction: column;
    align-items: flex-start;
}

.tags-wrapper {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 20rpx;
    padding: 10rpx 0;
    margin-top: 20rpx;
}

.tag-item {
    padding: 10rpx 20rpx;
    background-color: #f5f5f5;
    border-radius: 30rpx;
    font-size: 26rpx;
    color: #666;
}

.tag-item.selected {
    background-color: #333;
    color: #fff;
}

/* 弹窗样式 */
.popup-content {
    background-color: #fff;
    border-top-left-radius: 20rpx;
    border-top-right-radius: 20rpx;
    padding: 20rpx;
    position: relative;
    z-index: 111;
}

.popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20rpx;
    border-bottom: 1px solid #f0f0f0;
}

.popup-title {
    font-size: 32rpx;
    color: #333;
    font-weight: bold;
}

.popup-cancel {
    font-size: 28rpx;
    color: #999;
}

.picker-view {
    height: 300rpx;
    margin: 20rpx 0;
}

.picker-list {
    max-height: 400rpx;
    overflow-y: auto;
}

.picker-item {
    padding: 30rpx 20rpx;
    font-size: 30rpx;
    color: #999;
    border-bottom: 1px solid #f0f0f0;
}

.picker-item:last-child {
    border-bottom: none;
}

.picker-item-selected {
    color: #333;
    font-weight: bold;
}

.popup-confirm {
    margin-top: 20rpx;
    padding: 20rpx;
    background-color: #333;
    color: #fff;
    text-align: center;
    border-radius: 10rpx;
    font-size: 32rpx;
}

.radio-group {
    padding: 20rpx 0;
}

.radio-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 20rpx;
    border-bottom: 1px solid #f0f0f0;
}

.radio-item:last-child {
    border-bottom: none;
}

.radio-label {
    font-size: 30rpx;
    color: #333;
    margin-left: 10rpx;
}
</style>