"use strict";

let textbookDocument;
let stopBookPages = () => {};

async function loadTextbook() {
  const assetRoot = new URL("./assets/pdfium/", document.baseURI);
  const file = fetch(upperChinesePdf).then(async (response) => {
    if (!response.ok) throw new Error("Could not load the textbook.");
    return new Uint8Array(await response.arrayBuffer());
  });
  const renderer = import("./assets/pdfium/index.esm.worker.js");
  const [bytes, { PDFiumWorkerClient }] = await Promise.all([file, renderer]);
  const client = await PDFiumWorkerClient.spawn({ wasmUrl: new URL("pdfium.wasm", assetRoot).href });
  try {
    return await client.loadDocument(bytes);
  } catch (error) {
    await client.destroy();
    throw error;
  }
}

function getTextbook() {
  textbookDocument ??= loadTextbook().catch((error) => {
    textbookDocument = undefined;
    throw error;
  });
  return textbookDocument;
}

function mountBookPages(container) {
  const pages = [...container.querySelectorAll("[data-textbook-page]")];
  let active = true;

  async function draw(page) {
    const canvas = page.querySelector("canvas");
    const status = page.querySelector("[role='status']");
    const retry = page.querySelector("button");
    const number = Number(page.dataset.textbookPage);
    if (window.location.protocol === "file:") {
      status.innerHTML = `直接双击打开本地文件（<code>file://</code>）时浏览器会拦截内嵌 PDF，请通过 GitHub Pages 或本地服务（<code>http://127.0.0.1:8765/</code>）访问；也可点下方按钮查看第 ${number} 页。`;
      const link = document.createElement("a");
      link.className = "button secondary";
      link.href = `${upperChinesePdf}#page=${number + upperChinesePdfOffset}`;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = `查看课本第 ${number} 页`;
      retry.replaceWith(link);
      return;
    }
    retry.hidden = true;
    status.textContent = `正在加载课本第 ${number} 页…`;
    let pdfPage;
    try {
      const book = await getTextbook();
      if (!active) return;
      pdfPage = await book.getPage(number + upperChinesePdfOffset - 1);
      if (!active) return;
      const width = Math.round(Math.min(1500, Math.max(1000, page.clientWidth * window.devicePixelRatio)));
      const image = await pdfPage.render({ width });
      if (!active) return;
      canvas.width = image.width;
      canvas.height = image.height;
      const pixels = new Uint8ClampedArray(image.data.buffer, image.data.byteOffset, image.data.byteLength);
      canvas.getContext("2d").putImageData(new ImageData(pixels, image.width, image.height), 0, 0);
      canvas.hidden = false;
      status.remove();
      retry.remove();
    } catch {
      if (!active) return;
      status.textContent = `课本第 ${number} 页暂时加载失败。`;
      retry.hidden = false;
    } finally {
      await pdfPage?.close().catch(() => {});
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      draw(entry.target);
    }
  }, { rootMargin: "500px 0px" });

  for (const page of pages) {
    page.querySelector("button").addEventListener("click", () => draw(page));
    observer.observe(page);
  }

  stopBookPages = () => {
    active = false;
    observer.disconnect();
    stopBookPages = () => {};
  };
}
