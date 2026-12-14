import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

const Legal = lazy(() => import("./pages/Legal"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <p role="status" className="p-6">
            Loading...
          </p>
        }
      >
        <Routes>
          <Route index element={<Home />} />
          <Route path="terms" element={<Legal page="terms" />} />
          <Route path="privacy" element={<Legal page="privacy" />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
