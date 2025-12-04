<!-- pages/login/privacyPolicy.vue -->
<template>
    <view class="container">
        <!-- 全局loading组件 -->
        <loading :show="loading" text="加载中..."></loading>

        <!-- 页面标题 -->
        <view class="header">
            <text class="title">{{ pageTitle }}</text>
        </view>

        <!-- 内容区域 -->
        <view class="content">
            {{ richTextContent }}
            <!-- type为1时渲染富文本内容 -->
            <view v-if="contentType == '1'" class="rich-content">
                <rich-text :nodes="richTextContent"></rich-text>
            </view>

            <!-- type为2时直接预览文件 -->
            <view v-else-if="contentType == '2'" class="file-preview">
                <text class="preview-tip">正在加载文件预览...</text>
            </view>

            <!-- 空状态 -->
            <view v-else class="empty-content">
                <text>暂无内容</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            loading: true,
            pageTitle: '',
            contentType: '', // '1'表示富文本，'2'表示文件
            richTextContent: '',
            fileUrl: '',
            fileName: ''
        }
    },

    onLoad() {
        this.fetchPrivacyPolicyData();
    },

    methods: {
        // 获取隐私政策数据
        fetchPrivacyPolicyData() {
            console.log('Fetching Privacy Policy Data...');
            try {
                let params = {
                    pageNum: 1,
                    pageSize: 10
                }
                this.loading = true;
                this.$http({
                    url: '/login/privacy?pageNum=' + params.pageNum + '&pageSize=' + params.pageSize,
                    method: 'GET'
                }).then((res) => {
                    // 查找type为1且code为2的数据
                    const policyData = res.records.find(item => item.type === 1 && item.code === '2') ||
                    res.records.find(item => item.code == '2');
                    if (policyData) {
                        console.log('policyData.type:', policyData.type);
                        this.pageTitle = policyData.title;

                        if (policyData.type == '1') {
                            // 处理富文本内容
                            this.contentType = '1';
                            this.richTextContent = this.formatRichText(policyData.content);
                        } else if (policyData.type == '2') {
                            // 处理文件内容 - 直接预览
                            this.contentType = '2';
                            this.fileUrl = policyData.filePath;
                            this.fileName = this.getFileNameFromUrl(policyData.filePath);
                            // 直接预览文件
                            this.previewFile();
                        }
                    } else {
                        console.warn('未找到符合条件的数据');
                    }
                });
             } catch (error) {
                console.error('获取数据失败:', error);
                uni.showToast({
                    title: '加载失败',
                    icon: 'none'
                });
            } finally {
                this.loading = false;
            }
        },

        // 格式化富文本内容，处理图片大小
        formatRichText(content) {
            if (!content) return '';

            // 处理图片标签，添加样式限制图片最大宽度
            return content.replace(/<img([^>]*?)>/g, (match, imgAttrs) => {
                // 如果已有style属性，添加max-width样式
                if (imgAttrs.includes('style=')) {
                    return `<img${imgAttrs.replace(/style="(.*?)"/, 'style="$1; max-width: 100%; height: auto;"')}>`;
                } else {
                    // 如果没有style属性，添加style
                    return `<img${imgAttrs} style="max-width: 100%; height: auto;">`;
                }
            });
        },

        // 从URL中提取文件名
        getFileNameFromUrl(url) {
            if (!url) return '未知文件';
            const fileName = url.split('/').pop();
            return decodeURIComponent(fileName);
        },

        // 预览文件
        previewFile() {
            if (!this.fileUrl) {
                uni.showToast({
                    title: '文件地址无效',
                    icon: 'none'
                });
                return;
            }

            // 使用uni.downloadFile下载文件后再预览
            uni.showLoading({
                title: '文件加载中...'
            });

            uni.downloadFile({
                url: this.fileUrl,
                success: (downloadRes) => {
                    if (downloadRes.statusCode === 200) {
                        // 预览文件
                        uni.openDocument({
                            filePath: downloadRes.tempFilePath,
                            success: () => {
                                console.log('文件预览成功');
                            },
                            fail: (previewErr) => {
                                console.error('文件预览失败:', previewErr);
                                uni.showToast({
                                    title: '文件预览失败',
                                    icon: 'none'
                                });
                            }
                        });
                    } else {
                        uni.showToast({
                            title: '文件下载失败',
                            icon: 'none'
                        });
                    }
                },
                fail: (downloadErr) => {
                    console.error('文件下载失败:', downloadErr);
                    uni.showToast({
                        title: '文件下载失败',
                        icon: 'none'
                    });
                },
                complete: () => {
                    uni.hideLoading();
                }
            });
        }
    }
}
</script>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #f5f5f5;
}

.header {
    padding: 30rpx;
    background-color: #fff;
    border-bottom: 1rpx solid #eee;
}

.title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.content {
    flex: 1;
    padding: 30rpx;
    background-color: #fff;
    margin: 20rpx;
    border-radius: 10rpx;
}

.rich-content {
    line-height: 1.6;
}

.rich-content>>>img {
    max-width: 100%;
    height: auto;
    display: block;
    margin: 10rpx 0;
}

.file-preview {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 50rpx 0;
}

.preview-tip {
    font-size: 28rpx;
    color: #999;
}

.empty-content {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 300rpx;
    color: #999;
}
</style>