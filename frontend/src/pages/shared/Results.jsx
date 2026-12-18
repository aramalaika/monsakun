// Hasil pengerjaan siswa (guru: dari soal sendiri, admin: semua). Klik "Detail" buat lihat jawaban siswa.
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Empty, fmtDateTime, fmtDuration } from '../../components/ui.jsx';

export default function Results() {
  const state = useFetch(() => api.results());
  const [filter, setFilter] = useState('');
  const base = useLocation().pathname.split('/').slice(0, 2).join('/'); // /guru atau /admin

  return (
    <div className="page wide">
      <h1>Hasil Pengerjaan</h1>
      <div className="toolbar"><input placeholder="Cari nama siswa atau soal…" value={filter} onChange={(e) => setFilter(e.target.value)} /></div>
      <Async state={state}>
        {(rows) => {
          const list = rows.filter((r) => (r.student + r.title).toLowerCase().includes(filter.toLowerCase()));
          if (!list.length) return <Empty>Belum ada hasil pengerjaan.</Empty>;
          const ok = list.filter((r) => r.is_correct).length;
          return (
            <>
              <p className="muted">{list.length} pengerjaan • {Math.round((ok / list.length) * 100)}% berhasil</p>
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>Waktu</th><th>Siswa</th><th>Kelas</th><th>Soal</th><th>Percobaan</th><th>Hasil</th><th>Nilai</th><th>Waktu kerja</th><th></th></tr></thead>
                  <tbody>{list.map((r) => (
                    <tr key={r.id}>
                      <td>{fmtDateTime(r.created_at)}</td><td>{r.student}</td><td>{r.grade}</td><td>{r.title}</td>
                      <td>ke-{r.attempt_no}</td><td>{r.is_correct ? '✅ Benar' : '❌ Salah'}</td><td>{r.score}</td><td>{fmtDuration(r.duration_sec)}{r.timed_out ? ' ⏰' : ''}</td>
                      <td><Link className="btn ghost sm" to={`${base}/hasil/${r.id}`}>Detail</Link></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </>
          );
        }}
      </Async>
    </div>
  );
}
