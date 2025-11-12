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
            images: [
                // 示例数据，实际应从服务器获取
                // { url: 'https://example.com/image1.jpg' },
                // { url: 'https://example.com/image2.jpg' }
            ]
        }
    },
    methods: {
        // 处理上传成功的回调
        handleUploadSuccess(file, res) {
            if (res.code === 200) {
                console.log(res,'312312');
                this.images.unshift({
                    
                    url: res.data.originUrl // 假设返回的图片URL在data.originalUrl中
                });
                uni.showToast({
                    title: '上传成功',
                    icon: 'success'
                });
            } else {
                uni.showToast({
                    title: res.message || '上传失败',
                    icon: 'none'
                });
            }
        },

        // 处理上传失败的回调
        handleUploadError(file, error) {
            uni.showToast({
                title: '上传失败',
                icon: 'none'
            });
            console.error('上传失败:', error);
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
                        // this.deleteImageFromServer(this.images[index].id);

                        // 本地删除
                        this.images.splice(index, 1);
                        uni.showToast({
                            title: '删除成功',
                            icon: 'success'
                        });
                    }
                }
            });
        },

        // 从服务器删除图片（可选实现）
        deleteImageFromServer(imageId) {
            // 实现删除服务器图片的逻辑
            // this.$http({
            //   url: `/image/delete/${imageId}`,
            //   method: 'DELETE'
            // }).then(() => {
            //   uni.showToast({
            //     title: '删除成功',
            //     icon: 'success'
            //   });
            // }).catch(() => {
            //   uni.showToast({
            //     title: '删除失败',
            //     icon: 'none'
            //   });
            // });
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