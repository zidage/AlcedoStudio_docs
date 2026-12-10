---
sidebar_position: 1
---

# AI 功能

Alcedo Studio 里的 AI 分成两类：一类是在你电脑上运行的模型，帮你选区域、降噪、找照片；另一类是外部的 AI 智能体，通过 `alcedo-cli` 操作 Alcedo Studio。

---

## 本地模型

| 功能 | 做什么 | 页面 |
| --- | --- | --- |
| AI 蒙版 | 选出主体、背景、天空、人物，或你点到、框到、画到的物体 | [节点、蒙版与 AI 蒙版](../editing/nodes-and-masks.md) |
| AI 降噪 | 为 Bayer RAW 一步完成降噪和去马赛克 | [RAW 解码与 AI 降噪](../editing/raw-and-geometry.md) |
| 自然语言搜索 | 用一句话描述画面来找照片 | [搜索](./search.md) |
| AI 标签 | 为照片生成内容标签，用于筛选 | [AI 标签](./label-generation.md) |

这些模型都在本机运行，照片不会上传到任何地方。模型需要先在 `设置 > AI 模型` 下载，见 [AI 模型](./model-management.md)。Linux 版暂时没有这些功能。

---

## 智能体与 alcedo-cli

`alcedo-cli` 让脚本或 AI 智能体做到界面上能做的事：打开项目、导入、评星、读写任何调整、渲染预览、导出。智能体既可以在没有窗口的后台会话里批量处理，也可以接管你正在用的窗口；接管期间你的编辑控件被锁定，但仍能平移、缩放和看示波器，点 **停止智能体** 按钮立刻收回控制权。

配合 [alcedo-skills](https://github.com/zidage/alcedo-skills) 里的 `alcedo` 技能，智能体可以“渲染预览、看画面、调参数”循环着修图。详见 [alcedo-cli](../automation/cli.md)。

0.3.5 移除了“高级内容分析”（调用云端大模型分析照片）。已有的分析结果仍保存在项目里。如果你曾为它保存过 API 密钥，请到 `设置 > 已保存的 AI 密钥` 删除。
