import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ROUTES } from "./const";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import TaskDetailPage from "./pages/TaskDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.CREATE} element={<CreatePage />} />
        <Route path={ROUTES.EDIT} element={<TaskDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
