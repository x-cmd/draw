---
name: diagram-price-attribution
title: 
cat: other
keywords: diagram-price-attribution
styles: 
---
# (diagram-price-attribution)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(13,509 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=diagram-price-attribution&d=<参数> ≈ 1500 字符量级 ✓)

## 参数:内容都在这几条路径上

- `graphic[1].style.text`
- `graphic[6].style.text`
- `graphic[8].style.text`
- `graphic[12].style.text`
- `graphic[16].style.text`
- `graphic[20].style.text`
- `graphic[24].style.text`
- `graphic[28].style.text`
- `graphic[29].style.text`
- `graphic[30].style.text`
- `graphic[31].style.text`
- `graphic[32].style.text`
- `graphic[33].style.text`
- `graphic[34].style.text`
- `graphic[35].style.text`
- `graphic[39].style.text`
- `graphic[40].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "graphic[1].style.text": "每百万付费 Token 综合均价的下降归因",
  "graphic[6].style.text": "$0.88",
  "graphic[8].style.text": "−33%",
  "graphic[12].style.text": "−28%",
  "graphic[16].style.text": "−16%",
  "graphic[20].style.text": "−3%",
  "graphic[24].style.text": "−20%",
  "graphic[28].style.text": "$0.14",
  "graphic[29].style.text": "1 月均价",
  "graphic[30].style.text": "缓存命中",
  "graphic[31].style.text": "开放权重",
  "graphic[32].style.text": "输入密集",
  "graphic[33].style.text": "新模型降价",
  "graphic[34].style.text": "其他结构项",
  "graphic[35].style.text": "11 月均价",
  "graphic[39].style.text": "−84%",
  "graphic[40].style.text": "每百万付费 Token 综合均价，2026 年 1 月初至 11 月下旬"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=diagram-price-attribution&d=<把上面那份 JSON 百分号编码>
```
