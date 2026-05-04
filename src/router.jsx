import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/books", element: <Books /> },
  { path: "/books/:id", element: <BookDetail /> },
  { path: "/about", element: <About /> },
  { path: "*", element: <NotFound /> },
]);