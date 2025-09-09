import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./index.css";
import App from "./App.jsx";
import SpiningWheel from "./pages/spiningWheel/SpiningWheel.jsx";
import NotFound from "./pages/NotFound.jsx";
import DashBoard from "./pages/Dasboard/DashBoard.jsx";
import UserForm from "./pages/userForm/UserForm.jsx";
import PrizeForm from "./components/prizeForm/PrizeForm.jsx";
import PrizeList from "./components/prizeList/PrizeList.jsx";
import Users from "./components/usersList/Users.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<UserForm />} />
        <Route path="spiningWheel" element={<SpiningWheel />} />

        <Route path="dashboard/99813187/" element={<DashBoard />}>
          <Route index element={<PrizeList />} />

          <Route path="prizeForm" element={<PrizeForm />} />
          <Route path="prizeList" element={<PrizeList />} />
          <Route path="usersList" element={<Users />} />
        </Route>

        <Route path="/notFound" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/notFound" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
