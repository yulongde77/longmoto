# 产品实拍图放这里

## 怎么用

1. 把图片放进这个文件夹，命名用产品 id：
   ```
   assets/img/products/handlebar-mount.jpg
   assets/img/products/seat-cover.jpg
   assets/img/products/cargo-hook.jpg
   assets/img/products/helmet-lock.jpg
   assets/img/products/mirror-pair.jpg
   assets/img/products/usb-charger.jpg
   assets/img/products/rain-cover.jpg
   assets/img/products/brake-lever.jpg
   assets/img/products/floor-mat.jpg
   ```

2. 打开 `assets/js/data.js`，找到对应产品，把 `photo: ""` 改成：
   ```js
   photo: "assets/img/products/handlebar-mount.jpg",
   ```

3. 保存 → 刷新页面，卡片和产品详情页会自动换成实图。
   没填 `photo` 的产品继续显示线条图标，不会报错。

## 图片要求

| 项目 | 建议 |
|---|---|
| 尺寸 | 方图最好，**1000×1000** 或 1200×1200 |
| 格式 | JPG（照片）/ PNG（带透明背景的白底图） |
| 体积 | 单张 ≤ 300 KB（用 squoosh.app 压） |
| 背景 | **纯白或浅灰**，不要花背景 |
| 内容 | 产品占画面 70% 以上，正面或 45° |

## 重要：图必须是真货

**不能用 AI 生成的产品图。**

客户收到货必须和图片一致。AI 生成的图，夹口厚度、孔位、螺纹材质都会偏 —— 收货就是「与描述不符」，退款、差评、纠纷。

正确的图源，按优先级：

1. **供应商白底图**（要授权）—— 今天就能拿到，0 成本
2. **买样品自己拍** —— ¥50–80/件，手机 + 白纸 + 窗边自然光即可
3. **暂时留线条图标** —— 诚实、有设计感，比假图安全

> 线条图标不是「临时凑数」，在拿到真图之前它是**正确选择**。
> 关键是别为了让页面好看而放假产品图。
