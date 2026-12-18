// Daftar siswa yang sudah mengerjakan soal guru
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Empty, fmtDateTime } from '../../components/ui.jsx';

export default function Students() {
  const state = useFetch(api.students);
  return (
    <div className="page wide">
      <h1>Daftar Siswa</h1>
      <p className="muted">Siswa yang sudah mengerjakan soal buatanmu.</p>
      <Async state={state}>
        {(rows) => rows.length === 0 ? <Empty>Belum ada siswa yang mengerjakan soalmu.</Empty> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Nama</th><th>Username</th><th>Kelas</th><th>Pengerjaan</th><th>Benar</th><th>Rata-rata nilai</th><th>Terakhir aktif</th></tr></thead>
              <tbody>{rows.map((s) => (
                <tr key={s.id}><td><b>{s.full_name}</b></td><td>{s.username}</td><td>{s.grade}</td><td>{s.attempts}</td><td>{s.correct}</td><td>{s.avg_score}</td><td>{fmtDateTime(s.last_active)}</td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Async>
    </div>
  );
}
