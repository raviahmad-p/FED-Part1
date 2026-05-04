import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>📚 Aplikasi Buku</h1>
        <p>Selamat datang di aplikasi manajemen buku sederhana.</p>
      </div>
    </div>
  );
}