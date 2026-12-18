// Manajemen kategori soal (tambah, ubah nama, hapus)
import { useState } from 'react';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, ConfirmModal, Empty, ErrorBox } from '../../components/ui.jsx';

export default function Categories() {
  const state = useFetch(api.categories);
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(null); // { id, name }
  const [toDelete, setToDelete] = useState(null);
  const [error, setError] = useState('');

  // bungkus aksi: kalau error tampilkan, kalau sukses reload
  const run = async (fn) => {
    setError('');
    try { await fn(); state.reload(); } catch (e) { setError(e.message); }
  };

  return (
    <div className="page narrow">
      <h1>Kategori Soal</h1>
      <form className="toolbar" onSubmit={(e) => { e.preventDefault(); run(async () => { await api.createCategory(name); setName(''); }); }}>
        <input placeholder="Nama kategori baru…" value={name} onChange={(e) => setName(e.target.value)} required />
        <button className="btn primary">+ Tambah</button>
      </form>
      {error && <ErrorBox error={error} />}
      <Async state={state}>
        {(rows) => rows.length === 0 ? <Empty>Belum ada kategori.</Empty> : (
          <table className="table">
            <thead><tr><th>Nama</th><th>Jumlah soal</th><th></th></tr></thead>
            <tbody>{rows.map((c) => (
              <tr key={c.id}>
                <td>{editing?.id === c.id
                  ? <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} autoFocus />
                  : <b>{c.name}</b>}</td>
                <td>{c.question_count}</td>
                <td className="row-actions">
                  {editing?.id === c.id ? (
                    <>
                      <button className="link" onClick={() => run(async () => { await api.updateCategory(c.id, editing.name); setEditing(null); })}>Simpan</button>
                      <button className="link" onClick={() => setEditing(null)}>Batal</button>
                    </>
                  ) : (
                    <>
                      <button className="link" onClick={() => setEditing({ id: c.id, name: c.name })}>Ubah</button>
                      <button className="link danger-text" onClick={() => setToDelete(c)}>Hapus</button>
                    </>
                  )}
                </td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Async>
      {toDelete && <ConfirmModal title="Hapus kategori?" text={`Kategori "${toDelete.name}" akan dihapus.`} confirmText="Ya, hapus"
        onConfirm={() => run(async () => { await api.deleteCategory(toDelete.id); setToDelete(null); })} onCancel={() => setToDelete(null)} />}
    </div>
  );
}
