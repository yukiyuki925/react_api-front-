import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ROUTES } from "./const";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.CREATE} element={<CreatePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
