import AnggotaCard from './AnggotaCard';

function DaftarAnggota(props) {
  const { anggotaList } = props;

  return (
    <div className="grid-anggota">
      {anggotaList.map((anggota) => (
        <AnggotaCard key={anggota.id} anggota={anggota} />
      ))}
    </div>
  );
}

export default DaftarAnggota;