import KomikCard from './KomikCard';

function DaftarKomik(props) {
  const { komiks } = props;

  if (komiks.length === 0) {
    return <p className="kosong">Belum ada komik.</p>;
  }

  return (
    <div className="grid-komik">
      {komiks.map((komik) => (
        <KomikCard key={komik.id} komik={komik} />
      ))}
    </div>
  );
}

export default DaftarKomik;