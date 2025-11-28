<template>
	<view @click="selectAndUpload()">
		<slot></slot>
	</view>
</template>

<script>
import UNI_APP from '@/.env.js'

export default {
	name: "image-upload",
	data() {
		return {
			uploadHeaders: {
				"accessToken": uni.getStorageSync('loginInfo').accessToken
			}
		}
	},
	props: {
		maxCount: {
			type: Number,
			default: 1
		},
		maxSize: {
			type: Number,
			default: 5 * 1024 * 1024
		},
		sourceType: {
			type: String,
			default: 'album'
		},
		isPermanent: {
			type: Boolean,
			default: false
		},
		thumbSize: {
			type: Number,
			default: 50
		},
		onBefore: {
			type: Function,
			default: null
		},
		onSuccess: {
			type: Function,
			default: null
		},
		onError: {
			type: Function,
			default: null
		},
		// 新增 onStart 回调，用于通知父组件开始上传
		onStart: {
			type: Function,
			default: null
		},
		// 新增 hideLoading 控制是否隐藏loading
		hideLoading: {
			type: Boolean,
			default: true
		}
	},
	methods: {
		selectAndUpload() {
			uni.chooseImage({
				count: this.maxCount,
				sourceType: [this.sourceType],
				sizeType: ['original'],
				success: (res) => {
					// 通知父组件开始上传
					this.onStart && this.onStart(res.tempFiles);

					res.tempFiles.forEach((file) => {
						if (!this.onBefore || this.onBefore(file)) {
							// 调用上传图片的接口
							this.uploadImage(file);
						}
					})
				}
			})
		},
		uploadImage(file) {
			// 只有当 hideLoading 为 true 时才显示 loading
			if (this.hideLoading) {
				uni.showLoading({
					title: '上传中...'
				});
			}

			let action = `/image/upload?isPermanent=${this.isPermanent}&thumbSize=${this.thumbSize}`
			uni.uploadFile({
				url: UNI_APP.BASE_URL + action,
				header: {
					accessToken: uni.getStorageSync("loginInfo").accessToken
				},
				filePath: file.path,
				name: 'file',
				success: (res) => {
					let data = JSON.parse(res.data);
					if (data.code != 200) {
						uni.showToast({
							icon: "none",
							title: data.message,
						})
						this.onError && this.onError(file, data);
					} else {
						this.onSuccess && this.onSuccess(file, data);
					}
				},
				fail: (err) => {
					console.log(err);
					this.onError && this.onError(file, err);
				},
				// 只有当 hideLoading 为 true 时才隐藏 loading
				complete: () => {
					if (this.hideLoading) {
						uni.hideLoading();
					}
				}
			})
		}
	}
}
</script>
<style></style>