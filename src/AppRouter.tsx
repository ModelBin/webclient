import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import './styles/components/PageTransition.css'
import RequireAuth from "./components/RequireAuth";
import GuestOnly from "./components/GuestOnly";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyModels from './pages/MyModels'
import Shared from "./pages/Shared";
import Public from "./pages/Public";
import PrintRequests from "./pages/PrintRequests";
import Upload from "./pages/Upload";
// import NewPage from './pages/NewPage'

export default function AppRouter() {
    const location = useLocation()

    return (
        // key sorgt dafür, dass der Wrapper bei jedem Seitenwechsel neu gemountet wird
        // und die Einblend-Animation erneut abläuft
        <div key={location.pathname} className="page-transition">
            <Routes location={location}>
                {/* Nur für Nicht-Angemeldete */}
                <Route element={<GuestOnly />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                {/* Nur für Angemeldete, sonst Weiterleitung zu /login */}
                <Route element={<RequireAuth />}>
                    <Route path="/" element={<MyModels />} />
                    <Route path="/shared" element={<Shared />} />
                    <Route path="/public" element={<Public />} />
                    <Route path="/printrequests" element={<PrintRequests />} />
                    <Route path="/upload" element={<Upload />} />
                    {/* <Route path="/newpage" element={<NewPage />} /> */}
                </Route>

                {/* Unbekannte URLs */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    )
}
