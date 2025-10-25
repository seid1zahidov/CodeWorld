// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/index.tsx";
import LandingPage from "./pages/LandingPage.tsx";

function App() {
  return (
    <BrowserRouter> {/* <- Yalnız burada */}
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
