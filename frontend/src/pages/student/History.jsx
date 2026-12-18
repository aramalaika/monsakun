// Riwayat belajar: semua pengerjaan siswa, terbaru di atas
import { Link } from 'react-router-dom';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Empty, fmtDateTime, fmtDuration, LEVEL_NAMES } from '../../components/ui.jsx';

export default function History() {
  const state = useFetch(api.history);
  return (
    <div className="page wide">
      <h1>Riwayat Belajar</h1>
      <p className="muted">Semua latihan yang pernah kamu kerjakan (100 terakhir).</p>
      <Async state={state}>
        {(rows) => !rows.length ? <Empty>Belum ada riwayat. Yuk mulai latihan!</Empty> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Waktu</th><th>Soal</th><th>Level</th><th>Percobaan</th><th>Hasil</th><th>Nilai</th><th>Waktu kerja</th><th>Poin</th><th>⭐</th><th></th></tr></thead>
              <tbody>{rows.map((h) => (
                <tr key={h.id}>
                  <td>{fmtDateTime(h.created_at)}</td><td>{h.title}</td><td>{LEVEL_NAMES[h.level_id] || h.level_id}</td><td>ke-{h.attempt_no}</td>
                  <td>{h.is_correct ? '✅ Benar' : h.timed_out ? '⏰ Waktu habis' : '❌ Salah'}</td>
                  <td>{h.score}</td><td>{fmtDuration(h.duration_sec)}</td><td>{h.points_earned}</td><td>{h.stars_earned}</td>
                  <td><Link className="btn ghost sm" to={`/siswa/hasil/${h.id}`}>Detail</Link></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Async>
    </div>
  );
}
