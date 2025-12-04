<template>
    <view class="bind-bank-card-page">
        <!-- 银行卡信息表单 -->
        <view class="form-item">
            <text class="label">真实姓名</text>
            <input v-model="form.realName" type="text" placeholder="请输入真实姓名" class="input-field" />
        </view>
        <view class="form-item" v-if="!hasMerchantId">
            <text class="label">身份证号</text>
            <input v-model="form.idCard" type="idcard" placeholder="请输入身份证号" class="input-field" />
        </view>

        <view class="form-item">
            <text class="label">银行卡号</text>
            <input v-model="form.cardNo" type="number" placeholder="请输入银行卡号" class="input-field" />
        </view>
        <view class="form-item" v-if="!hasMerchantId">
            <text class="label">预留手机号</text>
            <input v-model="form.mobile" type="number" placeholder="请输入预留手机号" class="input-field" />
        </view>

        <view class="form-item" v-if="!hasMerchantId">
            <text class="label">有效期类型</text>
            <radio-group @change="onValidityTypeChange" style="display:flex; align-items:center;">
                <label class="radio" style="margin-right: 20rpx;">
                    <radio value="1" :checked="form.certValidityType === '1'" color="#333"/>长期
                </label>
                <label class="radio">
                    <radio value="0" :checked="form.certValidityType === '0'" color="#333"/>非长期
                </label>
            </radio-group>
        </view>
        <view class="form-item" v-if="!hasMerchantId">
            <text class="label">开始日期</text>
             <picker mode="date" :value="displayBeginDate" @change="bindBeginDateChange" class="input-field">
                <view class="picker-text" :class="{placeholder: !form.certBeginDate}">
                    {{ displayBeginDate || '请选择开始日期' }}
                </view>
            </picker>
        </view>
        <view class="form-item" v-if="!hasMerchantId && form.certValidityType === '0'">
            <text class="label">结束日期</text>
            <picker mode="date" :value="displayEndDate" @change="bindEndDateChange" class="input-field">
                <view class="picker-text" :class="{placeholder: !form.certEndDate}">
                    {{ displayEndDate || '请选择结束日期' }}
                </view>
            </picker>
        </view>

        <view class="form-item">
            <text class="label">银行名称</text>
            <input v-model="form.bankName" type="text" placeholder="请输入银行名称(选填)" class="input-field" />
        </view>

        <view class="form-item">
            <text class="label">银行所在省</text>
            <input v-model="form.provId" type="number" placeholder="请输入省份代码(如:100000)" class="input-field" />
        </view>
        <view class="form-item">
            <text class="label">银行所在市</text>
            <input v-model="form.areaId" type="number" placeholder="请输入城市代码(如:110000)" class="input-field" />
        </view>

        <!-- 完成认证按钮 -->
        <button class="complete-auth-btn" :loading="loading" @click="submitForm">
            提交绑卡
        </button>
    </view>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import http from '@/common/request.js';
import { useUserStore } from '@/store/userStore';

const userStore = useUserStore();
const loading = ref(false);
const hasMerchantId = ref(false); // Whether user is already registered

const form = reactive({
    realName: '',
    idCard: '',
    cardNo: '',
    mobile: '',
    bankName: '',
    certValidityType: '1',
    certBeginDate: '',
    certEndDate: '',
    provId: '',
    areaId: ''
});

const displayBeginDate = computed(() => {
    if (!form.certBeginDate) return '';
    return form.certBeginDate.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
});

const displayEndDate = computed(() => {
    if (!form.certEndDate) return '';
    return form.certEndDate.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
});

const onValidityTypeChange = (e) => {
    form.certValidityType = e.detail.value;
};

const bindBeginDateChange = (e) => {
    form.certBeginDate = e.detail.value.replace(/-/g, '');
};

const bindEndDateChange = (e) => {
    form.certEndDate = e.detail.value.replace(/-/g, '');
};

// Check if user has existing cards (registered)
const checkUserStatus = () => {
    const wizardId = userStore.userInfo.id;
    if (!wizardId) return;
    
    http({
        url: `/trip/bankCard/guide/list/${wizardId}`,
        method: 'GET'
    }).then(res => {
        // If list contains any card with merchantId, user is registered
        if (res.data && res.data.length > 0) {
            const registered = res.data.some(card => card.merchantId);
            if (registered) {
                hasMerchantId.value = true;
            }
        }
    });
};

const submitForm = () => {
    if (!form.realName) return uni.showToast({ title: '请输入姓名', icon: 'none' });
    // Only validate ID Card and Mobile if not registered
    if (!hasMerchantId.value) {
        if (!form.idCard) return uni.showToast({ title: '请输入身份证号', icon: 'none' });
        if (!form.mobile) return uni.showToast({ title: '请输入手机号', icon: 'none' });
        if (!form.certBeginDate) return uni.showToast({ title: '请选择开始日期', icon: 'none' });
        if (form.certValidityType === '0' && !form.certEndDate) return uni.showToast({ title: '请选择结束日期', icon: 'none' });
    }
    if (!form.cardNo) return uni.showToast({ title: '请输入卡号', icon: 'none' });
    if (!form.provId) return uni.showToast({ title: '请输入省份代码', icon: 'none' });
    if (!form.areaId) return uni.showToast({ title: '请输入城市代码', icon: 'none' });

    loading.value = true;
    
    // Construct payload
    const payload = {
        ...form,
        wizardId: userStore.userInfo.id, // Assume userInfo.id is wizardId
        isDefault: 'Y'
    };

    http({
        url: '/trip/bankCard/guide/bind',
        method: 'POST',
        data: payload
    }).then(res => {
        uni.showToast({ title: '绑卡申请提交成功', icon: 'success' });
        setTimeout(() => {
            uni.navigateBack();
        }, 1500);
    }).catch(err => {
        uni.showToast({ title: err.msg || '绑卡失败', icon: 'none' });
    }).finally(() => {
        loading.value = false;
    });
};

onMounted(() => {
    checkUserStatus();
});
</script>

<style scoped>
.bind-bank-card-page {
    padding: 40rpx;
    background-color: #ffffff;
    min-height: 100vh;
}

.form-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #eee;
}

.form-item:last-child {
    border-bottom: none;
}

.label {
    font-size: 28rpx;
    color: #333;
    width: 180rpx;
}

.input-field {
    flex: 1;
    height: 60rpx;
    font-size: 28rpx;
    color: #333;
}

.picker-text {
    font-size: 28rpx;
    color: #333;
    height: 60rpx;
    line-height: 60rpx;
}

.placeholder {
    color: #808080;
}

.complete-auth-btn {
    width: 100%;
    height: 80rpx;
    margin-top: 60rpx;
    background-color: #333;
    color: white;
    border-radius: 40rpx;
    font-size: 32rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>
