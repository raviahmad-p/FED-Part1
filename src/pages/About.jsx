import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Tentang</h1>
        <p>Aplikasi ini dibuat untuk tugas frontend React.</p>
      </div>
    </div>
  );
}