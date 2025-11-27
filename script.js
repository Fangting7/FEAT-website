// 预加载（可留可删）
document.querySelectorAll(".galleryBtn").forEach(btn => {
  const src = btn.dataset.img;
  if (src) { const im = new Image(); im.src = src; }
});

document.querySelectorAll(".galleryBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    const group = btn.dataset.group;   // demand / routing / charging
    const target = btn.dataset.img;    // 图像文件
    const captionText = btn.dataset.caption || ""; // 图注（可选）

    const container = document.getElementById(`view-${group}`);
    const img = container.querySelector("img");
    const captionEl = document.getElementById(`caption-${group}`);

    const visible = !container.classList.contains("hidden");
    const isSame = img.getAttribute("src") === target;

    // 如果已显示同一张 -> 隐藏
    if (visible && isSame) {
      container.classList.add("hidden");
      img.setAttribute("src", "");
      if (captionEl) captionEl.textContent = "";
      document
        .querySelectorAll(`.galleryBtn[data-group="${group}"]`)
        .forEach(b => b.classList.remove("active"));
      return;
    }

    // 切换到新图片并显示
    img.setAttribute("src", target);
    container.classList.remove("hidden");
    if (captionEl) captionEl.textContent = captionText;

    // 高亮当前按钮
    document
      .querySelectorAll(`.galleryBtn[data-group="${group}"]`)
      .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

