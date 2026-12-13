"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
const json = (obj) => JSON.stringify(obj, null, 2);
function validModel(model) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,149}$/.test(model))
    throw Error("请核对模型 ID。");
}
let sequence = 0;

async function compute([a, b, c, d, e, f, g, h, i]) {
  const parts = [{ text: a }];
  if (b !== "仅文字") {
    let mime_type = "image/png",
      data =
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
    if (b === "本地图片") {
      const f = inputs[2].files[0];
      if (
        !f ||
        !["image/png", "image/jpeg", "image/webp"].includes(f.type) ||
        !f.size ||
        f.size > 2097152
      )
        throw Error("请选择 2 MiB 以内的 PNG、JPEG 或 WebP。");
      mime_type = f.type;
      data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(Error("读取失败"));
        reader.onload = () => resolve(reader.result.split(",")[1]);
        reader.readAsDataURL(f);
      });
    }
    parts.push({ inline_data: { mime_type, data } });
  }
  return [
    "generateContent",
    json({ contents: [{ role: "user", parts }] }),
    "POST /v1beta/models/gemini-3.5-flash:generateContent\n读取 candidates[0].content.parts，合并其中有 text 的项。",
  ];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () => queueMicrotask(render));
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
