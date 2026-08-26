function StatusBadge(props) {
  // Objek pemetaan: status dari backend -> label & warna
  // yang ditampilkan
  const tampilan = {
    available: { label: 'Tersedia', warna: 'badge-hijau' },
    unavailable: { label: 'Tidak Tersedia', warna: 'badge-abu' },
  };

  // Kalau status tidak dikenali, pakai default abu-abu
  const info = tampilan[props.status] ?? {
    label: props.status,
    warna: 'badge-abu',
  };

  return (
    <span className={`badge ${info.warna}`}>
      {info.label}
    </span>
  );
}

export default StatusBadge;