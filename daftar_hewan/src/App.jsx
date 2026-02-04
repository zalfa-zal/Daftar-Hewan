import { useState } from "react";
import "./App.css";

function Header() {
  return (
    <div className="title">
      <h1>Katalog Fauna</h1>
      <p>Daftar spesies dan habitatnya</p>
    </div>
  );
}

function KartuHewan(props) {
  return (
    <div className="card">
      <div className="card-image">
        <img 
          src={props.foto} 
          alt={props.nama} 
        />
      </div>
      <div className="card-body">
        <h2>{props.nama}</h2>
        <div className="card-info">
          <p><strong>Nama Ilmiah :</strong> {props.ilmiah}</p>
          <p><strong>Klasifikasi :</strong> {props.jenis}</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [showForm, setShowForm] = useState(false);

  const [input, setInput] = useState({
    nama: "",
    ilmiah: "",
    jenis: "",
    foto: "",
  });

  console.log(input);

  const [listHewan, setListHewan] = useState([
    { 
      nama: "Harimau Sumatra", 
      ilmiah: "Panthera tigris sumatrae", 
      jenis: "Mamalia",
      foto: "https://linggaupos.bacakoran.co/upload/cc87e17a9ad8829ec4ad98f97fc53eff.jpg" 
    },
    { 
      nama: "Komodo", 
      ilmiah: "Varanus komodoensis", 
      jenis: "Reptil",
      foto: "https://images.unsplash.com/photo-1590691563977-97e10916647b?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    {
      nama: "Elang Jawa", 
      ilmiah: "Nisaetus bartelsi", 
      jenis: "Burung (Aves)",
      foto: "https://asset.kompas.com/crops/0ds3J_QFbVd55_-qWEty5yHYJYU=/0x89:1200x889/1200x800/data/photo/2024/06/27/667d89cd3c40a.jpg" 
    },
    {
      nama: "Orangutan", 
      ilmiah: "Pongo pygmaeus", 
      jenis: "Mamalia",
      foto: "https://images.unsplash.com/photo-1586778538929-ee34a8e9d8e7?q=80&w=874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    {
      nama: "Katak Pohon", 
      ilmiah: "Litoria caerulea", 
      jenis: "Amfibi",
      foto: "https://www.greeners.co/wp-content/uploads/2022/05/Katak-Pohon-Bergaris-Amfibi-yang-Hidup-di-Balik-Semak-Belukar.jpg" 
    },
    {
      nama: "Pinguin Kaisar", 
      ilmiah: "Aptenodytes forsteri", 
      jenis: "Burung (Aves)",
      foto: "https://akcdn.detik.net.id/visual/2015/01/06/086bde9b-e801-4592-8a70-6ff393ad14cc_169.jpg?w=1200" 
    },
  ]);

  const handleSimpan = (e) => {
    e.preventDefault();
    if (input.nama && input.ilmiah && input.jenis && input.foto) {
      const dataBaru = { ...input };
      
      console.log("Data Berhasil Disimpan:", dataBaru);

      setListHewan([...listHewan, dataBaru]);
      setShowForm(false);
      
      setInput({ nama: "", ilmiah: "", jenis: "", foto: "" });
    } else {
      alert("Harap isi semua kolom termasuk URL Foto!");
    }
  };

  return (
    <>
      <Header />
      <div className="action-bar">
        <button className="btn btn-add" onClick={() => setShowForm(true)}>
          + Tambah Hewan
        </button>
      </div>

      <div className="card-container">
        {listHewan.map((nilai, idx) => (
          <KartuHewan
            key={idx}
            nama={nilai.nama}
            ilmiah={nilai.ilmiah}
            jenis={nilai.jenis}
            foto={nilai.foto}
          />
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Form Data Spesies</h3>
            <form onSubmit={handleSimpan}>
              {/* Preview Foto Kecil di dalam Modal */}
              {input.foto && (
                <div className="img-preview">
                   <img src={input.foto} alt="preview" />
                </div>
              )}
              
              <input
                type="text"
                placeholder="URL Foto Hewan (Link Gambar)"
                value={input.foto}
                onChange={(e) =>setInput({ ...input, foto: e.target.value })}
              />

              <input
                type="text"
                placeholder="Nama Hewan"
                value={input.nama}
                onChange={(e) => setInput({ ...input, nama: e.target.value })}
              />

              <input
                type="text"
                placeholder="Nama Ilmiah"
                value={input.ilmiah}
                onChange={(e) => setInput({ ...input, ilmiah: e.target.value })}
              />

              <select
                value={input.jenis}
                onChange={(e) => setInput({ ...input, jenis: e.target.value })}
              >
                <option value="">-- Pilih Klasifikasi --</option>
                <option value="Mamalia">Mamalia</option>
                <option value="Reptil">Reptil</option>
                <option value="Burung">Burung (Aves)</option>
                <option value="Amfibi">Amfibi</option>
                <option value="Ikan">Ikan (Pisces)</option>
              </select>

              <div className="modal-actions">
                <button type="button" className="btn btn-cancel" onClick={() => setShowForm(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-save">
                  Simpan Spesies
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}