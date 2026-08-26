import PeminjamanRow from './PeminjamanRow';

function TabelPeminjaman(props) {
  const { peminjamanList } = props;

  return (
    <table className="tabel-peminjaman">
      <thead>
        <tr>
          <th>Anggota</th>
          <th>Komik</th>
          <th>Tgl Pinjam</th>
          <th>Tgl Kembali</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {peminjamanList.map((peminjaman) => (
          <PeminjamanRow
            key={peminjaman.id}
            peminjaman={peminjaman}
          />
        ))}
      </tbody>
    </table>
  );
}

export default TabelPeminjaman;