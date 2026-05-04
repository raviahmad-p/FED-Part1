import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function BookDetail() {
  const { id } = useParams();

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>📖 Detail Buku</h1>
        <p>ID Buku: {id}</p>
      </div>
    </div>
  );
}