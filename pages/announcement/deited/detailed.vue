<template>
  <view class="container-page">
    <scroll-view class="container" scroll-y="true">
      <view class="title">{{ detail.noticeTitle }}</view>
      <view class="date">{{ formatDate(detail.createTime) }}</view>

      <!-- 富文本解析结果 -->
      <rich-text :nodes="nodes" class="rich" />
    </scroll-view>
  </view>
</template>

<script>
import cellGroup from "../../../uni_modules/uview-plus/libs/config/props/cellGroup";
export default {
  name: "AnnouncementDetail",
  data() {
    return {
      detail: {},
      nodes: [],
    };
  },
  onLoad({ id }) {
    // 页面加载后把 html 转成 rich-text nodes
    this.getAnnounById(id);
  },
  methods: {
    parseHtmlToNodes(html) {
      if (!html) return [];
      const nodes = [];
      // 把 <p> 标签内容提取出来，按顺序处理 <img> 与文字
      const paragraphRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
      let match;
      while ((match = paragraphRegex.exec(html)) !== null) {
        const inner = match[1] || "";
        const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/gi;
        let imgMatch;
        let lastIndex = 0;
        while ((imgMatch = imgRegex.exec(inner)) !== null) {
          const imgSrc = imgMatch[1];
          const idx = imgMatch.index;
          const textBefore = inner
            .substring(lastIndex, idx)
            .replace(/<[^>]+>/g, "")
            .trim();
          if (textBefore) nodes.push({ type: "text", text: textBefore });
          nodes.push({
            name: "img",
            attrs: {
              src: imgSrc,
              style:
                "width:100%;height:200rpx;object-fit:cover;border-radius:20rpx;",
            },
          });
          lastIndex = idx + imgMatch[0].length;
        }
        // 剩余文字
        const tailText = inner
          .substring(lastIndex)
          .replace(/<[^>]+>/g, "")
          .trim();
        if (tailText) nodes.push({ type: "text", text: tailText });
      }
      if (nodes.length === 0) {
        // 先处理 img
        const imgAllRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/gi;
        let last = 0;
        let m;
        while ((m = imgAllRegex.exec(html)) !== null) {
          const src = m[1];
          const idx = m.index;
          const txt = html
            .substring(last, idx)
            .replace(/<[^>]+>/g, "")
            .trim();
          if (txt) nodes.push({ type: "text", text: txt });
          nodes.push({
            name: "img",
            attrs: {
              src,
              style:
                "width:100%;height:200rpx;object-fit:cover;border-radius:20rpx;",
            },
          });
          last = idx + m[0].length;
        }
        const tail = html
          .substring(last)
          .replace(/<[^>]+>/g, "")
          .trim();
        if (tail) nodes.push({ type: "text", text: tail });
      }
      return nodes;
    },
    formatDate(ts) {
      if (!ts) return "";
      const d = new Date(ts);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      return `${y}-${m}-${day} ${hh}:${mm}`;
    },
    // 获取公告列表
    getAnnounById(id) {
      this.$http({
        url: `/index/notice/${id}`,
        methods: "GET",
      }).then((data) => {
        this.detail = data;
        this.nodes = this.parseHtmlToNodes(this.detail.noticeContent || "");
      });
    },
  },
};
</script>

<style scoped>
.container-page {
  background: #fff;
  min-height: 100vh;
  padding: 30rpx;
}

.container {
  /* padding: 30rpx; */
}

.title {
  font-size: 36rpx;
  font-weight: 700;
  color: #222;
  margin-bottom: 10rpx;
}

.date {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 20rpx;
}

/* rich-text 默认内容样式微调 */
.rich {
  font-size: 28rpx;
  color: #666;
  line-height: 44rpx;
}

.rich img {
  display: block;
  margin: 18rpx 0;
  border-radius: 10rpx;
  width: 691rpx;
  height: 200rpx;
  border-radius: 20rpx;
}
</style>