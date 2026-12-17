const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatCurrency = (n) => currency.format(Number(n) || 0);

export const formatDate = (iso, options = { dateStyle: 'medium' }) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : new Intl.DateTimeFormat('en-US', options).format(d);
};

export const finalPrice = (price, discountPercentage = 0) =>
  Math.round(Number(price) * (1 - (Number(discountPercentage) || 0) / 100) * 100) / 100;

export const truncate = (text = '', max = 40) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

export const toNumberOrNull = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

export const slugToTitle = (slug = '') =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
