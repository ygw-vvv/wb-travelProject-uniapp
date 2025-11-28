<template>
    <view class="album-page">
        <!-- 图片网格 -->
        <view class="image-grid">
            <!-- 上传按钮 -->
            <view class="image-item upload-item">
                <image-upload :maxCount="9" :onSuccess="handleUploadSuccess" :onError="handleUploadError"
                    :onStart="handleUploadStart" :hideLoading="false">
                    <view class="upload-button">
                        <text class="add-text">+</text>
                        <text class="upload-text">上传照片</text>
                    </view>
                </image-upload>
            </view>

            <!-- 已上传的图片 -->
            <view class="image-item" v-for="(image, index) in images" :key="index" @click="handleImageClick(index)"
                @longpress="handleImageLongPress(index)">
                <!-- 选择模式下的勾选框 -->
                <view v-if="isSelectMode" class="select-overlay"
                    :class="{ selected: selectedImages.includes(images[index].id) }">
                    <view class="checkmark" v-if="selectedImages.includes(images[index].id)">✓</view>
                </view>

                <image :src="image.url" class="album-image" mode="aspectFill"></image>

                <!-- 删除按钮（非选择模式下显示） -->
                <view class="delete-mask" @click.stop="deleteImage(index)" v-if="!isSelectMode">
                    <image src="/individual/static/icon/close.png" class="delete-icon" mode="aspectFit"></image>
                </view>
            </view>
        </view>

        <!-- 底部固定操作栏 -->
        <view class="bottom-action-bar" v-if="isSelectMode">
            <view class="action-item" @click="toggleSelectAll">
                <image class="action-icon"
                    :src="isAllSelected ? '/individual/static/icon/selected_active.png' : '/individual/static/icon/selected.png'"
                    mode="aspectFit">
                </image>
                <text class="action-text">{{ isAllSelected ? '取消全选' : '全选' }}</text>
            </view>

            <view class="action-item" @click="batchDelete" :class="{ disabled: selectedImages.length === 0 }">
                <image class="action-icon" src="/individual/static/icon/del.png" mode="aspectFit"></image>
                <text class="action-text">删除({{ selectedImages.length }})</text>
            </view>

            <view class="action-item" @click="exitSelectMode">
                <image class="action-icon" src="/individual/static/icon/cancel.png" mode="aspectFit"></image>
                <text class="action-text">取消</text>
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
            isSelectMode: false,
            selectedImages: [],
            longPressTimer: null,
            // 提交给后端的数据
            deleteDataImg: [],
            // 上传状态跟踪
            totalUploads: 0,        // 总共需要上传的图片数量
            completedUploads: 0,    // 已完成上传的图片数量
            uploadedBatch: [],      // 当前批次上传的图片
            isUploading: false      // 是否正在上传
        }
    },

    onLoad() {
        this.getCurrentAlbum();
    },

    computed: {
        // 获取向导个人信息
        userInfo() {
            return this.userStore.userInfo;
        },

        // 是否全选
        isAllSelected() {
            return this.selectedImages.length === this.images.length && this.images.length > 0;
        }
    },

    methods: {
        // 获取当前向导的相册
        getCurrentAlbum() {
            this.$http({
                url: '/user/image/list',
                method: 'GET',
            }).then(res => {
                console.log(res, 'res');
                if (res) {
                    this.images = res.rows.map(item => ({
                        url: item.albumUrl,
                        id: item.id
                    }));
                }

                console.log("相册照片列表:", this.images);
            }).catch(e => {
                console.log("获取向导详情失败：", e);
            })
        },

        // 处理上传开始的回调
        handleUploadStart(files) {
            console.log('开始上传', files.length, '个文件');
            this.totalUploads = files.length;
            this.completedUploads = 0;
            this.uploadedBatch = [];
            this.isUploading = true;

            // 显示加载提示
            uni.showLoading({
                title: `上传中...(${this.completedUploads}/${this.totalUploads})`
            });
        },

        // 处理上传成功的回调
        handleUploadSuccess(file, res) {
            this.completedUploads++;

            if (res.code === 200) {
                let uploadedImages = [];

                if (Array.isArray(res.data)) {
                    // 多张图片上传完成
                    uploadedImages = res.data.map(item => ({
                        url: item.originUrl
                    }));
                } else if (res.data && res.data.originUrl) {
                    // 单张图片上传完成
                    uploadedImages = [{
                        url: res.data.originUrl
                    }];
                }

                // 累积本次上传的所有图片
                this.uploadedBatch.push(...uploadedImages);

                // 立即渲染已上传的图片（关键修改点）
                this.images.push(...uploadedImages);
                this.deleteDataImg.push(...uploadedImages);

                // 更新loading提示
                uni.showLoading({
                    title: `上传中... (${this.completedUploads}/${this.totalUploads})`
                });

                // 只有当所有图片都上传完成后再同步到服务器
                if (this.completedUploads >= this.totalUploads && this.isUploading) {
                    // 同步到服务器
                    const imageUrls = this.deleteDataImg.map(img => img.url);
                    this.uploadImagesToServer(imageUrls).then(() => {
                        uni.showToast({
                            title: '上传成功',
                            icon: 'success'
                        });
                    }).catch(() => {
                        uni.showToast({
                            title: '同步失败',
                            icon: 'none'
                        });
                    }).finally(() => {
                        // 隐藏loading
                        uni.hideLoading();
                        this.isUploading = false;
                        // 重置批次数据
                        this.uploadedBatch = [];
                        this.totalUploads = 0;
                        this.completedUploads = 0;
                    });
                }
            } else {
                if (this.completedUploads >= this.totalUploads && this.isUploading) {
                    uni.hideLoading();
                    this.isUploading = false;
                    this.uploadedBatch = [];
                    this.totalUploads = 0;
                    this.completedUploads = 0;
                }
                uni.showToast({
                    title: res.message || '上传失败',
                    icon: 'none'
                });
            }
        },

        // 处理上传失败的回调
        handleUploadError(file, error) {
            this.completedUploads++;

            if (this.completedUploads >= this.totalUploads && this.isUploading) {
                uni.hideLoading();
                this.isUploading = false;
                this.uploadedBatch = [];
                this.totalUploads = 0;
                this.completedUploads = 0;
            }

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

        // 进入选择模式
        enterSelectMode() {
            this.isSelectMode = true;
            this.selectedImages = [];
        },

        // 退出选择模式
        exitSelectMode() {
            this.isSelectMode = false;
            this.selectedImages = [];
        },

        // 处理图片点击事件
        handleImageClick(index) {
            if (this.isSelectMode) {
                // 选择模式下，切换图片选中状态
                const imageId = this.images[index].id;
                const selectedIndex = this.selectedImages.indexOf(imageId);
                if (selectedIndex > -1) {
                    // 已选中，取消选中
                    this.selectedImages.splice(selectedIndex, 1);
                } else {
                    // 未选中，添加到选中列表
                    this.selectedImages.push(imageId);
                }
            } else {
                // 非选择模式下，预览图片
                this.previewImage(index);
            }
        },

        // 处理图片长按事件
        handleImageLongPress(index) {
            if (!this.isSelectMode) {
                this.enterSelectMode();
                // 直接选中当前图片的ID
                const imageId = this.images[index].id;
                this.selectedImages.push(imageId);
            }
        },

        // 切换全选状态
        toggleSelectAll() {
            if (this.isAllSelected) {
                // 取消全选
                this.selectedImages = [];
            } else {
                // 全选，存储所有图片的ID
                this.selectedImages = this.images.map(image => image.id);
            }
        },

        // 批量删除
        batchDelete() {
            if (this.selectedImages.length === 0) {
                uni.showToast({
                    title: '请选择要删除的图片',
                    icon: 'none'
                });
                return;
            }

            uni.showModal({
                title: '提示',
                content: `确定要删除这 ${this.selectedImages.length} 张照片吗？`,
                success: (res) => {
                    if (res.confirm) {
                        // 直接使用已选中的图片ID
                        const imageIds = this.selectedImages;

                        // 调用新的批量删除接口
                        this.$http({
                            url: `/user/image/delete`,
                            method: 'DELETE',
                            data: imageIds
                        }).then(() => {
                            // 从本地列表中移除
                            // 需要找到对应的索引并删除
                            const indicesToDelete = [];
                            this.images.forEach((image, index) => {
                                if (this.selectedImages.includes(image.id)) {
                                    indicesToDelete.push(index);
                                }
                            });

                            indicesToDelete.sort((a, b) => b - a);
                            indicesToDelete.forEach(index => {
                                this.images.splice(index, 1);
                            });

                            uni.showToast({
                                title: '删除成功',
                                icon: 'success'
                            });

                            this.exitSelectMode();
                        }).catch(() => {
                            uni.showToast({
                                title: '删除失败',
                                icon: 'none'
                            });
                        });
                    }
                }
            });
        },

        // 单张图片删除（保留原有功能）
        deleteImage(index) {
            uni.showModal({
                title: '提示',
                content: '确定要删除这张照片吗？',
                success: (res) => {
                    if (res.confirm) {
                        // 直接使用图片ID
                        const imageId = this.images[index].id;

                        if (!imageId) {
                            uni.showToast({
                                title: '无法获取图片ID',
                                icon: 'none'
                            });
                            return;
                        }

                        // 调用删除接口
                        this.$http({
                            url: `/user/image/delete`,
                            method: 'DELETE',
                            data: [imageId]  // 保持数组格式以匹配批量删除接口
                        }).then(() => {
                            // 从本地列表中移除
                            this.images.splice(index, 1);

                            uni.showToast({
                                title: '删除成功',
                                icon: 'success'
                            });
                        }).catch(() => {
                            uni.showToast({
                                title: '删除失败',
                                icon: 'none'
                            });
                        });
                    }
                }
            });
        },

        // 上传图片到服务器
        uploadImagesToServer(imageUrls) {
            console.log('上传图片到服务器:', imageUrls);
            return this.$http({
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
                throw new Error('上传失败');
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
    padding-bottom: 120rpx;
    /* 为底部操作栏留出空间 */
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

/* 选择模式样式 */
.select-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 10rpx;
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    z-index: 10;
}

.checkmark {
    width: 40rpx;
    height: 40rpx;
    background-color: #007aff;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    font-weight: bold;
    margin: 10rpx;
}

/* 底部固定操作栏 */
.bottom-action-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 120rpx;
    background-color: white;
    display: flex;
    justify-content: space-around;
    align-items: center;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
    z-index: 999;
}

.action-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100rpx;
    /* 固定宽度 */
}

.action-icon {
    width: 50rpx;
    height: 50rpx;
    margin-bottom: 10rpx;
    text-align: center;
}

.action-text {
    font-size: 24rpx;
    color: #333;
    width: 100rpx;
    /* 固定宽度 */
    text-align: center;
    /* 文字居中 */
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.action-item.disabled {
    opacity: 0.5;
}

.action-item.disabled .action-text {
    color: #999;
}
</style>