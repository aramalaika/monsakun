// Profil (dipakai semua role): ubah nama, email, dan kata sandi.
import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import { Async } from '../../components/ui.jsx';

function ProfileForm({ me }) {
  const { refresh } = useAuth();
  const [f, setF] = useState({ full_name: me.full_name, email: me.email || '', current_password: '', new_password: '' });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  useEffect(() => setMsg(null), [f.full_name]);

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const r = await api.updateProfile(f);
      setMsg({ ok: true, text: r.message });
      setF((x) => ({ ...x, current_password: '', new_password: '' }));
      refresh();
    } catch (err) { setMsg({ ok: false, text: err.message }); } finally { setBusy(false); }
  };

  return (
    <form className="panel form" onSubmit={save}>
      <label>Nama lengkap<input value={f.full_name} onChange={set('full_name')} required /></label>
      <label>Username {me.role === 'teacher' && '(NIP)'}<input value={me.username} disabled /></label>
      {me.role !== 'student' && <label>Email<input type="email" value={f.email} onChange={set('email')} /></label>}
      {me.role === 'student' && <label>Kelas<input value={`Kelas ${me.grade} SD`} disabled /></label>}
      <h3>Ganti kata sandi</h3>
      <label>Kata sandi lama<input type="password" value={f.current_password} onChange={set('current_password')} autoComplete="current-password" /></label>
      <label>Kata sandi baru (min. 6 karakter)<input type="password" value={f.new_password} onChange={set('new_password')} autoComplete="new-password" /></label>
      {msg && <div className={'alert ' + (msg.ok ? 'ok' : 'error')}>{msg.text}</div>}
      <button className="btn primary" disabled={busy}>{busy ? 'Menyimpan…' : 'Simpan perubahan'}</button>
    </form>
  );
}

export default function Profile() {
  const state = useFetch(api.me);
  return (
    <div className="page narrow">
      <h1>Profil</h1>
      <Async state={state}>
        {(me) => (
          <>
            {me.role === 'student' && (
              <div className="stats">
                <div className="stat yellow"><b>⭐ {me.total_stars}</b><span>Bintang</span></div>
                <div className="stat pink"><b>{me.total_points}</b><span>Poin</span></div>
                <div className="stat mint"><b>{me.streak_days} hari</b><span>Streak</span></div>
              </div>
            )}
            <ProfileForm me={me} />
          </>
        )}
      </Async>
    </div>
  );
}
