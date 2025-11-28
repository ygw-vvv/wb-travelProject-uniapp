<template>
	<view>
		<view @click="selectAndUpload()" class="upload-container">
			<slot></slot>
		</view>
		<!-- 全屏遮罩层 -->
		<view v-if="uploading" class="fullscreen-mask"></view>
	</view>
</template>

<script>
import UNI_APP from '@/.env.js'

export default {
	name: "image-upload",
	data() {
		return {
			uploading: false, // 控制遮罩显示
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
		onStart: {
			type: Function,
			default: null
		},
		hideLoading: {
			type: Boolean,
			default: true
		}
	},
	methods: {
		selectAndUpload() {
			// 如果正在上传，则阻止新的上传操作
			if (this.uploading) return;

			uni.chooseImage({
				count: this.maxCount,
				sourceType: [this.sourceType],
				sizeType: ['original'],
				success: (res) => {
					this.onStart && this.onStart(res.tempFiles);

					res.tempFiles.forEach((file) => {
						if (!this.onBefore || this.onBefore(file)) {
							this.uploadImage(file);
						}
					})
				}
			})
		},
		uploadImage(file) {
			// 设置上传状态为true，显示遮罩
			this.uploading = true;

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
				complete: () => {
					// 无论成功还是失败都隐藏遮罩和loading
					this.uploading = false;
					if (this.hideLoading) {
						uni.hideLoading();
					}
				}
			})
		}
	}
}
</script>

<style scoped>
.upload-container {
	position: relative;
}

.fullscreen-mask {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.5);
	display: flex;
	justify-content: center;
	align-items: center;
	color: white;
	z-index: 9999;
}
</style>