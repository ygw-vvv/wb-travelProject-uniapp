<!-- pages/mine/userprivacy.vue -->
<template>
    <view class="container">
        <!-- 全局loading组件 -->
        <loading :show="loading" text="加载中..."></loading>

        <!-- 页面标题 -->
        <view class="header">
            <text class="title">{{ pageTitle }}</text>
        </view>

        <!-- Tab切换 -->
        <view class="tab-container">
            <view class="tab-item" :class="{ active: activeTab == '1' }" @click="switchTab('1')">
                隐私政策
            </view>
            <view class="tab-item" :class="{ active: activeTab == '2' }" @click="switchTab('2')">
                用户协议
            </view>
        </view>

        <!-- 内容区域 -->
        <view class="content">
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
            fileName: '',
            activeTab: '1', // 默认显示隐私政策
            privacyData: null, // 隐私政策数据
            agreementData: null // 用户协议数据
        }
    },

    onLoad() {
        this.fetchAllData();
    },

    methods: {
        // 获取所有数据
        async fetchAllData() {
            try {
                let params = {
                    pageNum: 1,
                    pageSize: 10
                }
                this.loading = true;
                const res = await this.$http({
                    url: '/login/privacy?pageNum=' + params.pageNum + '&pageSize=' + params.pageSize,
                    method: 'GET'
                });

                // 分别查找隐私政策和用户协议数据
                this.privacyData = res.records.find(item => item.code  == '1');
                this.agreementData = res.records.find(item => item.code  == '2');

                // 默认加载隐私政策
                this.loadDataByTab(this.activeTab);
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

        // 切换tab
        switchTab(tab) {
            this.activeTab = tab;
            this.loadDataByTab(tab);
        },

        // 根据tab加载对应数据
        loadDataByTab(tab) {
            let targetData = null;

            if (tab == '1') {
                targetData = this.privacyData;
            } else if (tab == '2') {
                targetData = this.agreementData;
            }

            if (targetData) {
                this.pageTitle = targetData.title;

                if (targetData.type == '1') {
                    // 处理富文本内容
                    this.contentType = '1';
                    this.richTextContent = this.formatRichText(targetData.content);
                } else if (targetData.type == '2') {
                    // 处理文件内容 - 直接预览
                    this.contentType = '2';
                    this.fileUrl = targetData.filePath;
                    this.fileName = this.getFileNameFromUrl(targetData.filePath);
                    // 直接预览文件
                    this.previewFile();
                }
            } else {
                console.warn(`未找到code为${tab}的数据`);
                this.contentType = '';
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
    text-align: center;
}

.tab-container {
    display: flex;
    background-color: #fff;
    border-bottom: 1rpx solid #eee;
}

.tab-item {
    flex: 1;
    text-align: center;
    padding: 30rpx 0;
    font-size: 32rpx;
    color: #666;
    position: relative;
}

.tab-item.active {
    color: #007AFF;
    font-weight: bold;
}

.tab-item.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 20%;
    width: 60%;
    height: 6rpx;
    background-color: #007AFF;
    border-radius: 3rpx;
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