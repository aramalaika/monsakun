// Manajemen kelas (1-3): ringkasan per kelas + daftar siswa, bisa pindah kelas.
// Beda dengan Manajemen Level, yang ngatur syarat buka level.
import { useState } from 'react';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Empty, Stat } from '../../components/ui.jsx';

export default function Classes() {
  const classes = useFetch(api.classes);
  const [grade, setGrade] = useState(1);
  const students = useFetch(() => api.users({ role: 'student', grade }), [grade]);
  const [msg, setMsg] = useState('');

  const move = async (u, g) => {
    setMsg('');
    try {
      await api.updateUser(u.id, { grade: g });
      setMsg(`${u.full_name} dipindah ke kelas ${g}.`);
      students.reload?.(); classes.reload?.();
    } catch (e) { setMsg(e.message); }
  };

  return (
    <div className="page wide">
      <h1>Manajemen Kelas</h1>
      <Async state={classes}>
        {(list) => (
          <div className="three-col">
            {list.map((c) => (
              <button key={c.grade} className={'panel pick' + (grade === c.grade ? ' on' : '')} onClick={() => setGrade(c.grade)}>
                <b>Kelas {c.grade} SD</b>
                <small>{c.students} siswa ({c.active} aktif)</small>
                <small>Soal terbit: L1 {c.questions[1]} • L2 {c.questions[2]} • L3 {c.questions[3]}</small>
              </button>
            ))}
          </div>
        )}
      </Async>

      <h3>Siswa kelas {grade}</h3>
      {msg && <div className="alert ok" role="status">{msg}</div>}
      <Async state={students}>
        {(rows) => !rows.length ? <Empty>Belum ada siswa di kelas ini.</Empty> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Nama</th><th>Username</th><th>Status</th><th>Pindah ke kelas</th></tr></thead>
              <tbody>{rows.map((u) => (
                <tr key={u.id}>
                  <td>{u.full_name}</td><td>{u.username}</td><td>{u.is_active ? 'Aktif' : 'Nonaktif'}</td>
                  <td><select value={grade} onChange={(e) => move(u, Number(e.target.value))} aria-label={`Kelas ${u.full_name}`}>
                    {[1, 2, 3].map((g) => <option key={g} value={g}>Kelas {g}</option>)}
                  </select></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Async>
    </div>
  );
}
