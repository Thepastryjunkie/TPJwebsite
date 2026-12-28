// Pure encoding helpers extracted from js/gallery-editor.js. The fallback stays independent.
function encode(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = () => reject(Error('The image could not be read.'));
    reader.readAsDataURL(file);
  });
}

async function thumbnail(file) {
  const image = await createImageBitmap(file);
  try {
    const scale = 240 / Math.max(image.width, image.height);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * Math.min(1, scale)));
    canvas.height = Math.max(1, Math.round(image.height * Math.min(1, scale)));
    const context = canvas.getContext('2d', { alpha: false });
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.76).split(',')[1];
  } finally {
    image.close();
  }
}

export async function prepareImage(file) {
  if (
    !file ||
    file.size > 5 * 1024 * 1024 ||
    !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
  ) {
    throw Error('Choose a JPEG, PNG, or WebP up to 5 MB.');
  }
  const [base64, thumb] = await Promise.all([encode(file), thumbnail(file)]);
  return { action: 'upload', name: file.name, contentType: file.type, base64, thumbnail: thumb };
}
