<template>
	<view>
		<!-- <view class="" v-html="userAgreement" ></view> -->
	</view>
</template>

<script>
export default {
	data() {
		return {
			userAgreement: ''
		}
	},
	methods: {
		getUserAgreement() {
			let params = {
				pageNum: 1,
				pageSize: 10
			}
			//获取用户协议
			this.$http({
				url: '/login/privacy?pageNum=' + params.pageNum + '&pageSize=' + params.pageSize,
				method: 'GET'
			}).then(res => {
				console.log('获取用户协议成功', res);
				if (res.status === 0) {
					this.userAgreement = res.data.userAgreement;
				}
			}).catch(err => {
				console.log('获取用户协议失败', err);
			})
		}
	},
	onLoad() {
		this.getUserAgreement();
	}
}
</script>

<style></style>