// Menambahkan base URL (mis. /Sarrada-KaosTieDye/ di GitHub Pages) ke path aset di folder public/
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = String(path).replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
