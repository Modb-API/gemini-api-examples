# Gemini 多模态示例 · Gemini multimodal examples

在本地组合文字与图片，生成 generateContent 请求并查看响应文本路径。

[打开工具](https://modb-api.github.io/gemini-api-examples/) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=gemini-api-examples&utm_content=readme)

## 示例

自带样本只用于检查图片编码结构。选择「本地图片」后加载自己的文件，检查 mime_type 和 data，再核对模型返回的文字。

## 使用方法

图片数据只在当前页转换。复制的 JSON 包含整张图片的 Base64。响应中的多个 parts 可能分别包含文字或其他媒体，请逐个判断。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。仅生成示例，外部执行 API 请求可能计费。

## 配套资源

[模型指南](https://modb-api.github.io/ai-model-guide/) · [DeepSeek OCR 和视觉问答：表格抽取怎么验收？](https://modb-api.github.io/ai-model-guide/guide-ocr-table.html) · [deepseek-ocr](https://modb-api.github.io/ai-model-guide/deepseek-ocr.html) · [gemini-3.5-flash](https://modb-api.github.io/ai-model-guide/gemini-3.5-flash.html) · [图片尺寸与比例计算器](https://modb-api.github.io/ai-image-size-calculator/) · [API 请求组装台](https://modb-api.github.io/ai-api-playground/)
