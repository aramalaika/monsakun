// Detail + edit satu pengguna
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Stat, fmtDate } from '../../components/ui.jsx';

function Form({ u, onSaved }) {
  const [f, setF] = useState({ full_name: u.full_name, email: u.email || '', grade: u.grade || 1, is_active: !!u.is_active });
  const [msg, setMsg] = useState(null);
  const save = async (e) => {
    e.preventDefault();
    try { const r = await api.updateUser(u.id, f); setMsg({ ok: true, text: r.message }); onSaved(); } catch (err) { setMsg({ ok: false, text: err.message }); }
  };
  return (
    <form className="panel form" onSubmit={save}>
      <h3>Edit data</h3>
      <label>Nama lengkap<input value={f.full_name} onChange={(e) => setF({ ...f, full_name: e.target.value })} required /></label>
      <label>Email<input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      {u.role === 'student' && (
        <label>Kelas<select value={f.grade} onChange={(e) => setF({ ...f, grade: Number(e.target.value) })}>{[1, 2, 3].map((g) => <option key={g} value={g}>Kelas {g} SD</option>)}</select></label>
      )}
      <label className="inline"><input type="checkbox" checked={f.is_active} onChange={(e) => setF({ ...f, is_active: e.target.checked })} /> Akun aktif</label>
      {msg && <div className={'alert ' + (msg.ok ? 'ok' : 'error')}>{msg.text}</div>}
      <button className="btn primary">Simpan</button>
    </form>
  );
}

export default function UserDetail() {
  const { id } = useParams();
  const state = useFetch(() => api.user(id), [id]);
  return (
    <div className="page narrow">
      <Link to="/admin/pengguna" className="back">← Kembali ke daftar pengguna</Link>
      <Async state={state}>
        {(u) => (
          <>
            <h1>{u.full_name}</h1>
            <p className="muted">{u.role === 'student' ? `Siswa kelas ${u.grade}` : `Guru • NIP ${u.nip} • ${u.verification_status}`} • daftar {fmtDate(u.created_at)}</p>
            {u.role === 'student' ? (
              <div className="stats">
                <Stat tone="pink" value={u.total_points} label="Poin" />
                <Stat tone="yellow" value={`⭐ ${u.total_stars}`} label="Bintang" />
                <Stat tone="mint" value={u.stats.attempts} label="Pengerjaan" />
                <Stat tone="purple" value={u.stats.avg_score} label="Rata-rata nilai" />
              </div>
            ) : (
              <div className="stats"><Stat tone="pink" value={u.stats.questions} label="Soal dibuat" /></div>
            )}
            <Form u={u} onSaved={state.reload} />
          </>
        )}
      </Async>
    </div>
  );
}
