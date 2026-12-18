// Atur level (nama, tema, syarat nilai buka level berikutnya) + peta jumlah soal per kelas & level
import { useState } from 'react';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async } from '../../components/ui.jsx';

function LevelRow({ l, onSaved }) {
  const [f, setF] = useState({ name: l.name, theme: l.theme, unlock_min_score: l.unlock_min_score });
  const [msg, setMsg] = useState('');
  const save = async () => {
    try { await api.updateLevel(l.id, f); setMsg('Tersimpan ✓'); onSaved(); } catch (e) { setMsg(e.message); }
  };
  return (
    <tr>
      <td>Level {l.id}</td>
      <td><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></td>
      <td><input value={f.theme} onChange={(e) => setF({ ...f, theme: e.target.value })} /></td>
      <td><input className="narrow" type="number" min="0" max="100" value={f.unlock_min_score} onChange={(e) => setF({ ...f, unlock_min_score: e.target.value })} /></td>
      <td><button className="btn primary sm" onClick={save}>Simpan</button> <small>{msg}</small></td>
    </tr>
  );
}

export default function Levels() {
  const state = useFetch(api.levelInfo);
  return (
    <div className="page wide">
      <h1>Kelas & Level</h1>
      <Async state={state}>
        {({ levels, matrix }) => (
          <>
            <section className="panel">
              <h3>Pengaturan level</h3>
              <p className="muted">"Nilai minimal" = rata-rata nilai yang harus dicapai siswa di level ini untuk membuka level berikutnya.</p>
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th></th><th>Nama</th><th>Tema</th><th>Nilai minimal (%)</th><th></th></tr></thead>
                  <tbody>{levels.map((l) => <LevelRow key={l.id} l={l} onSaved={state.reload} />)}</tbody>
                </table>
              </div>
            </section>
            <section className="panel">
              <h3>Jumlah soal terbit per kelas & level</h3>
              <table className="table">
                <thead><tr><th>Kelas</th>{levels.map((l) => <th key={l.id}>Level {l.id}</th>)}</tr></thead>
                <tbody>{[1, 2, 3].map((g) => (
                  <tr key={g}><td>Kelas {g}</td>{levels.map((l) => <td key={l.id}>{matrix.find((m) => m.grade === g && m.level_id === l.id)?.total ?? 0}</td>)}</tr>
                ))}</tbody>
              </table>
            </section>
          </>
        )}
      </Async>
    </div>
  );
}
