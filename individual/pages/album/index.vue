<template>
    <view class="album-page">
        <!-- 图片网格 -->
        <view class="image-grid">
            <!-- 上传按钮 -->
            <view class="image-item upload-item">
                <image-upload :maxCount="9" :onSuccess="handleUploadSuccess" :onError="handleUploadError">
                    <view class="upload-button">
                        <text class="add-text">+</text>
                        <text class="upload-text">上传照片</text>
                    </view>
                </image-upload>
            </view>

            <!-- 已上传的图片 -->
            <view class="image-item" v-for="(image, index) in images" :key="index" @click="previewImage(index)">
                <image :src="image.url" class="album-image" mode="aspectFill">
                </image>
                <view class="delete-mask" @click.stop="deleteImage(index)">
                    <image src="/individual/static/icon/close.png" class="delete-icon" mode="aspectFit"></image>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import imageUpload from '@/components/image-upload/image-upload.vue';

export default {
    components: {
        imageUpload
    },
    data() {
        return {
            images: [],
            uploadBatch: [], // 当前批次上传的图片
            expectedUploadCount: 0 // 期望上传的图片数量
        }
    },
    methods: {
        // 处理上传成功的回调
        handleUploadSuccess(file, res) {
            if (res.code === 200) {
                console.log(res, '312312');
                let uploadedImages = [];

                if (Array.isArray(res.data)) {
                    // 多张图片上传完成
                    uploadedImages = res.data.map(item => ({
                        url: item.originUrl
                    }));
                    this.expectedUploadCount = res.data.length;
                } else if (res.data && res.data.originUrl) {
                    // 单张图片上传完成
                    uploadedImages = [{
                        url: res.data.originUrl
                    }];
                    this.expectedUploadCount = this.expectedUploadCount > 0 ? this.expectedUploadCount : 1;
                }

                // 将新上传的图片添加到当前批次
                this.uploadBatch.push(...uploadedImages);

                // 检查是否所有图片都已上传完成
                if (this.uploadBatch.length >= this.expectedUploadCount && this.expectedUploadCount > 0) {
                    // 将批次图片添加到总图片列表
                    this.images.unshift(...this.uploadBatch);

                    // 调用服务器同步
                    const imageUrls = this.images.map(img => img.url);
                    this.uploadImagesToServer(imageUrls);

                    uni.showToast({
                        title: '上传成功',
                        icon: 'success'
                    });

                    // 重置批次数据
                    this.uploadBatch = [];
                    this.expectedUploadCount = 0;
                }
            } else {
                uni.showToast({
                    title: res.message || '上传失败',
                    icon: 'none'
                });

                // 出错时重置批次数据
                this.uploadBatch = [];
                this.expectedUploadCount = 0;
            }
        },

        // 处理上传失败的回调
        handleUploadError(file, error) {
            uni.showToast({
                title: '上传失败',
                icon: 'none'
            });
            console.error('上传失败:', error);

            // 出错时重置批次数据
            this.uploadBatch = [];
            this.expectedUploadCount = 0;
        },

        // 预览图片
        previewImage(index) {
            const urls = this.images.map(item => item.url);
            uni.previewImage({
                current: index,
                urls: urls
            });
        },

        // 删除图片
        deleteImage(index) {
            uni.showModal({
                title: '提示',
                content: '确定要删除这张照片吗？',
                success: (res) => {
                    if (res.confirm) {
                        this.images.splice(index, 1);

                        const imageUrls = this.images.map(img => img.url);
                        this.uploadImagesToServer(imageUrls);

                        uni.showToast({
                            title: '删除成功',
                            icon: 'success'
                        });
                    }
                }
            });
        },

        // 上传图片到服务器
        uploadImagesToServer(imageUrls) {
            console.log('上传图片到服务器:', imageUrls);
            this.$http({
                url: '/user/image/upload',
                method: 'POST',
                data: imageUrls
            }).then(() => {
                console.log('图片信息已同步到服务器');
            }).catch(() => {
                uni.showToast({
                    title: '上传失败',
                    icon: 'none'
                });
            });
        }
    }
}
</script>

<style scoped>
.album-page {
    padding: 20rpx;
    background-color: #f5f5f5;
    min-height: 100vh;
}

.album-header {
    margin-bottom: 30rpx;
}

.album-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.image-grid {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -10rpx;
}

.image-item {
    width: 33.33%;
    padding: 10rpx;
    box-sizing: border-box;
    position: relative;
}

.upload-item {
    border-radius: 10rpx;
    overflow: hidden;
}

.upload-button {
    height: 200rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: #f8f8f8;
    border: 2rpx dashed #ddd;
    border-radius: 10rpx;
}

.add-icon {
    width: 60rpx;
    height: 60rpx;
    margin-bottom: 10rpx;
}

.upload-text {
    font-size: 24rpx;
    color: #999;
}

.album-image {
    width: 100%;
    height: 200rpx;
    border-radius: 10rpx;
}

.delete-mask {
    position: absolute;
    top: 20rpx;
    right: 20rpx;
    width: 40rpx;
    height: 40rpx;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.delete-icon {
    width: 24rpx;
    height: 24rpx;
}

.add-text {
    font-size: 48rpx;
    color: #999;
}
</style>