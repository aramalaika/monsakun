// Komponen UI kecil yang dipakai di mana-mana: loading, error, empty, modal, kartu statistik.
export const Loading = () => <p className="muted">⏳ Lagi ngambil data…</p>;

export const ErrorBox = ({ error, onRetry }) => (
  <div className="alert error" role="alert">
    {error} {onRetry && <button className="link" onClick={onRetry}>Coba lagi</button>}
  </div>
);

export const Empty = ({ children }) => <div className="empty">🫧 {children}</div>;

// Bungkus hasil useFetch: nampilin loading/error, kalau udah ada data panggil children(data)
export function Async({ state, children }) {
  if (state.loading && !state.data) return <Loading />;
  if (state.error) return <ErrorBox error={state.error} onRetry={state.reload} />;
  return state.data ? children(state.data) : null;
}

export function Modal({ title, onClose, children }) {
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><h3>{title}</h3><button className="link" onClick={onClose} aria-label="Tutup">✕</button></div>
        {children}
      </div>
    </div>
  );
}

// Konfirmasi buat aksi penting (hapus, tolak, dll)
export function ConfirmModal({ title, text, confirmText = 'Ya, lanjut', busy, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p>{text}</p>
      <div className="actions">
        <button className="btn ghost" onClick={onCancel}>Batal</button>
        <button className="btn danger" disabled={busy} onClick={onConfirm}>{busy ? 'Memproses…' : confirmText}</button>
      </div>
    </Modal>
  );
}

export const Stat = ({ tone = 'pink', value, label }) => (
  <div className={`stat ${tone}`}><b>{value}</b><span>{label}</span></div>
);

// helper format sekarang ada di utils/format.js; di-export ulang di sini biar import lama tetap jalan
export { LEVEL_NAMES, fmtDate, fmtDateTime, fmtDuration } from '../utils/format.js';
