export function validateImageFile(file) {
  if (!file) throw new Error('Please choose an image.');
  if (!file.type.startsWith('image/')) throw new Error('That file is not an image.');
  if (file.size > 8 * 1024 * 1024) throw new Error('Please use an image under 8 MB.');
  return true;
}
