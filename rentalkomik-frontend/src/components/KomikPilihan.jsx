import StatusBadge from './StatusBadge';

function KomikPilihan(props) {
  const { komik } = props;

  return (
    <div className="card komik-pilihan">
      <h3>{komik.judul}</h3>
      <p className="komik-penulis">oleh {komik.penulis}</p>
      <StatusBadge status={komik.status} />
    </div>
  );
}

export default KomikPilihan;