---
name: scatter-compression
title: Compression: speed vs ratio
cat: relation
keywords: 压缩, 速度, 比率, compression, benchmark
styles: 
---
# Compression: speed vs ratio(scatter-compression)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(3,595 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=<参数> ≈ 1600 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `xAxis.name`
- `yAxis.name`
- `series[0].type`
- `series[0].data[0].name`
- `series[0].data[0].value`
- `series[0].data[1].name`
- `series[0].data[1].value`
- `series[0].data[2].name`
- `series[0].data[2].value`
- `series[0].data[3].name`
- `series[0].data[3].value`
- `series[0].data[4].name`
- `series[0].data[4].value`
- `series[0].data[5].name`
- `series[0].data[5].value`
- `series[0].data[6].name`
- `series[0].data[6].value`
- `series[0].data[7].name`
- `series[0].data[7].value`
- `series[0].data[8].name`
- `series[0].data[8].value`
- `series[0].data[9].name`
- `series[0].data[9].value`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "Compression: speed vs ratio",
  "title.subtext": "Silesia · i7-9700K · lzbench · bubble size = decompression speed",
  "xAxis.name": "Compression speed MB/s (faster →)",
  "yAxis.name": "Ratio (smaller output ↑)",
  "series[0].type": "scatter",
  "series[0].data[0].name": "zstd -1",
  "series[0].data[0].value": [
    510,
    2.896
  ],
  "series[0].data[1].name": "zstd --fast=1",
  "series[0].data[1].value": [
    545,
    2.439
  ],
  "series[0].data[2].name": "zstd --fast=4",
  "series[0].data[2].value": [
    665,
    2.146
  ],
  "series[0].data[3].name": "brotli -1",
  "series[0].data[3].value": [
    290,
    2.883
  ],
  "series[0].data[4].name": "zlib -1",
  "series[0].data[4].value": [
    105,
    2.743
  ],
  "series[0].data[5].name": "lz4",
  "series[0].data[5].value": [
    675,
    2.101
  ],
  "series[0].data[6].name": "lzo1x",
  "series[0].data[6].value": [
    650,
    2.106
  ],
  "series[0].data[7].name": "snappy",
  "series[0].data[7].value": [
    520,
    2.089
  ],
  "series[0].data[8].name": "quicklz",
  "series[0].data[8].value": [
    520,
    2.238
  ],
  "series[0].data[9].name": "lzf",
  "series[0].data[9].value": [
    410,
    2.077
  ]
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=<把上面那份 JSON 百分号编码>
```
