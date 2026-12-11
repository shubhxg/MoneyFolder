'use strict';
/* ================= helpers ================= */
const IC = {"sticker": ["M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7z", "M15.5 9.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM8.5 9.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", "M8.4 13.3h7.2c.5 0 .9.4.9.9 0 2.49-2.01 4.5-4.5 4.5s-4.5-2.01-4.5-4.5c0-.5.4-.9.9-.9z"], "moon": ["M2.03 12.42c.36 5.15 4.73 9.34 9.96 9.57 3.69.16 6.99-1.56 8.97-4.27.82-1.11.38-1.85-.99-1.6-.67.12-1.36.17-2.08.14C13 16.06 9 12.03 8.98 7.11c-.01-1.32.26-2.57.76-3.71.55-1.26-.11-1.86-1.38-1.32C4.34 3.78 1.59 7.85 2.03 12.42z"], "home": ["M9.02 2.84L3.63 7.04C2.73 7.74 2 9.23 2 10.36v7.41C2 20.09 3.89 22 6.21 22h11.58c2.32 0 4.21-1.91 4.21-4.22V10.5c0-1.21-.81-2.76-1.8-3.45l-6.18-4.33c-1.4-.98-3.65-.93-5 .12z", "M12 17.99v-3"], "folder": ["M22 11v6c0 4-1 5-5 5H7c-4 0-5-1-5-5V7c0-4 1-5 5-5h1.5c1.5 0 1.83.44 2.4 1.2l1.5 2c.38.5.6.8 1.6.8h3c4 0 5 1 5 5z", "M8 2h9c2 0 3 1 3 3v1.38"], "chart": ["M2 22h20", "M9.75 4v18h4.5V4c0-1.1-.45-2-1.8-2h-.9c-1.35 0-1.8.9-1.8 2z", "M3 10v12h4V10c0-1.1-.4-2-1.6-2h-.8C3.4 8 3 8.9 3 10z", "M17 15v7h4v-7c0-1.1-.4-2-1.6-2h-.8c-1.2 0-1.6.9-1.6 2z"], "setting": ["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M2 12.88v-1.76c0-1.04.85-1.9 1.9-1.9 1.81 0 2.55-1.28 1.64-2.85-.52-.9-.21-2.07.7-2.59l1.73-.99c.79-.47 1.81-.19 2.28.6l.11.19c.9 1.57 2.38 1.57 3.29 0l.11-.19c.47-.79 1.49-1.07 2.28-.6l1.73.99c.91.52 1.22 1.69.7 2.59-.91 1.57-.17 2.85 1.64 2.85 1.04 0 1.9.85 1.9 1.9v1.76c0 1.04-.85 1.9-1.9 1.9-1.81 0-2.55 1.28-1.64 2.85.52.91.21 2.07-.7 2.59l-1.73.99c-.79.47-1.81.19-2.28-.6l-.11-.19c-.9-1.57-2.38-1.57-3.29 0l-.11.19c-.47.79-1.49 1.07-2.28.6l-1.73-.99a1.9 1.9 0 0 1-.7-2.59c.91-1.57.17-2.85-1.64-2.85-1.05 0-1.9-.86-1.9-1.9z"], "search": ["M11.5 21a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19z", "M22 22l-2-2"], "add": ["M6 12h12", "M12 18V6"], "back": ["M9.57 5.93L3.5 12l6.07 6.07", "M20.5 12H3.67"], "close": ["M7 7l10 10", "M17 7L7 17"], "more": ["M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM19 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"], "calendar": ["M8 2v3M16 2v3M3.5 9.09h17", "M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5z"], "down": ["M18.07 14.43L12 20.5l-6.07-6.07", "M12 3.5v16.83"], "up": ["M18.07 9.57L12 3.5 5.93 9.57", "M12 20.5V3.67"], "chev": ["M19.92 8.95l-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"], "right": ["M8.91 19.92l6.52-6.52c.77-.77.77-2.03 0-2.8L8.91 4.08"], "fuel": ["M3.5 22V5c0-2 1.34-3 3-3h8c1.66 0 3 1 3 3v17H3.5z", "M2 22h17", "M8.39 10h4.23c1.04 0 1.89-.5 1.89-1.89V6.88c0-1.39-.85-1.89-1.89-1.89H8.39C7.35 5 6.5 5.5 6.5 6.88v1.23C6.5 9.5 7.35 10 8.39 10z", "M6.5 13h3M17.5 16.01l4.5-.01V10l-2-1"], "cafe": ["M3 8h13v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V8z", "M16 9.5h1.5a2.5 2.5 0 0 1 0 5H16", "M6 2v2.5M9.5 2v2.5M13 2v2.5", "M2 22h16"], "bag": ["M7.5 7.67V6.7c0-2.25 1.81-4.46 4.06-4.67a4.5 4.5 0 0 1 4.94 4.48v1.38", "M9 22h6c4.02 0 4.74-1.61 4.95-3.57l.75-6C20.97 9.99 20.27 8 16 8H8c-4.27 0-4.97 1.99-4.7 4.43l.75 6C4.26 20.39 4.98 22 9 22z"], "wifi": ["M4.91 11.84c4.3-3.32 9.89-3.32 14.19 0", "M2 8.36c6.06-4.68 13.94-4.68 20 0", "M6.79 15.49c3.15-2.44 7.26-2.44 10.41 0", "M9.4 19.15c1.58-1.22 3.64-1.22 5.22 0"], "people": ["M9.16 10.87c-.1-.01-.22-.01-.33 0a4.42 4.42 0 0 1-4.27-4.43C4.56 3.99 6.54 2 9 2a4.435 4.435 0 0 1 .16 8.87z", "M4.16 14.56c-2.42 1.62-2.42 4.26 0 5.87 2.75 1.84 7.26 1.84 10.01 0 2.42-1.62 2.42-4.26 0-5.87-2.74-1.83-7.25-1.83-10.01 0z", "M16.41 4a3.15 3.15 0 0 1 .12 6.3", "M18.34 20c.72-.15 1.4-.44 1.96-.87 1.56-1.17 1.56-3.1 0-4.27-.55-.42-1.22-.7-1.93-.86"], "box": ["M3.17 7.44L12 12.55l8.77-5.08", "M12 21.61v-9.07", "M9.93 2.48L4.59 5.45c-1.21.67-2.2 2.35-2.2 3.73v5.65c0 1.38.99 3.06 2.2 3.73l5.34 2.97c1.14.63 3.01.63 4.15 0l5.34-2.97c1.21-.67 2.2-2.35 2.2-3.73V9.18c0-1.38-.99-3.06-2.2-3.73l-5.34-2.97c-1.15-.64-3.01-.64-4.15 0z"], "protein": ["M6.5 7v10M17.5 7v10", "M3.5 9.5v5M20.5 9.5v5", "M6.5 12h11"], "truck": ["M15 2v10c0 1.1-.9 2-2 2H2V6c0-2.21 1.79-4 4-4h9z", "M22 14v3c0 1.66-1.34 3-3 3h-1c0-1.1-.9-2-2-2s-2 .9-2 2h-4c0-1.1-.9-2-2-2s-2 .9-2 2H5c-1.66 0-3-1.34-3-3v-3h11c1.1 0 2-.9 2-2V5h1.84c.72 0 1.38.39 1.74 1.01L20.29 9H19c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h3z", "M8 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"], "heart": ["M12.62 20.81c-.34.12-.9.12-1.24 0C8.48 19.82 2 15.69 2 8.69 2 5.6 4.49 3.1 7.56 3.1c1.82 0 3.43.88 4.44 2.24a5.53 5.53 0 0 1 4.44-2.24C19.51 3.1 22 5.6 22 8.69c0 7-6.48 11.13-9.38 12.12z"], "wallet": ["M18.04 13.55c-.42.41-.66 1-.6 1.63.09 1.08 1.08 1.87 2.16 1.87h1.9v1.19c0 2.07-1.69 3.76-3.76 3.76H6.26c-2.07 0-3.76-1.69-3.76-3.76v-6.73c0-2.07 1.69-3.76 3.76-3.76h11.48c2.07 0 3.76 1.69 3.76 3.76v1.44h-2.02c-.56 0-1.07.22-1.44.6z", "M2.5 12.41V7.84c0-1.19.73-2.25 1.84-2.67l7.94-3c1.24-.47 2.57.45 2.57 1.78v3.8", "M7 12h7"], "bank": ["M12.37 2.15l9 3.6c.35.14.63.56.63.93V10c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1V6.68c0-.37.28-.79.63-.93l9-3.6c.2-.08.54-.08.74 0z", "M22 22H2v-3c0-.55.45-1 1-1h18c.55 0 1 .45 1 1v3z", "M4 18v-7M8 18v-7M12 18v-7M16 18v-7M20 18v-7"], "film": ["M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7z", "M2.52 7.11h18.96M8.52 2.11v4.86M15.48 2.11v4.41", "M9.75 14.45v-1.2c0-1.54 1.09-2.17 2.42-1.4l1.04.6 1.04.6c1.33.77 1.33 2.03 0 2.8l-1.04.6-1.04.6c-1.33.77-2.42.14-2.42-1.4v-1.2z"], "cart": ["M2 2h1.74c1.08 0 1.93.93 1.84 2l-.83 9.96a2.796 2.796 0 0 0 2.79 3.03h10.65c1.44 0 2.7-1.18 2.81-2.61l.54-7.5c.12-1.66-1.14-3.01-2.81-3.01H5.82", "M16.25 22a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5zM8.25 22a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5z", "M9 8h12"], "trash": ["M21 5.98c-3.33-.33-6.68-.5-10.02-.5-1.98 0-3.96.1-5.94.3L3 5.98", "M8.5 4.97l.22-1.31C8.88 2.71 9 2 10.69 2h2.62c1.69 0 1.82.75 1.97 1.67l.22 1.3", "M18.85 9.14l-.65 10.07C18.09 20.78 18 22 15.21 22H8.79C6 22 5.91 20.78 5.8 19.21L5.15 9.14", "M10.33 16.5h3.33M9.5 12.5h5"], "edit": ["M13.26 3.6L5.05 12.29c-.31.33-.61.98-.67 1.43l-.37 3.24c-.13 1.17.71 1.97 1.87 1.77l3.22-.55c.45-.08 1.08-.41 1.39-.75l8.21-8.69c1.42-1.5 2.06-3.21-.15-5.3-2.2-2.07-3.87-1.34-5.29.16z", "M11.89 5.05a6.126 6.126 0 0 0 5.45 5.15", "M3 22h18"], "lock": ["M6 10V8c0-3.31 1-6 6-6s6 2.69 6 6v2", "M17 22H7c-4 0-5-1-5-5v-2c0-4 1-5 5-5h10c4 0 5 1 5 5v2c0 4-1 5-5 5z", "M15.996 16h.009M11.995 16h.01M7.995 16h.008"], "bell": ["M12.02 2.91c-3.31 0-6 2.69-6 6v2.89c0 .61-.26 1.54-.57 2.06L4.3 15.77c-.71 1.18-.22 2.49 1.08 2.93 4.31 1.44 8.96 1.44 13.27 0 1.21-.4 1.74-1.83 1.08-2.93l-1.15-1.91c-.3-.52-.56-1.45-.56-2.06V8.91c0-3.3-2.7-6-6-6z", "M15.02 18.82c0 1.65-1.35 3-3 3-.82 0-1.58-.34-2.12-.88a3.01 3.01 0 0 1-.88-2.12"], "export": ["M9 11v6l2-2M9 17l-2-2", "M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5", "M22 10h-4c-3 0-4-1-4-4V2l8 8z"], "grid": ["M5 10h2c2 0 3-1 3-3V5c0-2-1-3-3-3H5C3 2 2 3 2 5v2c0 2 1 3 3 3zM17 10h2c2 0 3-1 3-3V5c0-2-1-3-3-3h-2c-2 0-3 1-3 3v2c0 2 1 3 3 3zM17 22h2c2 0 3-1 3-3v-2c0-2-1-3-3-3h-2c-2 0-3 1-3 3v2c0 2 1 3 3 3zM5 22h2c2 0 3-1 3-3v-2c0-2-1-3-3-3H5c-2 0-3 1-3 3v2c0 2 1 3 3 3z"], "list": ["M19.9 13.5H4.1c-1.5 0-2.1.64-2.1 2.23v4.04C2 21.36 2.6 22 4.1 22h15.8c1.5 0 2.1-.64 2.1-2.23v-4.04c0-1.59-.6-2.23-2.1-2.23zM19.9 2H4.1C2.6 2 2 2.64 2 4.23v4.04c0 1.59.6 2.23 2.1 2.23h15.8c1.5 0 2.1-.64 2.1-2.23V4.23C22 2.64 21.4 2 19.9 2z"], "filter": ["M5.4 2.1h13.2c1.1 0 2 .9 2 2v2.2c0 .8-.5 1.8-1 2.3l-4.3 3.8c-.6.5-1 1.5-1 2.3V19c0 .6-.4 1.4-.9 1.7l-1.4.9c-1.3.8-3.1-.1-3.1-1.7v-5.3c0-.7-.4-1.6-.8-2.1L4.3 8.5c-.5-.5-.9-1.4-.9-2V4.2c0-1.2.9-2.1 2-2.1z"], "tick": ["M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z", "M7.75 12l2.83 2.83 5.67-5.66"], "note": ["M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5", "M22 10h-4c-3 0-4-1-4-4V2l8 8z", "M7 13h6M7 17h4"], "scan": ["M2 9V6.5C2 4.01 4.01 2 6.5 2H9M15 2h2.5C19.99 2 22 4.01 22 6.5V9M22 16v1.5c0 2.49-2.01 4.5-4.5 4.5H16M9 22H6.5C4.01 22 2 19.99 2 17.5V15", "M8.5 10V8.5M15.5 10V8.5M12 10.5v2.25c0 .41-.34.75-.75.75", "M9 16.5c1.5 1.5 4.5 1.5 6 0"], "globe": ["M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10z", "M8 3h1a28.43 28.43 0 0 0 0 18H8", "M15 3a28.43 28.43 0 0 1 0 18", "M3 16v-1a28.43 28.43 0 0 0 18 0v1", "M3 9a28.43 28.43 0 0 1 18 0"], "repeat": ["M3.58 5.16h12.84c1.54 0 2.78 1.24 2.78 2.78v3.08", "M6.62 2.12L3.58 5.16l3.04 3.04", "M19.2 18.84H6.36c-1.54 0-2.78-1.24-2.78-2.78v-3.08", "M16.16 21.88l3.04-3.04-3.04-3.04"], "warn": ["M12 9v5", "M12 21.41H5.94c-3.47 0-4.92-2.48-3.24-5.51l3.12-5.62L8.76 5c1.78-3.21 4.7-3.21 6.48 0l2.94 5.29 3.12 5.62c1.68 3.03.22 5.51-3.24 5.51H12z", "M11.995 17h.009"], "del": ["M9 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-6-6z", "M12 10l4 4M16 10l-4 4"], "tag": ["M4.17 15.3l4.53 4.53a4.78 4.78 0 0 0 6.75 0l4.39-4.39a4.78 4.78 0 0 0 0-6.75L15.3 4.17a4.75 4.75 0 0 0-3.6-1.39l-5 .24c-2 .09-3.59 1.68-3.69 3.67l-.24 5c-.06 1.35.45 2.66 1.4 3.61z", "M9.5 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"], "refund": ["M3.58 5.16h12.84c1.54 0 2.78 1.24 2.78 2.78v3.08", "M6.62 2.12L3.58 5.16l3.04 3.04"], "drag": ["M4 9h16M4 15h16"]};
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function ic(n, size = 20, color = 'currentColor', sw = 1.5) {
  const ps = (IC[n] || IC.tag).map((d) => `<path d="${d}"/>`).join('');
  const st = color === 'currentColor' ? '' : ` style="color:${color}"`;
  if (n === 'more') return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor"${st} aria-hidden="true">${ps}</svg>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor"${st} stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ps}</svg>`;
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const pad = (n) => String(n).padStart(2, '0');
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const mkey = (date) => date.slice(0, 7);
const curKey = () => mkey(todayStr());
const parseD = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthName = (k, withYear) => { const [y, m] = k.split('-').map(Number); return MONTHS[m - 1] + (withYear || y !== new Date().getFullYear() ? ' ' + y : ''); };
const shortMonth = (k) => MONTHS[Number(k.slice(5, 7)) - 1].slice(0, 3);
function addMonths(k, n) { let [y, m] = k.split('-').map(Number); m += n; while (m < 1) { m += 12; y--; } while (m > 12) { m -= 12; y++; } return `${y}-${pad(m)}`; }
function dayLabel(s) {
  const t = todayStr(); const y = new Date(); y.setDate(y.getDate() - 1);
  if (s === t) return 'Today'; if (s === `${y.getFullYear()}-${pad(y.getMonth() + 1)}-${pad(y.getDate())}`) return 'Yesterday';
  return parseD(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}
const longDate = (s) => parseD(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
function money(p, sign, exact) {
  const v = exact ? Math.abs(p) / 100 : Math.round(Math.abs(p) / 100);
  const s = v.toLocaleString('en-IN', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return (sign === undefined ? (p < 0 ? '−' : '') : sign) + S.currency + s;
}
const signed = (e) => money(e.amount, e.type === 'in' ? '+' : '−', true);
const PASTEL = Object.fromEntries(['blue', 'sand', 'sage', 'rose', 'lilac', 'stone'].map((c) => [c, [`var(--f-${c})`, `var(--b-${c})`]]));
const FOLDER_ORDER = ['blue', 'sand', 'sage', 'rose', 'lilac', 'stone', 'blue', 'sand', 'sage', 'rose', 'lilac', 'stone'];
const colorFor = (k) => FOLDER_ORDER[Number(k.slice(5, 7)) - 1];
function folder(color, h, inner, tab = '42%', r = 14) {
  const [f, b] = PASTEL[color];
  return `<div class="folder" style="height:${h}px"><div class="t" style="width:${tab};background:${b}"></div><div class="b" style="background:${b};border-radius:0 ${r}px ${r}px ${r}px"></div><div class="p"></div><div class="f" style="top:${Math.round(h * 0.3)}px;background:${f};border-radius:0 ${r}px ${r}px ${r}px">${inner}</div></div>`;
}

/* ================= storage (IndexedDB) ================= */
const DB = {
  db: null,
  open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('money-folders', 1);
      r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('entries', { keyPath: 'id' }); d.createObjectStore('categories', { keyPath: 'id' }); d.createObjectStore('kv', { keyPath: 'k' }); };
      r.onsuccess = () => { this.db = r.result; res(); };
      r.onerror = () => rej(r.error);
    });
  },
  tx(store, mode, fn) {
    return new Promise((res, rej) => { const t = this.db.transaction(store, mode); const s = t.objectStore(store); const out = fn(s); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); });
  },
  all(store) { return new Promise((res, rej) => { const r = this.db.transaction(store).objectStore(store).getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); },
  put(store, v) { return this.tx(store, 'readwrite', (s) => s.put(v)); },
  putMany(store, arr) { return this.tx(store, 'readwrite', (s) => arr.forEach((v) => s.put(v))); },
  del(store, id) { return this.tx(store, 'readwrite', (s) => s.delete(id)); },
  clear(store) { return this.tx(store, 'readwrite', (s) => s.clear()); },
};
let E = []; // entries
let C = []; // categories
let S = { name: '', currency: '₹', budget: 0, lockHash: null, setupDone: false, view: 'grid', theme: 'system' };
const saveS = () => DB.put('kv', { k: 'settings', v: S });
/* ---- theme ---- */
const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const t = S.theme === 'dark' || (S.theme !== 'light' && darkMQ.matches) ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('mf-theme', S.theme || 'system'); } catch (e) {}
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === 'dark' ? '#111114' : '#F4F4F6';
}
darkMQ.addEventListener && darkMQ.addEventListener('change', () => { if (S.theme === 'system') applyTheme(); });
const THEME_LABEL = { system: 'Match iPhone', light: 'Light', dark: 'Dark' };
/* ---- pixel stickers ---- */
const STICKERS = {
  tomato: { name: 'Tomato', px: ['....gGGg....', '...GGGGGG...', '..RRGRRGRR..', '.RRRRRRRRRR.', 'RRhhRRRRRRRR', 'RhhRKRRKRRRr', 'RRRBRKKRBRRr', 'RRRRRRRRRRrr', '.RRRRRRRRrr.', '..RRRRRRrr..', '...rrrrrr...'],
    c: { R: '#E8483B', r: '#C2352C', h: '#F58A7E', G: '#4FAF4A', g: '#3B8A3A', K: '#2B1B1B', B: '#FF9AA2' } },
  potato: { name: 'Potato', px: ['...OOOOOO...', '.OOsOOOOOOO.', 'OOssOOOdOOOO', 'OsOOKOOKOOOo', 'OOOBOKKOBOOo', 'OdOOOOOOOdoo', 'OOOOOOOOOOoo', '.OOOOdOOOoo.', '..ooooooooo.'],
    c: { O: '#D2A064', o: '#B07C42', s: '#E8C493', d: '#8F6233', K: '#2B1B1B', B: '#F2A08C' } },
  cat: { name: 'Cat', px: ['.CC......CC.', '.CPC....CPC.', '.CCCCCCCCCC.', 'CCCCcCCcCCCC', 'CCCCCCCCCCCC', 'CCKKCCCCKKCC', 'CCKKCCCCKKCC', 'CBCCwwwwCCBC', 'CCCwwPPwwCCC', 'CCCCwwwwCCCC', '.CCCCCCCCCC.', '..cccccccc..'],
    c: { C: '#F2AE5E', c: '#D4863A', P: '#F7A6B4', w: '#FFF1E0', K: '#2B1B1B', B: '#FF8FA3' } },
  dog: { name: 'Dog', px: ['..DDDDDDDD..', '.dDDDDDDDDd.', 'ddDDDDDDDDdd', 'ddDKKDDKKDdd', 'ddDKKDDKKDdd', 'ddDDDDDDDDdd', 'ddBDwwwwDBdd', '.dDwwKKwwDd.', '..DwwwwwwD..', '..DDwPPwDD..', '...DDDDDD...'],
    c: { D: '#C98B55', d: '#8E5A30', w: '#F5E6D3', K: '#2B1B1B', P: '#F27C8E', B: '#F2A08C' } },
  mango: { name: 'Mango', px: ['......gGG...', '.....gGGGG..', '...YYYYYY...', '..YhhYYYYY..', '.YhYYYYYYYo.', '.YYYKYYKYYo.', 'YYYBYKKYBYoo', 'YYYYYYYYYyoo', '.YYYYYYYyyo.', '..yYYYYyyo..', '...yyyyoo...'],
    c: { Y: '#FFC23D', y: '#F29E1F', o: '#EE7B2A', h: '#FFE08A', G: '#4FAF4A', g: '#6B4A2B', K: '#2B1B1B', B: '#FF8F6B' } },
  pineapple: { name: 'Pineapple', px: ['....G..G....', '.G..GGGG..G.', '..GGGgGGGG..', '...GgGGgG...', '..PPPPPPPP..', '.PpPPpPPpPP.', '.PPPKPPKPPP.', '.PpBPKKPBpP.', '.PPPpPPpPPP.', '.PpPPpPPpPP.', '.PPPpPPpPPP.', '..PpPPpPPp..', '...pppppp...'],
    c: { P: '#F6C445', p: '#D99A1F', G: '#4FAF4A', g: '#3B8A3A', K: '#2B1B1B', B: '#FF9A7A' } },
};
const _stkCache = {};
function stickerSVG(kind, size) {
  const s = STICKERS[kind]; if (!s) return '';
  if (!_stkCache[kind]) {
    let r = ''; s.px.forEach((row, y) => [...row].forEach((ch, x) => { if (s.c[ch]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${s.c[ch]}"/>`; }));
    _stkCache[kind] = { r, w: s.px[0].length, h: s.px.length };
  }
  const c = _stkCache[kind]; const h = Math.round(size * c.h / c.w);
  return `<svg width="${size}" height="${h}" viewBox="0 0 ${c.w} ${c.h}" shape-rendering="crispEdges" aria-hidden="true">${c.r}</svg>`;
}
let ST = {}; // { 'YYYY-MM': [{ id, kind, x, y, r }] }  x/y = % of the folder card
const saveST = () => DB.put('kv', { k: 'stickers', v: ST });
const MAX_STICKERS = 8;
function addStickerSheet(k, onDone) {
  const n = (ST[k] || []).length;
  sheet(`${sheetHead('Add a sticker')}<p class="muted" style="font-size:15px;font-weight:600;margin-top:-6px">For your ${monthName(k)} folder${n ? ` · ${n} of ${MAX_STICKERS} used` : ''}. Drag it anywhere once it’s on.</p>
    <div id="stp" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">${Object.entries(STICKERS).map(([kind, s]) => `<button class="stkpick" data-kind="${kind}" ${n >= MAX_STICKERS ? 'disabled' : ''}><span class="stk-art">${stickerSVG(kind, 54)}</span><b>${s.name}</b></button>`).join('')}</div>
    ${n >= MAX_STICKERS ? '<p class="small muted" style="text-align:center">This folder is full. Remove a sticker to add another.</p>' : ''}`, (sh) => {
    $('#stp', sh).onclick = async (ev) => {
      const b = ev.target.closest('[data-kind]'); if (!b || b.disabled) return;
      const list = ST[k] || (ST[k] = []);
      list.push({ id: uid(), kind: b.dataset.kind, x: 60 + Math.random() * 26, y: 50 + Math.random() * 30, r: Math.round(Math.random() * 24 - 12) });
      await saveST(); closeSheet(); onDone ? onDone() : render();
      toast(`${STICKERS[b.dataset.kind].name} added`, 'Drag it anywhere on the folder. Tap it to remove');
    };
  });
}
function stickerLayer(k) {
  return `<div class="stk-layer">${(ST[k] || []).map((s) => `<span class="stk" data-m="${k}" data-id="${s.id}" style="left:${s.x}%;top:${s.y}%;--rot:${s.r}deg" aria-label="${STICKERS[s.kind]?.name || 'Sticker'} sticker">${stickerSVG(s.kind, 40)}<button class="stk-x" aria-label="Remove sticker">${ic('close', 12, '#fff', 2.4)}</button></span>`).join('')}</div>`;
}
let stkSel = null;
function hookStickers() {
  const root = app();
  root.querySelectorAll('[data-addstk]').forEach((b) => b.onclick = (ev) => { ev.preventDefault(); ev.stopPropagation(); addStickerSheet(b.dataset.addstk); });
  root.querySelectorAll('.stk').forEach((el) => {
    const k = el.dataset.m; const id = el.dataset.id;
    let start = null, moved = false;
    el.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); });
    el.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('.stk-x')) return;
      ev.preventDefault(); ev.stopPropagation();
      const card = el.closest('.mcard').getBoundingClientRect();
      start = { x: ev.clientX, y: ev.clientY, card }; moved = false;
      el.setPointerCapture(ev.pointerId); el.classList.add('drag');
    });
    el.addEventListener('pointermove', (ev) => {
      if (!start) return;
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 5) return;
      moved = true;
      const x = Math.min(96, Math.max(4, (ev.clientX - start.card.left) / start.card.width * 100));
      const y = Math.min(96, Math.max(4, (ev.clientY - start.card.top) / start.card.height * 100));
      el.style.left = x + '%'; el.style.top = y + '%';
    });
    const end = async () => {
      if (!start) return; el.classList.remove('drag'); start = null;
      const s = (ST[k] || []).find((x) => x.id === id); if (!s) return;
      if (moved) { s.x = parseFloat(el.style.left); s.y = parseFloat(el.style.top); await saveST(); }
      else { const on = !el.classList.contains('sel'); root.querySelectorAll('.stk.sel').forEach((x) => x.classList.remove('sel')); el.classList.toggle('sel', on); stkSel = on ? id : null; }
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    const x = el.querySelector('.stk-x');
    x.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    x.addEventListener('click', async (ev) => {
      ev.preventDefault(); ev.stopPropagation();
      const list = ST[k] || []; const i = list.findIndex((s) => s.id === id); if (i < 0) return;
      const [gone] = list.splice(i, 1); await saveST(); renderHome();
      toast('Sticker removed', STICKERS[gone.kind]?.name, async () => { (ST[k] ||= []).splice(i, 0, gone); await saveST(); });
    });
  });
}
document.addEventListener('pointerdown', (ev) => { if (!ev.target.closest('.stk')) document.querySelectorAll('.stk.sel').forEach((x) => x.classList.remove('sel')); });
/* ---- pixel flower ---- */
function flower() {
  const rows = ['..PP.PP..', '.PPDPDPP.', 'PPYYYYYPP', 'PDYKYKYDP', '.PBYYYBP.', 'PPYYKYYPP', 'PDYYYYYDP', '.PPPDPPP.', '..PP.PP..', '....G....', '..HGG....', '...HG.GG.', '....GGH..', '....G....'];
  const col = { P: '#F49AC1', D: '#E5739F', Y: '#FFD45E', K: '#4A3434', B: '#F7A6A0', G: '#6CC072', H: '#4E9F56' };
  let r = '';
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (col[ch]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${col[ch]}"/>`; }));
  return `<svg width="34" height="53" viewBox="0 0 9 14" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
const DEFAULT_CATS = [
  ['Fuel', 'fuel', 'out'], ['Protein', 'protein', 'out'], ['Café', 'cafe', 'out'], ['Food delivery', 'truck', 'out'], ['Quick commerce', 'box', 'out'],
  ['Groceries', 'cart', 'out'], ['Internet & phone', 'wifi', 'out'], ['Shopping', 'bag', 'out'], ['Friends', 'people', 'out'], ['Health', 'heart', 'out'],
  ['Movies & outings', 'film', 'out'], ['Bills & subscriptions', 'note', 'out'], ['Other', 'tag', 'out'],
  ['Salary', 'wallet', 'in'], ['FD withdrawal', 'bank', 'in'], ['Friend paid back', 'people', 'in'], ['Refund', 'refund', 'in'], ['Other income', 'tag', 'in'],
].map(([name, icon, type], i) => ({ id: 'c' + i, name, icon, type, order: i, budget: 0 }));
const cat = (id) => C.find((c) => c.id === id) || { name: 'Other', icon: 'tag', type: 'out' };
const catsOf = (type) => C.filter((c) => c.type === type).sort((a, b) => a.order - b.order);
const entryName = (e) => e.note || cat(e.catId).name;

/* ================= derived data ================= */
function monthStats(k) {
  let i = 0, o = 0, n = 0;
  for (const e of E) if (mkey(e.date) === k) { n++; e.type === 'in' ? (i += e.amount) : (o += e.amount); }
  return { i, o, n, net: i - o };
}
function monthKeys() {
  const set = new Set(E.map((e) => mkey(e.date))); set.add(curKey());
  return [...set].sort().reverse();
}
const byDateDesc = (a, b) => (b.date + b.createdAt).localeCompare(a.date + a.createdAt);

/* ================= UI shell ================= */
const app = () => $('#app');
let unlocked = false;
function tabbar(active) {
  const t = (k, i, l, h) => `<a href="${h}" class="${active === k ? 'on' : ''}" aria-current="${active === k ? 'page' : 'false'}">${ic(i, 22, active === k ? 'var(--ink)' : 'var(--tab)', active === k ? 1.7 : 1.5)}<span>${l}</span></a>`;
  return `<div class="tabwrap"><div class="tabfade"></div><nav class="tabbar" aria-label="Main"><div class="tabs">${t('home', 'folder', 'Months', '#/')}${t('insights', 'chart', 'Insights', '#/insights')}${t('settings', 'setting', 'Settings', '#/settings')}</div><a class="fab" href="#/add" aria-label="Add entry">${ic('add', 24, 'var(--on-ink)', 2)}</a></nav></div>`;
}
function hdr(title, back = '#/', right = '') {
  return `<div class="hdr"><a class="cb" href="${back}" aria-label="Back">${ic('back')}</a>${title ? `<h1>${title}</h1>` : '<span></span>'}${right || '<span style="width:44px"></span>'}</div>`;
}
function sheet(html, onMount) {
  closeSheet();
  const o = document.createElement('div'); o.className = 'overlay'; o.id = 'overlay';
  o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  o.addEventListener('click', (ev) => { if (ev.target === o) closeSheet(); });
  document.body.appendChild(o);
  onMount && onMount($('.sheet', o));
}
const closeSheet = () => { const o = $('#overlay'); o && o.remove(); };
const sheetHead = (t) => `<div class="between"><h2 style="font-size:20px;font-weight:800">${t}</h2><button class="cb sm" data-close aria-label="Close">${ic('close', 16, 'var(--ink)', 2)}</button></div>`;
let toastTimer;
function toast(title, sub, undo) {
  const old = $('#toast'); old && old.remove(); clearTimeout(toastTimer);
  const t = document.createElement('div'); t.className = 'toast'; t.id = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<span class="dot" style="width:32px;height:32px;border-radius:16px;background:rgba(255,255,255,.12)">${ic('tick', 18, '#7FD9A6')}</span><span class="col" style="flex:1;min-width:0"><b style="font-size:15px">${esc(title)}</b>${sub ? `<span style="font-size:13px;font-weight:600;color:#C9C9D1">${esc(sub)}</span>` : ''}</span>${undo ? '<button id="undo">Undo</button>' : ''}`;
  document.body.appendChild(t);
  if (undo) $('#undo').onclick = async () => { t.remove(); await undo(); render(); };
  toastTimer = setTimeout(() => t.remove(), 4500);
}
document.addEventListener('click', (ev) => { if (ev.target.closest('[data-close]')) closeSheet(); });

/* ================= router ================= */
const routes = [];
const route = (re, fn) => routes.push([re, fn]);
function render() {
  closeSheet();
  const h = location.hash.replace(/^#/, '') || '/';
  if (!S.setupDone) { if (!h.startsWith('/setup')) return renderWelcome(); }
  else if (S.lockHash && !unlocked) return renderLock();
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { fn(...m.slice(1)); window.scrollTo(0, 0); return; } }
  renderHome();
}
window.addEventListener('hashchange', render);
const go = (h) => { if (location.hash === h) render(); else location.hash = h; };

/* ================= welcome & setup ================= */
function renderWelcome() {
  const f = (c, h, inner = '') => folder(c, h, inner, '44%', 18);
  app().innerHTML = `<div class="screen full" style="align-items:center;gap:34px;padding-top:calc(var(--top) + 70px)">
    <div style="position:relative;width:260px;height:230px" aria-hidden="true">
      <div style="position:absolute;left:0;top:0;width:200px;transform:rotate(-6deg)">${f('sand', 150)}</div>
      <div style="position:absolute;left:50px;top:40px;width:200px;transform:rotate(4deg)">${f('sage', 150)}</div>
      <div style="position:absolute;left:24px;top:80px;width:210px">${f('blue', 150, `<span class="lbl" style="font-size:12px">${monthName(curKey())}</span>`)}</div>
    </div>
    <div class="col" style="gap:10px;text-align:center"><h1 style="font-size:32px;font-weight:800;letter-spacing:-.5px;line-height:38px">Every month,<br>in its own folder</h1>
    <p class="muted" style="font-size:16px;font-weight:500;line-height:24px">Note what comes in and what goes out. See where your money really goes.</p></div>
    <div class="col" style="margin-top:auto;width:100%;gap:14px;align-items:center"><a class="btn" href="#/setup">Get started</a>
    <span class="row small muted" style="gap:6px">${ic('lock', 15, 'var(--muted)')}Your data stays on this phone</span></div></div>`;
}
route(/^\/setup$/, () => {
  app().innerHTML = `<form class="screen full" id="setup" style="gap:22px">
    <div class="hdr"><a class="cb" href="#/" aria-label="Back">${ic('back')}</a><span></span><span style="width:44px"></span></div>
    <div class="col" style="gap:4px"><span class="muted" style="font-size:14px;font-weight:700">Step 1 of 3</span><h1 class="title">Set up your tracker</h1></div>
    <label class="field"><span>Your name</span><div class="input"><input name="name" required autocomplete="given-name" value="${esc(S.name)}" placeholder="Your name"></div></label>
    <label class="field"><span>Currency</span><div class="input">${ic('globe', 20, 'var(--muted)')}<select name="currency">${['₹', '$', '€', '£', 'AED '].map((c) => `<option ${c === S.currency ? 'selected' : ''} value="${c}">${c.trim()}</option>`).join('')}</select>${ic('chev', 18, 'var(--muted)')}</div></label>
    <label class="field"><span>Monthly spending budget</span><div class="input">${ic('wallet', 20, 'var(--muted)')}<input name="budget" inputmode="numeric" placeholder="Optional, e.g. 25000" value="${S.budget ? S.budget / 100 : ''}"></div></label>
    <p class="muted" style="font-size:14px;font-weight:500">You can change all of this later in Settings.</p>
    <button class="btn" style="margin-top:auto">Continue</button></form>`;
  $('#setup').onsubmit = async (ev) => {
    ev.preventDefault(); const fd = new FormData(ev.target);
    S.name = fd.get('name').trim(); S.currency = fd.get('currency'); S.budget = Math.round((parseFloat(String(fd.get('budget')).replace(/,/g, '')) || 0) * 100);
    await saveS(); go('#/setup/stickers');
  };
});

route(/^\/setup\/stickers$/, () => {
  const k = curKey();
  const tip = (icon, text) => `<div class="row" style="gap:12px"><span class="tile" style="width:38px;height:38px;border-radius:12px;background:var(--card);box-shadow:var(--sh-s)">${icon}</span><span style="font-size:15px;font-weight:700;line-height:20px">${text}</span></div>`;
  app().innerHTML = `<div class="screen full" style="gap:20px">
    <div class="hdr"><a class="cb" href="#/setup" aria-label="Back">${ic('back')}</a><span></span><span style="width:44px"></span></div>
    <div class="col" style="gap:4px"><span class="muted" style="font-size:14px;font-weight:700">Step 2 of 3</span><h1 class="title">Make each folder yours</h1>
      <p class="muted" style="font-size:16px;font-weight:500;line-height:23px;margin-top:4px">Decorate your month folders with pixel stickers. Try it: drag the cat.</p></div>
    <div style="display:flex;justify-content:center;padding:6px 0">
      <div class="card mcard demo" id="demo" style="position:relative;width:270px">
        <div class="between" style="align-items:flex-start"><div class="col" style="gap:2px"><span style="font-size:16px;font-weight:800">${monthName(k)}</span><span class="muted" style="font-size:12px;font-weight:600">Your first folder</span></div>
          <span class="stk-add pulse" aria-hidden="true">${ic('sticker', 18, 'var(--muted)')}</span></div>
        ${folder(colorFor(k), 150, '<span class="lbl">This month</span><span class="val num" style="color:var(--folder-lbl)">' + S.currency + '0</span>')}
        <div class="stk-layer">
          <span class="stk demo-move" data-demo style="left:30%;top:62%;--rot:-6deg">${stickerSVG('cat', 56)}</span>
          <span class="stk" data-demo style="left:78%;top:70%;--rot:8deg">${stickerSVG('tomato', 48)}</span>
          <span class="stk" data-demo style="left:66%;top:44%;--rot:-4deg">${stickerSVG('pineapple', 40)}</span>
        </div>
        <span class="demo-finger" aria-hidden="true"></span>
      </div>
    </div>
    <div class="col" style="gap:14px">
      ${tip(ic('sticker', 20), 'Tap the sticker button on any folder to add one')}
      ${tip(ic('drag', 20), 'Drag a sticker to move it around')}
      ${tip(ic('close', 18, 'var(--ink)', 2), 'Tap a sticker, then ✕ to remove it')}
    </div>
    <a class="btn" href="#/setup/garden" style="margin-top:auto">Next</a></div>`;
  const demo = $('#demo');
  demo.querySelectorAll('[data-demo]').forEach((el) => {
    let st = null;
    el.addEventListener('pointerdown', (ev) => {
      ev.preventDefault(); demo.classList.add('touched'); el.classList.remove('demo-move');
      st = demo.getBoundingClientRect(); el.setPointerCapture(ev.pointerId); el.classList.add('drag');
    });
    el.addEventListener('pointermove', (ev) => {
      if (!st) return;
      el.style.left = Math.min(96, Math.max(4, (ev.clientX - st.left) / st.width * 100)) + '%';
      el.style.top = Math.min(96, Math.max(4, (ev.clientY - st.top) / st.height * 100)) + '%';
    });
    const end = () => { st = null; el.classList.remove('drag'); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  });
});
route(/^\/setup\/garden$/, () => {
  const k = curKey(); const days = daysIn(k);
  const week = [['daisy', 'Mon'], ['tulip', 'Tue'], ['sunflower', 'Wed'], ['wilted', 'Thu'], ['daisy', 'Fri'], ['tulip', 'Sat'], ['sprout', 'Today']];
  const ladder = ['daisy', 'tulip', 'sunflower', 'lavender', 'golden'];
  const perDay = (p) => `${S.currency}${Math.round(p / 100 / days).toLocaleString('en-IN')}`;
  app().innerHTML = `<div class="screen full" style="gap:18px">
    <div class="hdr"><a class="cb" href="#/setup/stickers" aria-label="Back">${ic('back')}</a><span></span><span style="width:44px"></span></div>
    <div class="col" style="gap:4px"><span class="muted" style="font-size:14px;font-weight:700">Step 3 of 3</span><h1 class="title">Grow a money garden</h1>
      <p class="muted" style="font-size:16px;font-weight:500;line-height:23px;margin-top:4px">Every day you spend less than your daily limit, a pixel flower blooms. Go over and it wilts.</p></div>
    <div class="card garden col" style="padding:16px 10px 12px;gap:8px">
      <div class="ggrid ob-week">${week.map(([p, d], i) => `<div class="plot ${d === 'Today' ? 'today' : ''}" style="--i:${i}"><span class="pl">${plantSVG(p, 32)}</span><i class="soil"></i><b>${d}</b></div>`).join('')}</div>
      <p class="small muted" style="text-align:center;font-weight:700">Thursday went over the limit, so it wilted</p>
    </div>
    <div class="card col" style="padding:14px 16px;gap:10px"><b style="font-size:15px">Keep a streak going for rarer flowers</b>
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px">${ladder.map((p, i) => `<div class="col" style="align-items:center;gap:4px">${plantSVG(p, 28)}<span class="muted" style="font-size:11px;font-weight:700">${i === 4 ? '5+ days' : i + 1 + (i ? ' days' : ' day')}</span></div>`).join('')}</div></div>
    ${S.budget ? `<div class="card row" style="padding:14px 16px;gap:12px"><span class="tile" style="width:38px;height:38px;border-radius:12px;background:var(--gbg)">${ic('wallet', 18, 'var(--g)')}</span><span class="col" style="flex:1"><b style="font-size:15px">Your daily limit: ${perDay(S.budget)}</b><span class="emeta" style="white-space:normal">${money(S.budget)} budget ÷ ${days} days in ${monthName(k)}</span></span></div>`
      : `<label class="field"><span>Monthly budget (sets your daily limit)</span><div class="input">${ic('wallet', 20, 'var(--muted)')}<input id="obb" inputmode="numeric" placeholder="e.g. 25000"></div><b id="obper" class="small muted">Optional. You can set it later in the garden.</b></label>`}
    <div class="row small muted" style="gap:8px;font-weight:700"><span style="line-height:0;flex:none">${flower().replace('width="34" height="53"', 'width="16" height="25"')}</span>Tap the flower on Home to visit your garden anytime</div>
    <button class="btn" id="startgo" style="margin-top:auto">Start tracking</button></div>`;
  const inp = $('#obb');
  if (inp) inp.oninput = () => { const v = parseFloat(inp.value.replace(/[^\d.]/g, '')) || 0; const o = $('#obper'); o.textContent = v > 0 ? `That’s ${perDay(v * 100)} a day in ${monthName(k)}` : 'Optional. You can set it later in the garden.'; o.style.color = v > 0 ? 'var(--g)' : ''; };
  $('#startgo').onclick = async () => {
    if (inp) { const v = parseFloat(inp.value.replace(/[^\d.]/g, '')) || 0; if (v > 0) S.budget = Math.round(v * 100); }
    S.setupDone = true; await saveS(); unlocked = true; go('#/');
  };
});

/* ================= pixel garden ================= */
const PLANTS = {"daisy": [[".........", "..PP.PP..", ".PPPPPPP.", "PPPYYYPPP", "PPYYYYYPP", ".PPYYYPP.", ".PPPPPPP.", "..PP.PP..", "....G....", "..GGG.GG.", "...HGGG..", "....G...."], {"G": "#6CC072", "H": "#4E9F56", "P": "#F7A8C8", "Y": "#FFD45E"}], "tulip": [[".........", ".R..R..R.", ".RR.R.RR.", ".RRRRRRR.", ".RRrRrRR.", "..RRRRR..", "...RRR...", "....G....", ".GG.G....", "..GGG.GG.", "....GGH..", "....G...."], {"G": "#6CC072", "H": "#4E9F56", "R": "#EF5A5A", "r": "#C93D3D"}], "sunflower": [["..Y.Y.Y..", ".YYYYYYY.", "YYbbbbbYY", ".YbObObY.", "YYbbbbbYY", ".YYYYYYY.", "..Y.Y.Y..", "....G....", ".GGGG....", "...GG.GG.", "....GGGG.", "....G...."], {"G": "#6CC072", "H": "#4E9F56", "Y": "#FFC93C", "b": "#9A5B2E", "O": "#6B3A1E"}], "lavender": [["....L....", "...lLl...", "...LLL...", "...lLl...", "...LLL...", "...lLl...", "...LLL...", "....G....", "..G.G.G..", "...GGG...", "....G....", "....G...."], {"G": "#6CC072", "H": "#4E9F56", "L": "#A98BE8", "l": "#7E62C9"}], "golden": [["x...S...x", "...SSS...", "..SSoSS..", ".SSoWoSS.", "SSoWWWoSS", ".SSoWoSS.", "..SSoSS..", "x..SSS..x", "....G....", ".GGGG.GG.", "...GGGG..", "....G...."], {"G": "#6CC072", "H": "#4E9F56", "S": "#FFC21A", "o": "#FF9F1C", "W": "#FFF3B0", "x": "#FFB703"}], "sprout": [[".........", ".........", ".........", ".........", ".........", ".........", ".........", ".GG...GG.", "..GG.GG..", "...GGG...", "....G....", "....G...."], {"G": "#6CC072", "H": "#4E9F56"}], "bud": [[".........", ".........", ".........", ".........", "....p....", "...pPp...", "...pPp...", "....G....", "..G.G....", "..GGG.G..", "....GGG..", "....G...."], {"G": "#6CC072", "H": "#4E9F56", "p": "#E58AB0", "P": "#F7B6CF"}], "wilted": [[".........", ".........", ".........", ".....ww..", "....wwww.", "....wWww.", ".....ww..", "....d....", "....d....", "...dd....", "....d....", "....d...."], {"w": "#B9A58C", "W": "#8E7B63", "d": "#9A8F6A"}], "seed": [[".........", ".........", ".........", ".........", ".........", ".........", ".........", ".........", ".........", ".........", "....b....", "...bbb..."], {"b": "#8A6A48"}], "none": [[".........", ".........", ".........", ".........", ".........", ".........", ".........", ".........", ".........", ".........", ".........", "........."], {}]};
function plantSVG(kind, w) {
  const [rows, col] = PLANTS[kind]; const W = rows[0].length, H = rows.length;
  let r = ''; rows.forEach((row, y) => [...row].forEach((ch, x) => { if (col[ch]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${col[ch]}"/>`; }));
  return `<svg width="${w}" height="${Math.round(w * H / W)}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
const plantFor = (n) => n <= 1 ? 'daisy' : n === 2 ? 'tulip' : n === 3 ? 'sunflower' : n === 4 ? 'lavender' : 'golden';
const PLANT_NAME = { daisy: 'Daisy', tulip: 'Tulip', sunflower: 'Sunflower', lavender: 'Lavender', golden: 'Golden bloom' };
const daysIn = (k) => new Date(+k.slice(0, 4), +k.slice(5, 7), 0).getDate();
const dailyLimit = (k) => S.budget ? Math.round(S.budget / daysIn(k)) : 0;
const isoDay = (dt) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
// Every day from the first entry to today: state + streak
function gardenDays() {
  const out = {}, logged = {};
  E.forEach((e) => { logged[e.date] = true; if (e.type === 'out') out[e.date] = (out[e.date] || 0) + e.amount; });
  const res = {}; const t = todayStr();
  const first = E.length ? E.reduce((m, e) => e.date < m ? e.date : m, t) : t;
  let streak = 0; const d = parseD(first);
  for (let i = 0; i < 4000; i++) {
    const day = isoDay(d); if (day > t) break;
    const lim = dailyLimit(mkey(day)); const spent = out[day] || 0;
    let st;
    if (day === t) st = spent > lim ? 'wilt' : 'today';
    else if (!logged[day]) { st = 'seed'; streak = 0; }
    else if (spent <= lim) { streak++; st = 'bloom'; }
    else { st = 'wilt'; streak = 0; }
    res[day] = { st, streak: st === 'bloom' ? streak : (st === 'today' ? streak : 0), spent, lim };
    d.setDate(d.getDate() + 1);
  }
  return res;
}
const plantKind = (g) => !g ? 'none' : g.st === 'bloom' ? plantFor(g.streak) : g.st === 'wilt' ? 'wilted' : g.st === 'seed' ? 'seed' : g.st === 'today' ? 'sprout' : 'none';
let GM = null;
route(/^\/garden(?:\/(\d{4}-\d{2}))?$/, (km) => {
  if (!S.budget) return gardenSetup();
  const G = gardenDays(); const cur = curKey(); const k = km || GM || cur; GM = k;
  const keys = [...new Set([...monthKeys()])].sort().slice(-6);
  if (!keys.includes(k)) keys.push(k);
  const dim = daysIn(k); const lim = dailyLimit(k); const t = todayStr();
  const offset = (new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1).getDay() + 6) % 7;
  let cells = '', blooms = 0, wilts = 0, seeds = 0, best = 0, run = 0;
  for (let d = 1; d <= dim; d++) {
    const day = `${k}-${pad(d)}`; const g = G[day]; const kind = plantKind(g); const isT = day === t;
    if (g?.st === 'bloom') { blooms++; run = g.streak; best = Math.max(best, run); } else if (g) run = 0;
    if (g?.st === 'wilt') wilts++; if (g?.st === 'seed') seeds++;
    const label = !g ? 'not yet' : g.st === 'bloom' ? `${PLANT_NAME[kind]}, ${g.streak}-day streak` : g.st === 'wilt' ? 'wilted, over the daily limit' : g.st === 'seed' ? 'seed, nothing logged' : 'growing today';
    cells += `<button class="plot ${isT ? 'today' : ''}" ${g ? `data-day="${day}"` : 'disabled'} aria-label="${d}: ${label}"><span class="pl">${plantSVG(kind, 32)}</span><i class="soil"></i><b class="num">${d}</b></button>`;
  }
  const g0 = G[t]; const curM = k === cur;
  const todayCard = curM && g0 ? `<button class="card row gtoday" data-day="${t}"><span class="gpot">${plantSVG(g0.st === 'wilt' ? 'wilted' : 'sprout', 32)}<i class="soil" style="width:36px"></i></span>
      <span class="col" style="flex:1;gap:6px;min-width:0"><span class="between"><b style="font-size:15px">${g0.st === 'wilt' ? 'Today wilted' : 'Today’s sprout'}</b><span class="num small muted" style="font-weight:700">${money(g0.spent)} of ${money(lim)}</span></span>
      <span class="bar"><i style="width:${Math.min(100, g0.spent / Math.max(1, lim) * 100)}%;background:var(--${g0.st === 'wilt' ? 'r' : 'g'})"></i></span>
      <span class="small muted" style="line-height:18px">${g0.st === 'wilt' ? `You’re ${money(g0.spent - lim)} over today. Tomorrow is a fresh plot.` : `Stay under ${money(lim)} today and a ${PLANT_NAME[plantFor(g0.streak + 1)].toLowerCase()} blooms tonight.`}</span></span></button>` : '';
  const tile = (v, l, c = '') => `<div class="card col" style="padding:14px;gap:2px"><span class="num" style="font-size:22px;font-weight:800;${c}">${v}</span><span class="muted" style="font-size:12px;font-weight:600;line-height:16px">${l}</span></div>`;
  const tiles = curM ? tile(blooms, blooms === 1 ? 'Flower so far' : 'Flowers so far') + tile(g0 ? g0.streak : 0, 'Day streak') + tile(dim - new Date().getDate(), 'Days to grow')
    : tile(blooms, 'Flowers bloomed') + tile(wilts, 'Days wilted', wilts ? 'color:var(--r)' : '') + tile(best + (best === 1 ? ' day' : ' days'), 'Best streak');
  const legend = `<div class="card col" style="padding:16px 18px;gap:14px"><div class="col" style="gap:4px"><h2 class="h2">How your garden grows</h2><p class="muted" style="font-size:14px;font-weight:500;line-height:20px">Spend less than your daily limit and a flower blooms. The longer your streak, the rarer the flower.</p></div>
    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px">${['daisy', 'tulip', 'sunflower', 'lavender', 'golden'].map((p, i) => `<div class="col" style="align-items:center;gap:4px">${plantSVG(p, 30)}<span class="muted" style="font-size:11px;font-weight:700">${i === 4 ? '5+ days' : i + 1 + (i ? ' days' : ' day')}</span></div>`).join('')}</div>
    <div class="row" style="gap:16px;flex-wrap:wrap"><span class="row" style="gap:8px;font-size:13px;font-weight:700">${plantSVG('wilted', 20)}Wilted: over the limit</span><span class="row" style="gap:8px;font-size:13px;font-weight:700">${plantSVG('seed', 20)}Seed: nothing logged</span></div></div>`;
  app().innerHTML = `<div class="screen">${hdr('Your garden', '#/', `<button class="cb" id="gset" aria-label="Daily limit settings">${ic('setting')}</button>`)}
    <div class="hscroll" id="gmon">${keys.map((x) => `<button class="chip ${x === k ? 'on' : ''}" data-k="${x}">${shortMonth(x)}</button>`).join('')}</div>
    ${todayCard}
    <div class="card col garden" style="padding:16px 12px 14px;gap:12px"><div class="between" style="padding:0 6px"><h2 class="h2">${monthName(k)}</h2><span class="small muted" style="font-weight:700">Limit ${money(lim)} a day</span></div>
      <div class="ggrid">${'MTWTFSS'.split('').map((d) => `<span class="gh">${d}</span>`).join('')}${'<span></span>'.repeat(offset)}${cells}</div></div>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">${tiles}</div>
    ${legend}</div>`;
  $('#gmon').onclick = (ev) => { const b = ev.target.closest('[data-k]'); if (b) go('#/garden/' + b.dataset.k); };
  app().querySelectorAll('[data-day]').forEach((b) => b.onclick = () => gardenDaySheet(b.dataset.day, G[b.dataset.day]));
  $('#gset').onclick = () => amountSheet('Monthly budget', S.budget, async (v) => { S.budget = v; await saveS(); render(); });
  const sel = $('#gmon .chip.on'); sel && sel.scrollIntoView({ inline: 'center', block: 'nearest' });
});
function gardenDaySheet(day, g) {
  const kind = plantKind(g); const list = E.filter((e) => e.date === day).sort(byDateDesc);
  const title = g.st === 'bloom' ? `${PLANT_NAME[kind]} bloomed` : g.st === 'wilt' ? 'This one wilted' : g.st === 'seed' ? 'Just a seed' : 'Growing today';
  const sub = g.st === 'bloom' ? `${g.streak}-day streak` : g.st === 'wilt' ? `${money(g.spent - g.lim)} over the limit` : g.st === 'seed' ? 'Nothing was logged this day' : `${money(Math.max(0, g.lim - g.spent))} left today`;
  const col = g.st === 'wilt' ? 'r' : 'g';
  sheet(`<div class="row" style="gap:16px;align-items:flex-start"><span class="gpot big">${plantSVG(kind === 'none' ? 'seed' : kind, 48)}<i class="soil" style="width:54px;height:7px"></i></span>
      <div class="col" style="flex:1;gap:4px;min-width:0"><span class="small muted" style="font-size:14px;font-weight:700">${longDate(day).replace(/ \d{4}$/, '')}</span><h2 style="font-size:22px;font-weight:800">${title}</h2><span class="row" style="gap:6px;font-size:14px;font-weight:700;color:var(--${g.st === 'seed' ? 'muted' : col})">${sub}</span></div>
      <button class="cb sm" data-close aria-label="Close">${ic('close', 16, 'var(--ink)', 2)}</button></div>
    ${g.st !== 'seed' ? `<div class="col" style="gap:8px"><div class="between" style="font-size:14px;font-weight:700"><span>Spent</span><span class="num">${money(g.spent)} <span class="muted" style="font-weight:600">of ${money(g.lim)}</span></span></div><span class="bar" style="height:8px"><i style="width:${Math.min(100, g.spent / Math.max(1, g.lim) * 100)}%;background:var(--${col})"></i></span></div>` : ''}
    ${list.length ? `<div style="background:var(--soft);border-radius:18px;padding:2px 14px">${list.slice(0, 6).map((e) => entryRow(e)).join('')}</div>${list.length > 6 ? `<p class="small muted" style="text-align:center">+${list.length - 6} more</p>` : ''}` : `<a class="btn soft" href="#/add?date=${day}">${ic('add', 18, 'var(--ink)', 2)}Add an entry for this day</a>`}
    ${list.length ? `<a class="btn soft" href="#/month/${mkey(day)}">See ${monthName(mkey(day))}</a>` : ''}`);
}
function gardenSetup() {
  const soil = ['seed', 'sprout', 'daisy', 'tulip', 'sunflower'].map((p) => `<span class="col" style="align-items:center">${plantSVG(p, 34)}<i class="soil" style="width:38px;height:7px"></i></span>`).join('');
  app().innerHTML = `<div class="screen full" style="gap:22px">${hdr('', '#/')}
    <div class="card garden row" style="padding:26px 16px 18px;justify-content:space-around;align-items:flex-end">${soil}</div>
    <div class="col" style="gap:8px"><h1 style="font-size:28px;font-weight:800;letter-spacing:-.4px;line-height:34px">Grow a garden with your money habits</h1>
      <p class="muted" style="font-size:16px;font-weight:500;line-height:23px">Every day you spend less than your daily limit, a flower blooms. Keep a streak going and rarer flowers appear. Go over and it wilts.</p></div>
    <label class="field"><span>Monthly spending budget</span><div class="input">${ic('wallet', 20, 'var(--muted)')}<input id="gb" inputmode="numeric" placeholder="e.g. 25000"></div><b id="gper" class="small" style="color:var(--g)"></b></label>
    <button class="btn" id="gplant" style="margin-top:auto" disabled>Plant my garden</button></div>`;
  const k = curKey(); const inp = $('#gb');
  inp.oninput = () => { const v = parseFloat(inp.value.replace(/[^\d.]/g, '')) || 0; $('#gplant').disabled = !(v > 0); $('#gper').textContent = v > 0 ? `That’s ${S.currency}${Math.round(v / daysIn(k)).toLocaleString('en-IN')} a day in ${monthName(k)}` : ''; };
  $('#gplant').onclick = async () => { const v = parseFloat(inp.value.replace(/[^\d.]/g, '')) || 0; if (!(v > 0)) return; S.budget = Math.round(v * 100); await saveS(); render(); toast('Garden planted', 'Stay under your daily limit to grow flowers'); };
  setTimeout(() => inp.focus(), 80);
}

/* ================= lock ================= */
async function hashPin(p) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mf:' + p)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
function keypadHTML(id) { return `<div id="${id}" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((k) => k === '' ? '<span></span>' : `<button type="button" class="key" data-k="${k}" aria-label="${k === 'del' ? 'Delete' : k}">${k === 'del' ? ic('del', 26) : k}</button>`).join('')}</div>`; }
function renderLock() {
  let pin = '';
  app().innerHTML = `<div class="screen full" style="align-items:center;text-align:center;gap:18px">
    <div class="col" style="flex:1;align-items:center;justify-content:center;gap:18px"><span class="ic-circle" style="width:88px;height:88px;border-radius:28px">${ic('lock', 36)}</span>
    <h1 style="font-size:26px;font-weight:800">Enter your PIN</h1><div class="pin" id="dots">${'<i></i>'.repeat(4)}</div></div>
    <div style="width:100%;max-width:320px">${keypadHTML('kp')}</div></div>`;
  const dots = () => $('#dots').innerHTML = [0, 1, 2, 3].map((i) => `<i class="${i < pin.length ? 'on' : ''}"></i>`).join('');
  $('#kp').onclick = async (ev) => {
    const k = ev.target.closest('[data-k]')?.dataset.k; if (!k) return;
    pin = k === 'del' ? pin.slice(0, -1) : (pin + k).slice(0, 4); dots();
    if (pin.length === 4) { if (await hashPin(pin) === S.lockHash) { unlocked = true; render(); } else { $('#dots').classList.add('shake'); setTimeout(() => { pin = ''; dots(); $('#dots').classList.remove('shake'); }, 350); } }
  };
}

/* ================= home ================= */
function monthCard(k) {
  const st = monthStats(k); const cur = k === curKey();
  let lbl, val, col;
  if (!st.n) { lbl = cur ? 'This month' : 'Empty'; val = money(0); col = 'var(--folder-lbl)'; }
  else if (st.net >= 0) { lbl = 'Saved'; val = money(st.net, '+'); col = 'var(--gd)'; }
  else { lbl = 'Overspent'; val = money(-st.net, '−'); col = 'var(--rd)'; }
  return { st, lbl, val, col };
}
function hookFlower() { const f = $('.flower'); if (f) f.onclick = () => { f.classList.remove('hop'); void f.offsetWidth; f.classList.add('hop'); setTimeout(() => go('#/garden'), 280); }; }
function renderHome() {
  const keys = monthKeys(); const yr = String(new Date().getFullYear());
  let ti = 0, to = 0; for (const e of E) if (e.date.startsWith(yr)) e.type === 'in' ? (ti += e.amount) : (to += e.amount);
  const now = new Date();
  const top = `<div class="between" style="align-items:flex-end"><div class="col" style="gap:2px"><span class="muted" style="font-size:14px;font-weight:600">${now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}</span><h1 class="title">Hi, ${esc(S.name || 'there')}</h1></div><button class="flower" aria-label="Open your garden">${flower()}</button></div>`;
  if (!E.length) {
    app().innerHTML = `<div class="screen" style="min-height:100dvh">${top}<a class="search" href="#/search">${ic('search', 18, 'var(--muted)')}<span>Search entries</span></a>
      <div class="empty" style="flex:1;justify-content:center"><div style="width:180px" aria-hidden="true">${folder('stone', 130, `<span class="lbl" style="font-size:12px">${monthName(curKey())}</span>`, '44%', 18)}</div>
      <h2 style="font-size:22px;font-weight:800">No months yet</h2><p>Add your first entry and ${monthName(curKey())} gets its own folder. Every new month starts one automatically.</p>
      <div class="row" style="gap:10px"><a class="btn auto" href="#/add">Add first entry</a><a class="btn auto light" href="#/settings">Import CSV</a></div></div></div>${tabbar('home')}`;
    hookFlower(); return;
  }
  const grid = S.view !== 'list';
  const toggle = `<div class="row" style="gap:4px">${['list', 'grid'].map((v) => `<button class="cb" data-view="${v}" aria-label="${v} view" aria-pressed="${(v === 'grid') === grid}" style="width:40px;height:40px;border-radius:12px;${(v === 'grid') === grid ? '' : 'background:transparent;box-shadow:none'}">${ic(v, 18, (v === 'grid') === grid ? 'var(--ink)' : 'var(--muted)')}</button>`).join('')}</div>`;
  const cards = keys.map((k) => {
    const { st, lbl, val, col } = monthCard(k);
    if (grid) return `<a class="card mcard" href="#/month/${k}" style="position:relative"><div class="between" style="align-items:flex-start"><div class="col" style="gap:2px;min-width:0"><span style="font-size:16px;font-weight:800">${monthName(k)}</span><span class="muted" style="font-size:12px;font-weight:600">${st.n ? st.n + (st.n === 1 ? ' entry' : ' entries') : 'No entries yet'}</span></div><button class="stk-add" data-addstk="${k}" aria-label="Add a sticker to ${monthName(k)}">${ic('sticker', 18, 'var(--muted)')}</button></div>${folder(colorFor(k), 100, `<span class="lbl">${lbl}</span><span class="val num" style="color:${col}">${val}</span>`)}${stickerLayer(k)}</a>`;
    const [f, b] = PASTEL[colorFor(k)];
    return `<a class="erow" href="#/month/${k}"><span aria-hidden="true" style="position:relative;width:46px;height:40px;flex:none"><span style="position:absolute;top:0;left:0;width:20px;height:10px;border-radius:4px 5px 0 0;background:${b}"></span><span style="position:absolute;top:5px;left:0;right:0;bottom:0;border-radius:0 8px 8px 8px;background:${b}"></span><span style="position:absolute;top:12px;left:0;right:0;bottom:0;border-radius:0 8px 8px 8px;background:${f}"></span></span><span class="col" style="flex:1;min-width:0"><span class="row" style="gap:6px"><span style="font-size:16px;font-weight:800">${monthName(k)}</span><span class="row" style="gap:2px" aria-hidden="true">${(ST[k] || []).slice(0, 4).map((s) => stickerSVG(s.kind, 16)).join('')}</span></span><span class="emeta">${st.n ? st.n + (st.n === 1 ? ' entry' : ' entries') : 'No entries yet'}</span></span><span class="col" style="align-items:flex-end"><span class="amt num" style="color:${col}">${val}</span><span class="emeta" style="font-size:12px">${lbl}</span></span>${ic('right', 16, 'var(--faint)')}</a>`;
  }).join('');
  app().innerHTML = `<div class="screen">${top}
    <a class="search" href="#/search">${ic('search', 18, 'var(--muted)')}<span>Search entries</span></a>
    <div class="between"><span class="muted" style="font-size:15px;font-weight:600">${keys.length} folders · newest first</span>${toggle}</div>
    <div class="card pad col" style="gap:10px"><div class="between"><span class="small muted" style="font-weight:700">${ti - to >= 0 ? 'Saved' : 'Overspent'} in ${yr}</span></div>
      <span class="num" style="font-size:28px;font-weight:800;letter-spacing:-.4px">${money(Math.abs(ti - to), '')}</span>
      <div class="row" style="gap:18px;font-size:14px;font-weight:700"><span class="row" style="gap:6px"><span class="dot" style="background:var(--gbg)">${ic('down', 13, 'var(--g)', 2)}</span><span class="num in-c">${money(ti, '+')}</span></span><span class="row" style="gap:6px"><span class="dot" style="background:var(--rbg)">${ic('up', 13, 'var(--r)', 2)}</span><span class="num out-c">${money(to, '−')}</span></span></div></div>
    ${grid ? `<div class="grid2">${cards}</div>` : `<div class="card" style="padding:2px 16px">${cards}</div>`}
  </div>${tabbar('home')}`;
  app().querySelectorAll('[data-view]').forEach((b) => b.onclick = () => { S.view = b.dataset.view; saveS(); renderHome(); });
  hookFlower(); hookStickers();
}

/* ================= month ================= */
const MF = { type: 'all', cats: new Set(), sort: 'new' };
function entryRow(e, showDate) {
  const c = cat(e.catId);
  return `<a class="erow" href="#/entry/${e.id}"><span class="tile ${e.type === 'in' ? 'in' : ''}">${ic(c.icon, 20, e.type === 'in' ? 'var(--g)' : 'var(--ink)')}</span><span class="col" style="flex:1;min-width:0;gap:1px"><span class="ename">${esc(entryName(e))}</span><span class="emeta">${esc(e.note ? c.name : (e.type === 'in' ? 'Money in' : 'Money out'))}${showDate ? ' · ' + dayLabel(e.date) : ''}</span></span><span class="amt num ${e.type === 'in' ? 'in-c' : 'out-c'}">${signed(e)}</span></a>`;
}
function dayGroups(list) {
  const groups = {}; list.forEach((e) => (groups[e.date] ||= []).push(e));
  return Object.keys(groups).sort().reverse().map((d) => {
    const net = groups[d].reduce((s, e) => s + (e.type === 'in' ? e.amount : -e.amount), 0);
    return `<div class="col" style="gap:8px"><div class="between" style="padding:0 4px;font-size:13px;font-weight:700;color:var(--muted)"><span>${dayLabel(d)}</span><span class="num">${money(net, net >= 0 ? '+' : '−')}</span></div><div class="card" style="padding:2px 16px">${groups[d].map((e) => entryRow(e)).join('')}</div></div>`;
  }).join('');
}
route(/^\/month\/(\d{4}-\d{2})$/, (k) => {
  const st = monthStats(k); const { lbl, val, col } = monthCard(k);
  let list = E.filter((e) => mkey(e.date) === k);
  if (MF.type !== 'all') list = list.filter((e) => e.type === MF.type);
  if (MF.cats.size) list = list.filter((e) => MF.cats.has(e.catId));
  const filtered = MF.type !== 'all' || MF.cats.size;
  const heroStk = (ST[k] || []).map((s) => `<span class="stk static" style="left:${(62 + s.x * 0.3).toFixed(1)}%;top:${(30 + s.y * 0.55).toFixed(1)}%;--rot:${s.r}deg">${stickerSVG(s.kind, 44)}</span>`).join('');
  const hero = folder(colorFor(k), 150, `<span class="lbl" style="font-size:13px">${st.n ? (lbl === 'Saved' ? 'Saved this month' : lbl === 'Overspent' ? 'Overspent this month' : lbl) : 'Nothing yet this month'}</span><span class="num" style="font-size:30px;font-weight:800;letter-spacing:-.4px;color:${col}">${val}</span>`, '34%', 20);
  const io = (l, a, t) => `<div class="card col" style="padding:14px 16px;gap:6px"><span class="row small muted" style="gap:6px;font-weight:700"><span class="dot" style="background:var(--${t === 'in' ? 'gbg' : 'rbg'})">${ic(t === 'in' ? 'down' : 'up', 13, t === 'in' ? 'var(--g)' : 'var(--r)', 2)}</span>${l}</span><span class="num ${t}-c" style="font-size:20px;font-weight:800">${money(a, t === 'in' ? '+' : '−')}</span></div>`;
  let body;
  if (!st.n) body = `<div class="empty"><span class="ic-circle">${ic('note', 28, 'var(--muted)')}</span><h2 style="font-size:20px;font-weight:800">No entries in ${monthName(k)}</h2><p>Add what you spend or receive. It takes about five seconds.</p><a class="btn auto" href="#/add?date=${k === curKey() ? todayStr() : k + '-01'}">Add entry</a></div>`;
  else if (!list.length) body = `<div class="empty"><span class="ic-circle">${ic('filter', 26, 'var(--muted)')}</span><h2 style="font-size:18px;font-weight:800">Nothing matches this filter</h2><button class="btn auto soft" id="reset">Clear filter</button></div>`;
  else body = MF.sort === 'big' ? `<div class="card" style="padding:2px 16px">${[...list].sort((a, b) => b.amount - a.amount).map((e) => entryRow(e, true)).join('')}</div>` : dayGroups(list.sort(byDateDesc));
  app().innerHTML = `<div class="screen">${hdr(monthName(k, true), '#/', `<button class="cb" id="mmore" aria-label="More options">${ic('more', 20, 'var(--ink)')}</button>`)}
    <div style="position:relative">${hero}<div class="stk-layer" aria-hidden="true">${heroStk}</div></div><div class="grid2">${io('Money in', st.i, 'in')}${io('Money out', st.o, 'out')}</div>
    ${st.n ? `<div class="row" style="gap:8px">${['all', 'in', 'out'].map((t) => `<button class="chip ${MF.type === t ? 'on' : ''}" data-t="${t}">${t === 'all' ? 'All' : t === 'in' ? 'In' : 'Out'}</button>`).join('')}<span style="flex:1"></span><button class="cb" id="filt" aria-label="Filter" style="${MF.cats.size || MF.sort === 'big' ? 'background:var(--ink)' : ''}">${ic('filter', 18, MF.cats.size || MF.sort === 'big' ? 'var(--on-ink)' : 'var(--ink)')}</button></div>` : ''}
    ${body}</div>${tabbar('home')}`;
  app().querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { MF.type = b.dataset.t; render(); });
  const rs = $('#reset'); if (rs) rs.onclick = () => { MF.type = 'all'; MF.cats.clear(); render(); };
  const fb = $('#filt'); if (fb) fb.onclick = () => filterSheet(k);
  $('#mmore').onclick = () => sheet(`${sheetHead(monthName(k, true))}<div class="card" style="padding:0 16px;box-shadow:none;background:var(--soft)">
      <button class="srow" id="mexp"><span class="tile" style="background:var(--card)">${ic('export', 18)}</span><span style="flex:1;font-weight:700">Export this month (CSV)</span></button>
      <a class="srow" href="#/add?date=${k === curKey() ? todayStr() : k + '-01'}"><span class="tile" style="background:var(--card)">${ic('add', 18)}</span><span style="flex:1;font-weight:700">Add entry to this month</span></a><button class="srow" id="mstk"><span class="tile" style="background:var(--card)">${ic('sticker', 18)}</span><span style="flex:1;font-weight:700">Add a sticker to this folder</span><span class="row" style="gap:2px">${(ST[k] || []).slice(0, 3).map((s) => stickerSVG(s.kind, 18)).join('')}</span></button></div>`, (sh) => { $('#mstk', sh).onclick = () => addStickerSheet(k, () => go('#/')); $('#mexp', sh).onclick = () => { closeSheet(); exportCSV(E.filter((e) => mkey(e.date) === k), `entries-${k}.csv`); }; });
});
function filterSheet(k) {
  const used = new Set(E.filter((e) => mkey(e.date) === k).map((e) => e.catId));
  const cs = C.filter((c) => used.has(c.id));
  sheet(`${sheetHead('Filter entries')}
    <div class="col" style="gap:10px"><span class="small muted" style="font-weight:700">Categories used this month</span><div class="chips" id="fc">${cs.map((c) => `<button class="chip ${MF.cats.has(c.id) ? 'on' : ''}" data-c="${c.id}">${ic(c.icon, 16)}${esc(c.name)}</button>`).join('')}</div></div>
    <div class="col" style="gap:10px"><span class="small muted" style="font-weight:700">Sort by</span><div class="chips" id="fs">${[['new', 'Newest'], ['big', 'Biggest amount']].map(([v, l]) => `<button class="chip ${MF.sort === v ? 'on' : ''}" data-s="${v}">${l}</button>`).join('')}</div></div>
    <div class="row" style="gap:10px"><button class="btn soft auto" id="fr">Reset</button><button class="btn" id="fa">Show entries</button></div>`, (sh) => {
    $('#fc', sh).onclick = (ev) => { const b = ev.target.closest('[data-c]'); if (!b) return; const id = b.dataset.c; MF.cats.has(id) ? MF.cats.delete(id) : MF.cats.add(id); b.classList.toggle('on'); };
    $('#fs', sh).onclick = (ev) => { const b = ev.target.closest('[data-s]'); if (!b) return; MF.sort = b.dataset.s; sh.querySelectorAll('[data-s]').forEach((x) => x.classList.toggle('on', x === b)); };
    $('#fr', sh).onclick = () => { MF.cats.clear(); MF.sort = 'new'; MF.type = 'all'; render(); };
    $('#fa', sh).onclick = () => render();
  });
}

/* ================= add / edit ================= */
route(/^\/add(?:\?(.*))?$/, (qs) => {
  const q = new URLSearchParams(qs || ''); const editing = q.get('id') ? E.find((e) => e.id === q.get('id')) : null;
  const A = editing ? { type: editing.type, amt: String(editing.amount / 100), catId: editing.catId, note: editing.note, date: editing.date } : { type: 'out', amt: '0', catId: null, note: '', date: q.get('date') || todayStr() };
  const fmt = (v) => { const [i, d] = v.split('.'); const n = Number(i || '0').toLocaleString('en-IN'); return d !== undefined ? n + '.' + d : n; };
  app().innerHTML = `<div class="screen full" style="gap:14px">
    <div class="hdr"><a class="cb" href="${editing ? '#/entry/' + editing.id : '#/'}" aria-label="Close">${ic('close', 20, 'var(--ink)', 1.8)}</a><h1>${editing ? 'Edit entry' : 'New entry'}</h1><span style="width:44px"></span></div>
    <div class="seg" role="group" aria-label="Entry type"><button id="tout" class="out">${ic('up', 16, 'currentColor', 2)}Money out</button><button id="tin" class="in">${ic('down', 16, 'currentColor', 2)}Money in</button></div>
    <div class="col" style="align-items:center;gap:2px;padding:4px 0"><span id="amt" class="num" style="font-size:54px;font-weight:800;letter-spacing:-1.4px;line-height:64px"></span><span id="hint" class="muted" style="font-size:14px;font-weight:600"></span></div>
    <div class="hscroll" id="cats" role="group" aria-label="Category"></div>
    <div class="row" style="gap:10px">
      <label class="input" style="flex:1;height:52px;padding:0 14px">${ic('note', 18, 'var(--muted)')}<input id="note" placeholder="Where or what? (optional)" value="${esc(A.note)}" maxlength="60" aria-label="Note" enterkeyhint="done"></label>
      <label class="input" style="height:52px;padding:0 14px;position:relative">${ic('calendar', 18, 'var(--muted)')}<span id="dlabel" style="font-size:15px;font-weight:700;white-space:nowrap"></span><input id="date" type="date" max="${todayStr()}" value="${A.date}" aria-label="Date" style="position:absolute;inset:0;opacity:0"></label>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:auto" id="kp">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => `<button type="button" class="key" data-k="${k}" aria-label="${k === 'del' ? 'Delete' : k === '.' ? 'Decimal point' : k}">${k === 'del' ? ic('del', 26) : k}</button>`).join('')}</div>
    <button class="btn" id="save"></button>
    ${editing ? '' : ''}</div>`;
  const upd = () => {
    const out = A.type === 'out'; const empty = !(parseFloat(A.amt) > 0);
    $('#tout').classList.toggle('on', out); $('#tin').classList.toggle('on', !out);
    $('#amt').textContent = empty ? S.currency + '0' : (out ? '−' : '+') + S.currency + fmt(A.amt);
    $('#amt').style.color = empty ? 'var(--faint2)' : out ? 'var(--r)' : 'var(--g)';
    const c = A.catId && cat(A.catId);
    $('#hint').textContent = empty ? 'Type an amount' : c ? (out ? 'Spent on ' : 'Received as ') + c.name.toLowerCase() : 'Now pick a category';
    const ready = !empty && !!c; $('#save').disabled = !ready;
    $('#save').textContent = ready ? (editing ? 'Save changes' : 'Save ' + $('#amt').textContent) : 'Save';
    $('#dlabel').textContent = dayLabel(A.date).replace(/^(\w{3}), /, '');
    $('#cats').innerHTML = catsOf(A.type).map((c) => `<button class="chip ${c.id === A.catId ? 'on' : ''}" data-c="${c.id}">${ic(c.icon, 16)}${esc(c.name)}</button>`).join('') + `<button class="chip" id="allcats">${ic('grid', 16)}All</button>`;
  };
  $('#tout').onclick = () => { if (A.type !== 'out') { A.type = 'out'; A.catId = null; upd(); } };
  $('#tin').onclick = () => { if (A.type !== 'in') { A.type = 'in'; A.catId = null; upd(); } };
  $('#cats').onclick = (ev) => {
    if (ev.target.closest('#allcats')) return catSheet(A.type, A.catId, (id) => { A.catId = id; upd(); });
    const b = ev.target.closest('[data-c]'); if (b) { A.catId = b.dataset.c; upd(); }
  };
  $('#note').oninput = (ev) => { A.note = ev.target.value; };
  $('#date').onchange = (ev) => { if (ev.target.value) { A.date = ev.target.value > todayStr() ? todayStr() : ev.target.value; upd(); } };
  $('#kp').onclick = (ev) => {
    const k = ev.target.closest('[data-k]')?.dataset.k; if (!k) return; let a = A.amt;
    if (k === 'del') a = a.length > 1 ? a.slice(0, -1) : '0';
    else if (k === '.') { if (!a.includes('.')) a += '.'; }
    else { if (a.includes('.') && a.split('.')[1].length >= 2) return; if (a.replace('.', '').length >= 9) return; a = a === '0' ? k : a + k; }
    A.amt = a; upd();
  };
  $('#save').onclick = async () => {
    const amount = Math.round(parseFloat(A.amt) * 100); if (!(amount > 0) || !A.catId) return;
    if (editing) {
      const before = { ...editing }; Object.assign(editing, { type: A.type, amount, catId: A.catId, note: A.note.trim(), date: A.date });
      await DB.put('entries', editing); go('#/entry/' + editing.id);
      toast('Changes saved', `${signed(editing)} · ${cat(editing.catId).name}`, async () => { Object.assign(editing, before); await DB.put('entries', editing); });
    } else {
      const e = { id: uid(), type: A.type, amount, catId: A.catId, note: A.note.trim(), date: A.date, createdAt: new Date().toISOString() };
      E.push(e); await DB.put('entries', e); go('#/month/' + mkey(e.date));
      toast('Entry saved', `${signed(e)} · ${cat(e.catId).name} · ${dayLabel(e.date)}`, async () => { E = E.filter((x) => x.id !== e.id); await DB.del('entries', e.id); });
    }
  };
  upd();
});
function catSheet(type, current, onPick) {
  const tiles = () => catsOf(type).map((c) => `<button class="cattile ${c.id === current ? 'on' : ''}" data-c="${c.id}"><i>${ic(c.icon, 24, c.id === current ? 'var(--on-ink)' : 'var(--ink)')}</i><b>${esc(c.name)}</b></button>`).join('');
  sheet(`${sheetHead('Choose a category')}<label class="search" style="height:44px">${ic('search', 18, 'var(--muted)')}<input id="cq" type="search" placeholder="Search categories" aria-label="Search categories"></label>
    <div id="ct" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));row-gap:18px;column-gap:8px">${tiles()}</div>
    <button class="btn soft" id="newcat">${ic('add', 18, 'var(--ink)', 2)}New category</button>`, (sh) => {
    $('#ct', sh).onclick = (ev) => { const b = ev.target.closest('[data-c]'); if (b) { closeSheet(); onPick(b.dataset.c); } };
    $('#cq', sh).oninput = (ev) => { const q = ev.target.value.toLowerCase(); sh.querySelectorAll('[data-c]').forEach((b) => { b.style.display = cat(b.dataset.c).name.toLowerCase().includes(q) ? '' : 'none'; }); };
    $('#newcat', sh).onclick = () => editCatSheet(null, type, (id) => onPick(id));
  });
}

/* ================= entry detail ================= */
route(/^\/entry\/([\w]+)$/, (id) => {
  const e = E.find((x) => x.id === id); if (!e) return go('#/');
  const c = cat(e.catId);
  const dr = (i, l, v) => `<div class="srow" style="min-height:52px">${ic(i, 20, 'var(--muted)')}<span class="muted" style="font-size:15px;font-weight:600">${l}</span><span style="margin-left:auto;font-size:15px;font-weight:700;text-align:right">${v}</span></div>`;
  app().innerHTML = `<div class="screen full" style="gap:20px">${hdr('Entry', '#/month/' + mkey(e.date), `<a class="cb" href="#/add?id=${e.id}" aria-label="Edit entry">${ic('edit')}</a>`)}
    <div class="col" style="align-items:center;gap:10px;padding:14px 0 4px"><span class="ic-circle" style="border-radius:22px">${ic(c.icon, 28)}</span><span style="font-size:17px;font-weight:700;text-align:center">${esc(entryName(e))}</span>
      <span class="num ${e.type}-c" style="font-size:44px;font-weight:800;letter-spacing:-1px">${signed(e)}</span>
      <span class="row" style="gap:6px;height:30px;padding:0 12px;border-radius:15px;background:var(--${e.type === 'in' ? 'gbg' : 'rbg'});color:var(--${e.type === 'in' ? 'gd' : 'rd'});font-size:13px;font-weight:800">${ic(e.type === 'in' ? 'down' : 'up', 13, 'currentColor', 2)}${e.type === 'in' ? 'Money in' : 'Money out'}</span></div>
    <div class="card" style="padding:0 18px">${dr('tag', 'Category', esc(c.name))}${dr('calendar', 'Date', longDate(e.date))}${dr('folder', 'Folder', monthName(mkey(e.date), true))}${e.note ? '' : dr('note', 'Note', '<span class="muted">No note</span>')}</div>
    <div class="col" style="margin-top:auto;gap:10px"><a class="btn light" href="#/add?id=${e.id}">Edit entry</a><button class="btn ghost" id="del">${ic('trash', 20, 'var(--r)')}Delete entry</button></div></div>`;
  $('#del').onclick = () => sheet(`<div class="col" style="align-items:center;gap:10px;text-align:center;padding-top:6px"><span class="dot" style="width:56px;height:56px;border-radius:28px;background:var(--rbg)">${ic('trash', 26, 'var(--r)')}</span>
      <h2 style="font-size:20px;font-weight:800">Delete this entry?</h2><p class="muted" style="font-size:15px;font-weight:500;line-height:22px">${signed(e)} · ${esc(entryName(e))} · ${dayLabel(e.date)}.<br>${monthName(mkey(e.date))}’s totals will update.</p></div>
      <div class="col" style="gap:10px"><button class="btn red" id="yes">Delete</button><button class="btn soft" data-close>Cancel</button></div>`, (sh) => {
    $('#yes', sh).onclick = async () => { E = E.filter((x) => x.id !== e.id); await DB.del('entries', e.id); go('#/month/' + mkey(e.date)); toast('Entry deleted', `${signed(e)} · ${entryName(e)}`, async () => { E.push(e); await DB.put('entries', e); }); };
  });
});

/* ================= search ================= */
let SQ = { q: '', t: 'all' };
route(/^\/search$/, () => {
  app().innerHTML = `<div class="screen"><div class="row" style="gap:10px"><label class="search" style="flex:1">${ic('search', 18, 'var(--muted)')}<input id="q" type="search" placeholder="Note, category or amount" value="${esc(SQ.q)}" aria-label="Search entries" autocomplete="off"></label><a href="#/" style="font-size:15px;font-weight:700">Cancel</a></div>
    <div class="row" style="gap:8px" id="st">${[['all', 'All'], ['out', 'Out'], ['in', 'In']].map(([v, l]) => `<button class="chip ${SQ.t === v ? 'on' : ''}" data-t="${v}">${l}</button>`).join('')}</div><div id="res" class="col" style="gap:16px"></div></div>`;
  const run = () => {
    const q = SQ.q.trim().toLowerCase();
    if (!q) { $('#res').innerHTML = `<div class="empty" style="padding-top:60px"><span class="ic-circle">${ic('search', 28, 'var(--muted)')}</span><h2 style="font-size:20px;font-weight:800">Search your entries</h2><p>Try a shop name, a category like Fuel or Café, or an amount such as 420.</p></div>`; return; }
    let r = E.filter((e) => { const c = cat(e.catId); return (e.note || '').toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || String(e.amount / 100).includes(q); });
    if (SQ.t !== 'all') r = r.filter((e) => e.type === SQ.t);
    r.sort(byDateDesc);
    if (!r.length) { $('#res').innerHTML = `<div class="empty" style="padding-top:60px"><span class="ic-circle">${ic('search', 28, 'var(--muted)')}</span><h2 style="font-size:20px;font-weight:800">No results for “${esc(SQ.q.trim())}”</h2><p>Check the spelling, or search a category or an amount.</p></div>`; return; }
    const tot = r.reduce((s, e) => s + (e.type === 'in' ? e.amount : -e.amount), 0);
    $('#res').innerHTML = `<div class="card pad between"><span class="col"><b style="font-size:15px">${r.length} result${r.length > 1 ? 's' : ''}</b><span class="small muted">in ${new Set(r.map((e) => mkey(e.date))).size} ${new Set(r.map((e) => mkey(e.date))).size === 1 ? "month" : "months"}</span></span><span class="amt num ${tot >= 0 ? 'in-c' : 'out-c'}" style="font-size:17px">${money(tot, tot >= 0 ? '+' : '−')}</span></div>
      <div class="card" style="padding:2px 16px">${r.slice(0, 200).map((e) => entryRow(e, true)).join('')}</div>${r.length > 200 ? '<p class="small muted" style="text-align:center">Showing the newest 200</p>' : ''}`;
  };
  $('#q').oninput = (ev) => { SQ.q = ev.target.value; run(); };
  $('#st').onclick = (ev) => { const b = ev.target.closest('[data-t]'); if (!b) return; SQ.t = b.dataset.t; $('#st').querySelectorAll('[data-t]').forEach((x) => x.classList.toggle('on', x === b)); run(); };
  run(); setTimeout(() => $('#q')?.focus(), 50);
});

/* ================= insights ================= */
let INS = null;
route(/^\/insights$/, () => {
  const days = new Set(E.map((e) => e.date)).size;
  if (days < 7) {
    const dots = Array.from({ length: 7 }, (_, i) => `<span style="flex:1;height:6px;border-radius:3px;background:${i < days ? 'var(--ink)' : 'var(--track)'}"></span>`).join('');
    app().innerHTML = `<div class="screen"><h1 class="title">Insights</h1><div class="card empty" style="padding:26px 20px"><span class="dot" style="width:60px;height:60px;border-radius:30px;background:var(--soft)">${ic('chart', 26, 'var(--muted)')}</span>
      <h2 style="font-size:20px;font-weight:800">Insights need a week</h2><p>Add entries on 7 different days and you’ll see where your money goes, your habits and your budgets here.</p>
      <div class="col" style="width:100%;gap:8px"><div class="row" style="gap:6px">${dots}</div><span class="small muted" style="font-weight:700">${days} of 7 days</span></div><a class="btn auto" href="#/add">Add today’s entry</a></div></div>${tabbar('insights')}`;
    return;
  }
  const ks = Array.from({ length: 6 }, (_, i) => addMonths(curKey(), i - 5));
  if (!INS || !ks.includes(INS)) INS = monthStats(curKey()).o ? curKey() : addMonths(curKey(), -1);
  const st = ks.map((k) => ({ k, ...monthStats(k) }));
  const max = Math.max(1, ...st.map((s) => Math.max(s.i, s.o)));
  const bars = st.map((s) => `<button data-k="${s.k}" style="border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:6px" aria-label="${monthName(s.k)}: in ${money(s.i)}, out ${money(s.o)}"><span class="num" style="font-size:11px;font-weight:700;color:${s.o > s.i ? 'var(--rd)' : 'var(--muted)'}">${s.o ? compact(s.o) : '–'}</span><span style="display:flex;align-items:flex-end;gap:3px;height:110px"><i style="width:13px;height:${Math.max(2, s.i / max * 110)}px;border-radius:6px 6px 3px 3px;background:#9FD6B8"></i><i style="width:13px;height:${Math.max(2, s.o / max * 110)}px;border-radius:6px 6px 3px 3px;background:${s.o > s.i ? '#E0625D' : '#F0A9A5'}"></i></span><span style="font-size:12px;font-weight:${s.k === INS ? 800 : 600};color:${s.k === INS ? 'var(--ink)' : 'var(--muted)'};${s.k === INS ? 'border-bottom:2px solid var(--ink)' : ''}">${shortMonth(s.k)}</span></button>`).join('');
  const me = E.filter((e) => mkey(e.date) === INS && e.type === 'out');
  const byCat = {}; me.forEach((e) => byCat[e.catId] = (byCat[e.catId] || 0) + e.amount);
  const tot = me.reduce((s, e) => s + e.amount, 0) || 1;
  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const counts = {}; me.forEach((e) => counts[e.catId] = (counts[e.catId] || 0) + 1);
  const habit = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const dim = INS === curKey() ? new Date().getDate() : new Date(+INS.slice(0, 4), +INS.slice(5, 7), 0).getDate();
  const tileH = (v, l, c = '') => `<div class="card col" style="padding:14px;gap:2px"><span class="num" style="font-size:22px;font-weight:800;${c}">${v}</span><span class="muted" style="font-size:12px;font-weight:600;line-height:16px">${l}</span></div>`;
  app().innerHTML = `<div class="screen"><h1 class="title">Insights</h1>
    <div class="card col" style="padding:18px;gap:14px"><div class="between"><h2 class="h2">In vs out · 6 months</h2><div class="row small muted" style="gap:12px;font-size:12px;font-weight:700"><span class="row" style="gap:5px"><i style="width:8px;height:8px;border-radius:4px;background:#9FD6B8"></i>In</span><span class="row" style="gap:5px"><i style="width:8px;height:8px;border-radius:4px;background:#F0A9A5"></i>Out</span></div></div>
      <div id="bars" style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;align-items:end">${bars}</div><p class="small muted">Labels show money out. Tap a month to see its details.</p></div>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">${tileH(me.length, 'Payments in ' + shortMonth(INS))}${tileH(compact(Math.round(tot / dim)), 'Spent per day')}${tileH(habit ? habit[1] + '×' : '–', habit ? esc(cat(habit[0]).name) : 'Most frequent')}</div>
    <div class="card col" style="padding:18px;gap:14px"><div class="between"><h2 class="h2">Where it went · ${monthName(INS)}</h2><a href="#/budgets" class="small muted" style="font-weight:700">Budgets</a></div>
      ${top.length ? top.map(([id, v]) => { const c = cat(id); return `<div class="row"><span class="tile" style="width:38px;height:38px;border-radius:12px">${ic(c.icon, 18)}</span><div class="col" style="flex:1;gap:6px;min-width:0"><div class="between" style="font-size:14px;font-weight:700"><span class="ename" style="font-size:14px">${esc(c.name)}</span><span class="num">${money(v)} <span class="muted" style="font-weight:600">· ${Math.round(v / tot * 100)}%</span></span></div><div class="bar"><i style="width:${v / top[0][1] * 100}%"></i></div></div></div>`; }).join('') : '<p class="muted small">No money out this month.</p>'}</div>
  </div>${tabbar('insights')}`;
  $('#bars').onclick = (ev) => { const b = ev.target.closest('[data-k]'); if (b) { INS = b.dataset.k; render(); } };
});
function compact(p) { const v = p / 100; if (v >= 100000) return S.currency + (v / 100000).toFixed(2) + 'L'; if (v >= 1000) return S.currency + (v / 1000).toFixed(v >= 10000 ? 0 : 1) + 'k'; return S.currency + Math.round(v); }

/* ================= budgets ================= */
route(/^\/budgets$/, () => {
  const k = curKey(); const st = monthStats(k);
  const spentBy = {}; E.filter((e) => mkey(e.date) === k && e.type === 'out').forEach((e) => spentBy[e.catId] = (spentBy[e.catId] || 0) + e.amount);
  const withB = catsOf('out').filter((c) => c.budget > 0);
  const over = withB.filter((c) => (spentBy[c.id] || 0) > c.budget).length;
  const brow = (c) => { const s = spentBy[c.id] || 0; const o = s > c.budget; return `<button class="srow" data-c="${c.id}" style="flex-direction:column;align-items:stretch;gap:8px;padding:14px 0"><span class="row"><span class="tile" style="width:38px;height:38px;border-radius:12px">${ic(c.icon, 18)}</span><span class="col" style="flex:1;min-width:0"><span class="ename" style="font-weight:800">${esc(c.name)}</span><span class="emeta num">${money(s)} of ${money(c.budget)}</span></span><span class="amt num ${o ? 'out-c' : 'in-c'}" style="font-size:14px">${o ? money(s - c.budget, '') + ' over' : money(c.budget - s, '') + ' left'}</span></span><span class="bar"><i style="width:${Math.min(100, s / c.budget * 100)}%;background:var(--${o ? 'r' : 'g'})"></i></span></button>`; };
  const tb = S.budget; const tover = tb && st.o > tb;
  app().innerHTML = `<div class="screen">${hdr('Budgets', '#/insights', `<button class="cb" id="addb" aria-label="Add budget">${ic('add')}</button>`)}
    <button class="card col" id="tot" style="padding:18px;gap:10px;border:0;text-align:left;width:100%"><div class="between" style="width:100%"><span class="small muted" style="font-weight:700">${monthName(k)} budget</span><span class="small muted" style="font-weight:700">${tb ? money(tb) : 'Not set'}</span></div>
      <span class="num" style="font-size:30px;font-weight:800;letter-spacing:-.4px">${money(st.o)} <span class="muted" style="font-size:16px">spent</span></span>
      ${tb ? `<span class="bar" style="height:8px;width:100%"><i style="width:${Math.min(100, st.o / tb * 100)}%;background:var(--${tover ? 'r' : 'g'})"></i></span><span class="row" style="gap:6px;font-size:14px;font-weight:700;color:var(--${tover ? 'r' : 'g'})">${ic(tover ? 'warn' : 'tick', 16, 'currentColor')}${tover ? money(st.o - tb, '') + ' over budget' : money(tb - st.o, '') + ' left this month'}${withB.length ? ` · ${over} of ${withB.length} categories over` : ''}</span>` : '<span class="small muted">Tap to set a monthly budget.</span>'}</button>
    ${withB.length ? `<div class="card" style="padding:0 16px">${withB.map(brow).join('')}</div>` : `<div class="empty"><span class="ic-circle">${ic('wallet', 28, 'var(--muted)')}</span><h2 style="font-size:18px;font-weight:800">No category budgets yet</h2><p>Set a limit for the things you want to watch, like Quick commerce or Café.</p><button class="btn auto" id="addb2">Add a budget</button></div>`}</div>`;
  const pick = () => sheet(`${sheetHead('Budget for which category?')}<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));row-gap:18px;column-gap:8px" id="bc">${catsOf('out').map((c) => `<button class="cattile" data-c="${c.id}"><i>${ic(c.icon, 24)}</i><b>${esc(c.name)}</b></button>`).join('')}</div>`, (sh) => { $('#bc', sh).onclick = (ev) => { const b = ev.target.closest('[data-c]'); if (b) budgetSheet(cat(b.dataset.c)); }; });
  $('#addb').onclick = pick; const a2 = $('#addb2'); if (a2) a2.onclick = pick;
  app().querySelectorAll('[data-c]').forEach((b) => b.onclick = () => budgetSheet(cat(b.dataset.c)));
  $('#tot').onclick = () => amountSheet('Monthly budget', S.budget, async (v) => { S.budget = v; await saveS(); render(); });
});
function budgetSheet(c) { amountSheet(`${c.name} budget`, c.budget, async (v) => { c.budget = v; await DB.put('categories', c); render(); }); }
function amountSheet(title, cur, onSave) {
  sheet(`${sheetHead(esc(title))}<label class="input">${S.currency}<input id="av" inputmode="decimal" placeholder="Amount per month" value="${cur ? cur / 100 : ''}"></label>
    <div class="row" style="gap:10px">${cur ? '<button class="btn soft auto" id="arm">Remove</button>' : ''}<button class="btn" id="asv">Save</button></div>`, (sh) => {
    setTimeout(() => $('#av', sh).focus(), 80);
    $('#asv', sh).onclick = () => { const v = Math.round((parseFloat($('#av', sh).value.replace(/,/g, '')) || 0) * 100); onSave(v); };
    const rm = $('#arm', sh); if (rm) rm.onclick = () => onSave(0);
  });
}

/* ================= settings ================= */
route(/^\/settings$/, () => {
  const srow = (i, l, v = '', id = '', href = '', trail = ic('right', 16, 'var(--faint)'), col = '') => `<${href ? `a href="${href}"` : `button id="${id}"`} class="srow"><span class="tile" style="${col ? 'background:var(--rbg)' : ''}">${ic(i, 18, col || 'var(--ink)')}</span><span style="flex:1;font-size:15px;font-weight:700;${col ? 'color:' + col : ''}">${l}</span>${v ? `<span class="muted" style="font-size:15px;font-weight:600">${v}</span>` : ''}${trail}</${href ? 'a' : 'button'}>`;
  const grp = (t, rows) => `<div class="col" style="gap:8px"><span style="padding:0 4px;font-size:13px;font-weight:800;color:var(--muted)">${t}</span><div class="card" style="padding:0 16px">${rows}</div></div>`;
  app().innerHTML = `<div class="screen"><h1 class="title">Settings</h1>
    <button class="card row" id="prof" style="padding:16px;gap:14px;border:0;width:100%;text-align:left"><span class="dot" style="width:52px;height:52px;border-radius:26px;background:var(--f-blue);font-size:20px;font-weight:800">${esc((S.name || '?')[0].toUpperCase())}</span><span class="col" style="flex:1"><b style="font-size:17px">${esc(S.name || 'Your name')}</b><span class="small muted">${monthKeys().length} folders · ${E.length} entries</span></span>${ic('edit', 18, 'var(--faint)')}</button>
    ${grp('Appearance', srow('moon', 'Theme', THEME_LABEL[S.theme || 'system'], 'thm'))}
    ${grp('Money', srow('globe', 'Currency', S.currency.trim(), 'cur') + srow('tag', 'Categories', '', '', '#/categories') + srow('wallet', 'Budgets', S.budget ? money(S.budget) : '', '', '#/budgets'))}
    ${grp('Privacy', srow('lock', 'PIN lock', '', 'pin', '', `<span class="switch ${S.lockHash ? 'on' : ''}" aria-hidden="true"><i></i></span>`))}
    ${grp('Data', srow('export', 'Export entries', 'CSV', '', '#/export') + srow('refund', 'Import from CSV', '', 'imp') + srow('trash', 'Delete all data', '', 'wipe', '', '', 'var(--r)'))}
    <p class="small muted" style="text-align:center">Money Folders 1.0 · Everything is stored on this device</p><input type="file" id="file" accept=".csv,text/csv" hidden></div>${tabbar('settings')}`;
  $('#prof').onclick = () => sheet(`${sheetHead('Your name')}<label class="input"><input id="nm" value="${esc(S.name)}" autocomplete="given-name"></label><button class="btn" id="nsv">Save</button>`, (sh) => { $('#nsv', sh).onclick = async () => { S.name = $('#nm', sh).value.trim(); await saveS(); render(); }; });
  $('#cur').onclick = () => sheet(`${sheetHead('Currency')}<div class="chips">${['₹', '$', '€', '£', 'AED '].map((c) => `<button class="chip ${c === S.currency ? 'on' : ''}" data-cur="${c}">${c.trim()}</button>`).join('')}</div>`, (sh) => sh.onclick = async (ev) => { const b = ev.target.closest('[data-cur]'); if (b) { S.currency = b.dataset.cur; await saveS(); render(); } });
  $('#thm').onclick = () => sheet(`${sheetHead('Theme')}<div class="col" style="gap:10px" id="tsel">${['light', 'dark', 'system'].map((t) => `<button class="srow card" data-th="${t}" style="padding:0 16px;min-height:64px;box-shadow:none;background:var(--soft)"><span class="tile" style="background:${t === 'dark' ? '#1C1C21' : t === 'light' ? '#FFFFFF' : 'linear-gradient(135deg,#FFFFFF 50%,#1C1C21 50%)'};box-shadow:inset 0 0 0 1px rgba(128,128,128,.25)"></span><span class="col" style="flex:1"><b style="font-size:15px">${THEME_LABEL[t]}</b><span class="emeta">${t === 'system' ? 'Follows your iPhone’s Light/Dark setting' : t === 'dark' ? 'Easy on the eyes at night' : 'Bright and clean'}</span></span>${(S.theme || 'system') === t ? ic('tick', 22, 'var(--g)') : ''}</button>`).join('')}</div>`, (sh) => { $('#tsel', sh).onclick = async (ev) => { const b = ev.target.closest('[data-th]'); if (!b) return; S.theme = b.dataset.th; applyTheme(); await saveS(); render(); }; });
  $('#pin').onclick = () => { if (S.lockHash) { S.lockHash = null; saveS(); render(); toast('PIN lock turned off'); } else setPinSheet(); };
  $('#imp').onclick = () => $('#file').click();
  $('#file').onchange = async (ev) => { const f = ev.target.files[0]; if (!f) return; const n = await importCSV(await f.text()); render(); toast(n ? `Imported ${n} ${n === 1 ? 'entry' : 'entries'}` : 'Nothing imported', n ? 'They are now in their month folders' : 'Check the file has date, type, amount, category, note'); };
  $('#wipe').onclick = () => sheet(`<div class="col" style="align-items:center;gap:10px;text-align:center"><span class="dot" style="width:56px;height:56px;border-radius:28px;background:var(--rbg)">${ic('warn', 26, 'var(--r)')}</span><h2 style="font-size:20px;font-weight:800">Delete all data?</h2><p class="muted" style="font-size:15px;line-height:22px">All ${E.length} entries, your categories and settings will be removed from this phone. Export a CSV first if you want a backup.</p></div><div class="col" style="gap:10px"><button class="btn red" id="wy">Delete everything</button><button class="btn soft" data-close>Cancel</button></div>`, (sh) => {
    $('#wy', sh).onclick = async () => { await DB.clear('entries'); await DB.clear('categories'); await DB.clear('kv'); E = []; ST = {}; C = DEFAULT_CATS.map((c) => ({ ...c })); await DB.putMany('categories', C); S = { name: '', currency: '₹', budget: 0, lockHash: null, setupDone: false, view: 'grid', theme: 'system' }; await saveS(); applyTheme(); go('#/'); };
  });
});
function setPinSheet() {
  let first = null, pin = '';
  sheet(`${sheetHead('Set a 4-digit PIN')}<p id="pmsg" class="muted" style="font-size:15px;font-weight:600;text-align:center">Enter a new PIN</p><div class="pin" id="pd">${'<i></i>'.repeat(4)}</div>${keypadHTML('pk')}`, (sh) => {
    const dots = () => $('#pd', sh).innerHTML = [0, 1, 2, 3].map((i) => `<i class="${i < pin.length ? 'on' : ''}"></i>`).join('');
    $('#pk', sh).onclick = async (ev) => {
      const k = ev.target.closest('[data-k]')?.dataset.k; if (!k) return;
      pin = k === 'del' ? pin.slice(0, -1) : (pin + k).slice(0, 4); dots(); if (pin.length < 4) return;
      if (!first) { first = pin; pin = ''; setTimeout(() => { dots(); $('#pmsg', sh).textContent = 'Enter it again to confirm'; }, 150); }
      else if (first === pin) { S.lockHash = await hashPin(pin); unlocked = true; await saveS(); render(); toast('PIN lock is on', 'You’ll enter it each time you open the app'); }
      else { first = null; pin = ''; $('#pmsg', sh).textContent = 'PINs didn’t match. Try again'; $('#pd', sh).classList.add('shake'); setTimeout(() => { dots(); $('#pd', sh).classList.remove('shake'); }, 350); }
    };
  });
}

/* ================= categories ================= */
let CT = 'out';
route(/^\/categories$/, () => {
  const cnt = {}; E.forEach((e) => cnt[e.catId] = (cnt[e.catId] || 0) + 1);
  app().innerHTML = `<div class="screen">${hdr('Categories', '#/settings', `<button class="cb" id="nc" aria-label="New category">${ic('add')}</button>`)}
    <div class="seg" id="cts"><button class="plain ${CT === 'out' ? 'on' : ''}" data-t="out">Money out · ${catsOf('out').length}</button><button class="plain ${CT === 'in' ? 'on' : ''}" data-t="in">Money in · ${catsOf('in').length}</button></div>
    <div class="card" style="padding:0 16px">${catsOf(CT).map((c) => `<button class="srow" data-c="${c.id}" style="min-height:64px"><span class="tile">${ic(c.icon, 20)}</span><span class="col" style="flex:1"><b style="font-size:15px">${esc(c.name)}</b><span class="emeta">${cnt[c.id] ? cnt[c.id] + (cnt[c.id] === 1 ? ' entry' : ' entries') : 'No entries yet'}</span></span>${ic('edit', 18, 'var(--faint)')}</button>`).join('')}</div></div>`;
  $('#cts').onclick = (ev) => { const b = ev.target.closest('[data-t]'); if (b) { CT = b.dataset.t; render(); } };
  $('#nc').onclick = () => editCatSheet(null, CT, () => render());
  app().querySelectorAll('[data-c]').forEach((b) => b.onclick = () => editCatSheet(cat(b.dataset.c), CT, () => render()));
});
const ICON_CHOICES = ['fuel', 'protein', 'cafe', 'truck', 'box', 'cart', 'wifi', 'bag', 'people', 'heart', 'film', 'note', 'tag', 'wallet', 'bank', 'refund', 'home', 'repeat', 'globe', 'bell'];
function editCatSheet(c, type, done) {
  let icon = c ? c.icon : 'tag'; const used = c ? E.filter((e) => e.catId === c.id).length : 0;
  sheet(`${sheetHead(c ? 'Edit category' : 'New category')}<label class="input"><input id="cn" placeholder="Name, e.g. Gym" value="${esc(c ? c.name : '')}" maxlength="24"></label>
    <div id="ig" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px">${ICON_CHOICES.map((i) => `<button class="cattile ${i === icon ? 'on' : ''}" data-i="${i}" aria-label="${i}"><i style="width:52px;height:52px;border-radius:16px">${ic(i, 22, i === icon ? 'var(--on-ink)' : 'var(--ink)')}</i></button>`).join('')}</div>
    <div class="row" style="gap:10px">${c ? `<button class="btn soft auto" id="cd" ${used ? 'disabled' : ''}>${used ? 'In use' : 'Delete'}</button>` : ''}<button class="btn" id="cs">Save</button></div>`, (sh) => {
    $('#ig', sh).onclick = (ev) => { const b = ev.target.closest('[data-i]'); if (!b) return; icon = b.dataset.i; sh.querySelectorAll('[data-i]').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.querySelector('i').innerHTML = ic(x.dataset.i, 22, on ? 'var(--on-ink)' : 'var(--ink)'); }); };
    $('#cs', sh).onclick = async () => {
      const name = $('#cn', sh).value.trim(); if (!name) return $('#cn', sh).focus();
      const obj = c || { id: uid(), type, order: C.length + 100, budget: 0 }; obj.name = name; obj.icon = icon; if (!c) C.push(obj);
      await DB.put('categories', obj); closeSheet(); done(obj.id);
    };
    const del = $('#cd', sh); if (del && !used) del.onclick = async () => { C = C.filter((x) => x.id !== c.id); await DB.del('categories', c.id); closeSheet(); done(); };
  });
}

/* ================= export / import ================= */
route(/^\/export$/, () => {
  const k = curKey(); const lk = addMonths(k, -1);
  const opts = [['this', 'This month', monthName(k), (e) => mkey(e.date) === k], ['last', 'Last month', monthName(lk), (e) => mkey(e.date) === lk], ['six', 'Last 6 months', `${shortMonth(addMonths(k, -5))}–${shortMonth(k)}`, (e) => mkey(e.date) >= addMonths(k, -5)], ['all', 'Everything', 'All entries', () => true]];
  let sel = 'six';
  const draw = () => {
    const o = opts.find((x) => x[0] === sel); const n = E.filter(o[3]).length;
    app().innerHTML = `<div class="screen full">${hdr('Export entries', '#/settings')}<span style="padding:0 4px;font-size:13px;font-weight:800;color:var(--muted)">Range</span>
      <div class="card" style="padding:0 16px" role="radiogroup" aria-label="Range">${opts.map(([v, l, s, f]) => `<button class="srow" role="radio" aria-checked="${v === sel}" data-v="${v}" style="min-height:64px"><span class="col" style="flex:1"><b style="font-size:15px">${l}</b><span class="emeta">${s} · ${E.filter(f).length} ${E.filter(f).length === 1 ? 'entry' : 'entries'}</span></span>${v === sel ? '<span class="dot" style="background:var(--ink)"><i style="width:8px;height:8px;border-radius:4px;background:var(--on-ink)"></i></span>' : '<span class="dot" style="background:var(--track)"></span>'}</button>`).join('')}</div>
      <p class="small muted" style="padding:0 4px">A CSV opens in Excel, Numbers or Google Sheets. Keep one as a backup: you can import it again from Settings.</p>
      <button class="btn" id="go" style="margin-top:auto" ${n ? '' : 'disabled'}>${n ? `Export ${n} ${n === 1 ? 'entry' : 'entries'}` : 'No entries in this range'}</button></div>`;
    app().querySelectorAll('[data-v]').forEach((b) => b.onclick = () => { sel = b.dataset.v; draw(); });
    $('#go').onclick = () => exportCSV(E.filter(o[3]), `money-folders-${sel}-${todayStr()}.csv`);
  };
  draw();
});
const csvCell = (v) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
async function exportCSV(list, filename) {
  const rows = [['date', 'type', 'amount', 'category', 'note'], ...[...list].sort((a, b) => a.date.localeCompare(b.date)).map((e) => [e.date, e.type, (e.amount / 100).toFixed(2), cat(e.catId).name, e.note || ''])];
  const text = rows.map((r) => r.map(csvCell).join(',')).join('\n');
  const file = new File([text], filename, { type: 'text/csv' });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: filename }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  toast('CSV ready', filename);
}
function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { row.push(cell); cell = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; } else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim()));
}
async function importCSV(text) {
  const rows = parseCSV(text.replace(/^﻿/, '')); if (!rows.length) return 0;
  const h = rows[0].map((x) => x.trim().toLowerCase()); const idx = (n) => h.indexOf(n);
  if (idx('date') < 0 || idx('amount') < 0) return 0;
  const seen = new Map(); E.forEach((e) => { const k = [e.date, e.type, e.amount, e.catId, e.note].join('|'); seen.set(k, (seen.get(k) || 0) + 1); });
  const add = []; const newCats = [];
  for (const r of rows.slice(1)) {
    const date = (r[idx('date')] || '').trim(); if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    let amount = Math.round(parseFloat(String(r[idx('amount')]).replace(/[^\d.-]/g, '')) * 100); if (!amount) continue;
    let type = (idx('type') >= 0 ? r[idx('type')] : '').trim().toLowerCase(); if (type !== 'in' && type !== 'out') type = amount < 0 ? 'out' : 'in';
    amount = Math.abs(amount);
    const cname = ((idx('category') >= 0 ? r[idx('category')] : '') || (type === 'in' ? 'Other income' : 'Other')).trim();
    let c = C.find((x) => x.type === type && x.name.toLowerCase() === cname.toLowerCase());
    if (!c) { c = { id: uid(), name: cname, icon: 'tag', type, order: C.length + 100, budget: 0 }; C.push(c); newCats.push(c); }
    const note = (idx('note') >= 0 ? r[idx('note')] : '').trim();
    const key = [date, type, amount, c.id, note].join('|'); if (seen.get(key)) { seen.set(key, seen.get(key) - 1); continue; }
    add.push({ id: uid(), type, amount, catId: c.id, note, date, createdAt: new Date().toISOString() });
  }
  if (newCats.length) await DB.putMany('categories', newCats);
  if (add.length) { await DB.putMany('entries', add); E.push(...add); }
  return add.length;
}

/* ================= start ================= */
(async function start() {
  try {
    await DB.open();
    const [es, cs, kv] = await Promise.all([DB.all('entries'), DB.all('categories'), DB.all('kv')]);
    E = es; C = cs.length ? cs : DEFAULT_CATS.map((c) => ({ ...c }));
    if (!cs.length) await DB.putMany('categories', C);
    const s = kv.find((x) => x.k === 'settings'); if (s) S = { ...S, ...s.v };
    applyTheme();
    const st = kv.find((x) => x.k === 'stickers'); if (st) ST = st.v || {};
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch (err) {
    app().innerHTML = `<div class="screen full"><div class="empty" style="flex:1;justify-content:center"><span class="ic-circle">${ic('warn', 28, 'var(--r)')}</span><h2 style="font-size:20px;font-weight:800">Storage isn’t available</h2><p>This browser blocked local storage (for example in Private mode). Open the app in normal Safari and add it to your home screen.</p></div></div>`;
    return;
  }
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
