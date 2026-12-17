export function validateImageFile(file) {
  if (!file) throw new Error('Please choose an image.');
  if (!file.type.startsWith('image/')) throw new Error('That file is not an image.');
  if (file.size > 8 * 1024 * 1024) throw new Error('Please use an image under 8 MB.');
  return true;
}

export function compressImage(file, maxSize = 900, quality = 0.72) {
  validateImageFile(file);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('Could not read that image.'));
      image.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
