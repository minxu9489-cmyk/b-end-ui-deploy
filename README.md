# 我的 · 移动端资产原型

使用 Node.js 22.12+ 和 npm，在项目根目录执行

```sh
npm install
npm run dev
npm run build
```

默认访问 http://localhost:5173/ 查看交互优化版，原稿版为 http://localhost:5173/?mode=original。真实 H5 使用 http://localhost:5173/?mode=h5 ，也可在设置中切换。部署时将 dist 内容放入静态服务器目录，使用 hash 路由。剪贴板需要 localhost 或 HTTPS。

## 修改内容

- src/model.ts 管理本地数据、路由名称、金额格式及图片路径。隐藏金额、消息已读和消息提醒使用 localStorage。
- src/assets/images 和 icons 分别存放透明 PNG 和可编辑 SVG。替换同名文件后重新构建。
- src/style.css 控制布局和主题。src/Detail.vue 里的数据只用于演示，模拟提现仅修改当前浏览器本地演示数据。
- 需要重新从 reference.png 分离素材时，安装 Python、Pillow、numpy 后运行 python extract.py。无需此步骤即可启动网站。

## 验收

开发服务器运行时，安装有 Microsoft Edge 的环境可执行 node test.mjs。脚本在独立浏览器上下文中操作页面，复制测试会写入系统剪贴板。运行 node flow.mjs 验证优化版，运行 python compare.py 输出 comparison.png，依次为原稿、实际截图和逐像素绝对差值。

baseline.png 为原稿实现，preview.png 为新版，expanded.png 为展开示例。两版首页均使用 375 × 812 视口、3 倍缩放。字体由操作系统提供，Windows 与 iOS 的中文字重、账号数字和金额逗号有差异。钱包来自扁平截图，原始透明通道无法直接恢复，边缘使用柔化蒙版。手绘 SVG、曲线及环境阴影与原稿仍有细微差别。二级页按需求补充演示内容。


## 交互演示

新版采用三位分组，金额内部以分计算。初始资产由可提现 560,000.00、待结算 200,000.00、冻结 25,677.89 组成。受理后申请占用可提现额度，查看进度会推进模拟结果，到账后扣除申请金额，退回则释放占用。记录按演示场景独立存入 localStorage。示例账号默认已实名，不采集真实身份凭据。提现表单与确认页按操作需要展示必要金额。银行、费用、时效均为虚构示例。

在 http://localhost:5173/ 后添加以下参数，每次完整刷新后生效。

| 参数 | 演示 |
| --- | --- |
| ?demo=error | 首次加载失败，可重试 |
| ?demo=partial | 可提现金额获取失败 |
| ?demo=zero | 零资产 |
| ?demo=locked | 暂无可提现金额 |
| ?demo=all | 全部可提现 |
| ?demo=timeout | 提交结果待确认，查询后受理 |
| ?demo=fail | 模拟银行通道失败 |
| ?demo=return | 受理后查询，资金退回 |

本地防重用于交互演示，未对接服务端幂等校验、身份验证或银行渠道。原稿模式只保留旧首页视觉，提现及二级页与新版共享。原稿的固定示例金额用于对比，体验资金联动请使用默认新版。
