import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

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
    const [displayLocation, setDisplayLocation] = useState(location)
    const [isExiting, setIsExiting] = useState(false)

    useEffect(() => {
        if (location.pathname === displayLocation.pathname) return

        setIsExiting(true)
        const timeout = window.setTimeout(() => {
            setDisplayLocation(location)
            setIsExiting(false)
            window.scrollTo({ top: 0 })
        }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250)

        return () => window.clearTimeout(timeout)
    }, [location, displayLocation.pathname])

    return (
        // key sorgt dafür, dass der neue Wrapper bei jedem Seitenwechsel neu gemountet wird
        // und die Einblend-Animation erneut abläuft
        <div
            key={displayLocation.pathname}
            className={`page-transition${isExiting ? ' page-transition-exit' : ''}`}
        >
            <Routes location={displayLocation}>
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
