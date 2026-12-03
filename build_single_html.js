const fs = require('fs');
const path = require('path');

// Read base64 for images
const imgDir = path.join(__dirname, 'src/assets/images');
const getBase64 = (filename) => {
  const filePath = path.join(imgDir, filename);
  if (fs.existsSync(filePath)) {
    const bitmap = fs.readFileSync(filePath);
    return `data:image/jpeg;base64,${Buffer.from(bitmap).toString('base64')}`;
  }
  return '';
};

const teenBoy = getBase64('customer_teen_boy_1796266541424.jpg');
const officeWorker = getBase64('customer_office_worker_1796266513719.jpg');
const angryWoman = getBase64('customer_angry_woman_1796266513148.jpg');
const slyMan = getBase64('customer_sly_man_1796266556814.jpg');
const politeWoman = getBase64('customer_polite_woman_1796266556840.jpg');
const portrait = getBase64('customer_portrait_1796266320509.jpg');
const idCard = getBase64('id_card_document_1796266334912.jpg');

// Read current index.html
let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

// Replace paths with base64 data URIs
html = html.replace(/\/src\/assets\/images\/customer_teen_boy_1796266541424\.jpg/g, teenBoy);
html = html.replace(/\/src\/assets\/images\/customer_office_worker_1796266513719\.jpg/g, officeWorker);
html = html.replace(/\/src\/assets\/images\/customer_angry_woman_1796266513148\.jpg/g, angryWoman);
html = html.replace(/\/src\/assets\/images\/customer_sly_man_1796266556814\.jpg/g, slyMan);
html = html.replace(/\/src\/assets\/images\/customer_polite_woman_1796266556840\.jpg/g, politeWoman);
html = html.replace(/\/src\/assets\/images\/customer_portrait_1796266320509\.jpg/g, portrait);
html = html.replace(/\/src\/assets\/images\/id_card_document_1796266334912\.jpg/g, idCard);

// Write back index.html
fs.writeFileSync(path.join(__dirname, 'index.html'), html, 'utf8');
console.log('Successfully embedded base64 images into index.html');
