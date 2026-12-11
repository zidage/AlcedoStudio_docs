---
sidebar_position: 1
---

# AI 功能

## 1 范围

本页说明 Alcedo Studio 中的 AI 功能及各功能的说明页面，适用于 Alcedo Studio 0.3.8。

## 2 概述

### 2.1 功能分类

Alcedo Studio 中的 AI 功能分为两类：

- 本机运行的模型，用于选择区域、降噪和查找照片；
- 外部的 AI 智能体，通过 `alcedo-cli` 操作 Alcedo Studio。

AI 智能体是在 Alcedo Studio 之外运行的 AI 程序，通过 `alcedo-cli` 发出命令。术语的定义见 [术语](../glossary.md)。

### 2.2 本地模型

本地模型提供的功能见表 1。

**表 1　本地模型提供的功能**

| 功能 | 说明 | 页面 |
| --- | --- | --- |
| AI 蒙版 | 选出主体、背景、天空、人物，或点击、框选、涂抹经过的物体 | [节点、蒙版与 AI 蒙版](../editing/nodes-and-masks.md) |
| AI 降噪 | 为 Bayer RAW 一次完成降噪和去马赛克 | [RAW 解码、AI 降噪与几何](../editing/raw-and-geometry.md) |
| 自然语言搜索 | 用一句画面描述查找照片 | [搜索](./search.md) |
| AI 标签 | 为照片生成内容标签，用于筛选 | [AI 标签](./label-generation.md) |

这些模型在本机运行，照片不上传。模型不随安装包附带。

0.3.8 的 Linux 版不提供这些功能。

### 2.3 智能体与 alcedo-cli

`alcedo-cli` 使脚本或 AI 智能体能执行界面上的操作：打开项目、导入、评星、读写任意调整、渲染预览和导出。

智能体有两种工作方式：

- 在没有窗口的后台会话中批量处理；
- 接管正在使用的窗口。

接管期间，编辑控件被锁定。平移、缩放和查看示波器仍可用。

配合 [alcedo-skills](https://github.com/zidage/alcedo-skills) 中的 `alcedo` 技能，智能体按“渲染预览、查看画面、调整参数”的循环修图。详见 [alcedo-cli](../automation/cli.md)。

### 2.4 高级内容分析

0.3.5 移除了“高级内容分析”（调用云端大模型分析照片）。已有的分析结果仍保存在项目中。

## 3 前提条件

使用本地模型的功能前，应在 **设置 > AI 模型** 下载对应的模型，见 [AI 模型](./model-management.md)。

## 4 操作

### 4.1 收回智能体的控制权

智能体接管窗口后需要收回控制权时，按下列步骤操作。

1. 点击 **停止智能体**。

结果：控制权立即回到用户，编辑控件解除锁定。

### 4.2 删除已保存的 AI 密钥

曾为“高级内容分析”保存过 API 密钥时，宜按下列步骤删除该密钥。

1. 打开 **设置 > 已保存的 AI 密钥**。
2. 删除已保存的 API 密钥。

结果：API 密钥从本机删除。

参见：[AI 模型](./model-management.md)、[AI 标签](./label-generation.md)、[搜索](./search.md)、[alcedo-cli](../automation/cli.md)。
