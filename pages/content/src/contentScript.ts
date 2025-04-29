import JSZip from 'jszip';
import * as XLSX from 'xlsx';

function downloadZip(filename: string, zip: JSZip) {
  zip.generateAsync({ type: 'blob' }).then(content => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(content);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

async function downloadAllImagesZip() {
  const images = Array.from(document.querySelectorAll('img'));
  const zip = new JSZip();

  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    try {
      const response = await fetch(img.src);
      const blob = await response.blob();
      const ext = blob.type.split('/')[1] || 'jpg';
      zip.file(`image-${i + 1}.${ext}`, blob);
    } catch (e) {
      console.warn(`Failed to fetch image: ${img.src}`, e);
    }
  }

  downloadZip('all-images.zip', zip);
}

function downloadAllTablesXLSX() {
  const tables = Array.from(document.querySelectorAll('table'));
  const workbook = XLSX.utils.book_new();

  tables.forEach((table, index) => {
    const ws = XLSX.utils.table_to_sheet(table as HTMLTableElement);
    XLSX.utils.book_append_sheet(workbook, ws, `Table-${index + 1}`);
  });

  const wbout = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([wbout], { type: 'application/octet-stream' });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'tables.xlsx';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

chrome.runtime.onMessage.addListener(request => {
  if (request.action === 'download_images') {
    downloadAllImagesZip();
  } else if (request.action === 'download_tables') {
    downloadAllTablesXLSX();
  }
});
