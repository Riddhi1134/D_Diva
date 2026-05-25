// ============================================================
// SHARED LUXURY THEME — used by all pages
// Fonts: Cormorant Garamond (headings) + Poppins (body)
// Colors: #8b1e3f (crimson), #d4af37 (gold), #faf6f2 (cream bg)
// ============================================================

export const COLORS = {
  crimson: "#8b1e3f",
  crimsonDark: "#731532",
  crimsonLight: "#c43d67",
  gold: "#d4af37",
  goldLight: "#f4d978",
  cream: "#faf6f2",
  creamBorder: "#f1e7dd",
  white: "#fff",
  textDark: "#1d1d1d",
  textMuted: "#777",
  textGold: "#b28a1d",
  successBg: "#eef9ef",
  successText: "#2e7d32",
  errorBg: "#ffe4e4",
  errorText: "#d32f2f",
};

export const FONTS = {
  heading: "'Cormorant Garamond', serif",
  body: "'Poppins', sans-serif",
};

// ── Global CSS injected via <style> in every page ──
export const globalStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Poppins:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; }

body { background: #faf6f2; font-family: 'Poppins', sans-serif; }

/* ─── Hero banner ─── */
.luxury-hero {
  border-radius: 32px;
  padding: 40px 32px;
  margin-bottom: 28px;
  background:
    linear-gradient(rgba(20,20,20,0.60), rgba(20,20,20,0.60)),
    url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1400&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
}
@media (max-width: 768px) {
  .luxury-hero { padding: 28px 20px; }
  .luxury-hero-title { font-size: 36px !important; }
}

/* ─── Filter box ─── */
.luxury-filter-box {
  background: #fff;
  border-radius: 24px;
  padding: 24px;
  border: 1px solid #f1e7dd;
  box-shadow: 0 6px 20px rgba(0,0,0,0.04);
}

.luxury-filter-input .MuiOutlinedInput-root {
  height: 56px;
  border-radius: 14px !important;
  background: #fff !important;
  font-family: 'Poppins', sans-serif;
  transition: all 0.25s ease;
}
.luxury-filter-input .MuiOutlinedInput-root:hover { transform: translateY(-1px); box-shadow: 0 4px 14px rgba(0,0,0,0.05); }
.luxury-filter-input .Mui-focused { box-shadow: 0 6px 20px rgba(139,30,63,0.08); }
.luxury-filter-input .MuiInputLabel-root,
.luxury-filter-input .MuiOutlinedInput-input { font-family: 'Poppins', sans-serif; }

/* ─── Data table ─── */
.luxury-table-wrapper { border-radius: 20px; overflow: hidden; border: 1px solid #f1e7dd; }
.luxury-table-head th {
  background: linear-gradient(135deg, #8b1e3f, #c43d67) !important;
  color: #fff !important;
  font-family: 'Poppins', sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  letter-spacing: 1px !important;
  text-transform: uppercase !important;
  padding: 16px 20px !important;
  white-space: nowrap;
  border: none !important;
}
.luxury-table-body tr { transition: background 0.2s; }
.luxury-table-body tr:hover { background: #fff7f9 !important; }
.luxury-table-body td {
  padding: 14px 20px !important;
  font-family: 'Poppins', sans-serif !important;
  font-size: 14px !important;
  color: #333 !important;
  border-bottom: 1px solid #faf0ec !important;
  vertical-align: middle !important;
}

/* ─── Status chips ─── */
.status-chip {
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  display: inline-block;
}
.status-active { background: #eef9ef; color: #2e7d32; }
.status-inactive { background: #ffe4e4; color: #d32f2f; }
.status-pending { background: #fff8e1; color: #e65100; }
.status-completed { background: #e8f5e9; color: #1b5e20; }
.status-cancelled { background: #fce4ec; color: #880e4f; }

/* ─── Action buttons ─── */
.lux-action-btn {
  border: none; outline: none;
  width: 36px; height: 36px;
  border-radius: 10px;
  cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
  transition: transform 0.2s, box-shadow 0.2s;
  font-size: 15px;
}
.lux-action-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
.lux-btn-view  { background: #f3f4f6; color: #374151; }
.lux-btn-edit  { background: #fff8e1; color: #d4af37; }
.lux-btn-delete{ background: #ffe4e4; color: #8b1e3f; }
.lux-btn-toggle{ background: #e8f5e9; color: #2e7d32; }

/* ─── Pagination ─── */
.lux-page-btn { min-width: 40px !important; height: 40px !important; border-radius: 12px !important; font-weight: 600 !important; }
.lux-page-active { background: #8b1e3f !important; color: #fff !important; }
.lux-page-normal { border: 1px solid #eee !important; }

/* ─── Dialogs ─── */
.MuiDialog-paper { border-radius: 24px !important; }
.MuiDialogContent-root .MuiOutlinedInput-root { border-radius: 14px !important; font-family: 'Poppins', sans-serif !important; }
.MuiDialogContent-root .MuiInputLabel-root { font-family: 'Poppins', sans-serif !important; }
`;

// ── Reusable MUI sx shortcuts ──
export const sx = {
  primaryBtn: {
    background: "linear-gradient(135deg,#8b1e3f,#c43d67)",
    color: "#fff",
    borderRadius: "14px",
    px: 3,
    py: 1.4,
    fontWeight: 600,
    textTransform: "none",
    fontFamily: "'Poppins',sans-serif",
    "&:hover": { background: "linear-gradient(135deg,#7b1534,#b52d58)" },
  },
  resetBtn: {
    height: "56px",
    background: "#8b1e3f",
    color: "#fff",
    borderRadius: "12px",
    fontWeight: 600,
    textTransform: "none",
    "&:hover": { background: "#731532" },
  },
  card: {
    borderRadius: "24px",
    border: "1px solid #f1e7dd",
    boxShadow: "0 6px 24px rgba(0,0,0,0.04)",
  },
  dialogSubmitBtn: {
    background: "linear-gradient(135deg,#8b1e3f,#c43d67)",
    color: "#fff",
    py: 1.7,
    borderRadius: "14px",
    textTransform: "none",
    fontWeight: 600,
    fontSize: "16px",
    "&:hover": { background: "linear-gradient(135deg,#731532,#a3284d)" },
  },
};
