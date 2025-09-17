if (window["pdfjsLib"]) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
}

const fileInput = document.getElementById("fileInput");
const dropzone = document.getElementById("dropzone");
const dzText = document.getElementById("dzText");
const compressBtn = document.getElementById("compressBtn");
const downloadLink = document.getElementById("downloadLink");
const status = document.getElementById("status");
const progressWrapper = document.getElementById("progressWrapper");
const progressBar = document.getElementById("progress");
const progressText = document.getElementById("progressText");
const resetBtn = document.getElementById("resetBtn");

let currentFile = null;

// Drag & drop area
dropzone.addEventListener("click", () => fileInput.click());
dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("ring-2", "ring-indigo-300");
});
dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("ring-2", "ring-indigo-300");
});
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("ring-2", "ring-indigo-300");
  const f = e.dataTransfer.files?.[0];
  if (f) handleFile(f);
});

fileInput.addEventListener("change", (e) => {
  const f = e.target.files?.[0];
  if (f) handleFile(f);
});

function handleFile(file) {
  if (file.type !== "application/pdf") {
    status.textContent = "❌ File bukan PDF.";
    return;
  }
  currentFile = file;
  dzText.textContent = `✔️ ${file.name} (${(file.size / 1024 / 1024).toFixed(
    2
  )} MB)`;
  status.textContent = "File siap dikompres.";
  downloadLink.classList.add("hidden");
}

resetBtn.addEventListener("click", () => {
  currentFile = null;
  fileInput.value = "";
  dzText.textContent = "Klik atau seret file PDF ke sini";
  status.textContent = "Form direset.";
  downloadLink.classList.add("hidden");
  progressWrapper.classList.add("hidden");
  progressBar.style.width = "0%";
});

compressBtn.addEventListener("click", async () => {
  if (!currentFile) {
    status.textContent = "⚠️ Belum ada file. Unggah PDF terlebih dulu.";
    return;
  }
  try {
    compressBtn.disabled = true;
    status.textContent = "Membaca file...";

    const arrayBuffer = await currentFile.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const numPages = pdf.numPages;

    status.textContent = `Memproses ${numPages} halaman...`;
    progressWrapper.classList.remove("hidden");

    const { jsPDF } = window.jspdf;
    let outPdf = null;

    const targetMaxPx = 1200;
    const jpegQuality = 0.7;

    for (let i = 1; i <= numPages; i++) {
      progressBar.style.width = `${Math.round(((i - 1) / numPages) * 100)}%`;
      progressText.textContent = `Halaman ${i} / ${numPages}`;

      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1 });
      const scale = Math.min(
        1,
        targetMaxPx / Math.max(viewport.width, viewport.height)
      );
      const scaledViewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(scaledViewport.width);
      canvas.height = Math.round(scaledViewport.height);
      const ctx = canvas.getContext("2d");

      await page.render({ canvasContext: ctx, viewport: scaledViewport })
        .promise;

      const imgData = canvas.toDataURL("image/jpeg", jpegQuality);

      const pxToPt = 72 / 96;
      const imgWpt = canvas.width * pxToPt;
      const imgHpt = canvas.height * pxToPt;
      const orientation = imgWpt > imgHpt ? "landscape" : "portrait";

      if (i === 1) {
        outPdf = new jsPDF({
          unit: "pt",
          format: [imgWpt, imgHpt],
          orientation,
        });
        outPdf.addImage(imgData, "JPEG", 0, 0, imgWpt, imgHpt);
      } else {
        outPdf.addPage([imgWpt, imgHpt], orientation);
        outPdf.setPage(outPdf.getNumberOfPages());
        outPdf.addImage(imgData, "JPEG", 0, 0, imgWpt, imgHpt);
      }

      await new Promise((r) => setTimeout(r, 30));
    }

    progressBar.style.width = "100%";
    progressText.textContent = "Menyiapkan file unduhan...";

    const blob = outPdf.output("blob");
    const url = URL.createObjectURL(blob);
    downloadLink.href = url;
    downloadLink.classList.remove("hidden");
    status.textContent = '✅ Selesai. Klik "Download" untuk menyimpan file.';
  } catch (err) {
    console.error(err);
    status.textContent = "❌ Terjadi kesalahan: " + (err.message || err);
  } finally {
    compressBtn.disabled = false;
  }
});
