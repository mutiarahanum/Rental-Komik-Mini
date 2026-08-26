import Header from './components/Header';
import Footer from './components/Footer';
import PageSection from './components/PageSection';
import KategoriChip from './components/KategoriChip';
import KomikPilihan from './components/KomikPilihan';
import DaftarKomik from './components/DaftarKomik';
import DaftarAnggota from './components/DaftarAnggota';
import TabelPeminjaman from './components/TabelPeminjaman';

import {
  kategoriList,
  komikList,
  anggotaList,
  peminjamanList,
} from './data/dummy';

import './App.css';

function App() {
  return (
    <div className="app">
      <Header />

      <main className="app-content">
        <PageSection judul="Komik Pilihan Minggu Ini">
          <KomikPilihan komik={komikList[0]} />
        </PageSection>

        <PageSection judul="Kategori">
          <div className="daftar-kategori">
            {kategoriList.map((kategori) => (
              <KategoriChip
                key={kategori.id}
                nama={kategori.nama_kategori}
              />
            ))}
          </div>
        </PageSection>

        <PageSection judul="Daftar Komik">
          <DaftarKomik komiks={komikList} />
        </PageSection>

        <PageSection judul="Daftar Anggota">
          <DaftarAnggota anggotaList={anggotaList} />
        </PageSection>

        <PageSection judul="Riwayat Peminjaman">
          <TabelPeminjaman peminjamanList={peminjamanList} />
        </PageSection>
      </main>

      <Footer />
    </div>
  );
}

export default App;