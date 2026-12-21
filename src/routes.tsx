import { createBrowserRouter } from "react-router";
import GalleryCategoryPage from "./pages/GalleryCategoryPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/galeria/:categorySlug", element: <GalleryCategoryPage /> },
  { path: "*", element: <NotFoundPage /> },
]);
