// Verifikasi guru: setujui atau tolak pendaftaran
import { useState } from 'react';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, ConfirmModal, Empty, ErrorBox, fmtDate } from '../../components/ui.jsx';

const TABS = [['pending', 'Menunggu'], ['approved', 'Disetujui'], ['rejected', 'Ditolak'], ['', 'Semua']];
const LABEL = { pending: 'Menunggu', approved: 'Disetujui', rejected: 'Ditolak' };

export default function Teachers() {
  const [tab, setTab] = useState('pending');
  const state = useFetch(() => api.teachers(tab), [tab]);
  const [reject, setReject] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const approve = async (t) => {
    setError('');
    try { await api.approveTeacher(t.id); state.reload(); } catch (e) { setError(e.message); }
  };
  const doReject = async () => {
    setBusy(true);
    try { await api.rejectTeacher(reject.id); setReject(null); state.reload(); } catch (e) { setError(e.message); setReject(null); } finally { setBusy(false); }
  };

  return (
    <div className="page wide">
      <h1>Verifikasi Guru</h1>
      <div className="tabs">{TABS.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
      {error && <ErrorBox error={error} />}
      <Async state={state}>
        {(rows) => rows.length === 0 ? <Empty>Tidak ada data guru di tab ini.</Empty> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Nama</th><th>NIP</th><th>Email</th><th>Tanggal daftar</th><th>Status</th><th></th></tr></thead>
              <tbody>{rows.map((t) => (
                <tr key={t.id}>
                  <td><b>{t.full_name}</b></td><td>{t.nip}</td><td>{t.email}</td><td>{fmtDate(t.created_at)}</td>
                  <td><span className={'tag ' + t.verification_status}>{LABEL[t.verification_status]}</span></td>
                  <td className="row-actions">
                    {t.verification_status !== 'approved' && <button className="btn primary sm" onClick={() => approve(t)}>Setujui</button>}
                    {t.verification_status !== 'rejected' && <button className="btn danger sm" onClick={() => setReject(t)}>Tolak</button>}
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Async>
      {reject && <ConfirmModal title="Tolak pendaftaran?" text={`Pendaftaran ${reject.full_name} (NIP ${reject.nip}) akan ditolak dan ia tidak bisa login.`}
        confirmText="Ya, tolak" busy={busy} onConfirm={doReject} onCancel={() => setReject(null)} />}
    </div>
  );
}
