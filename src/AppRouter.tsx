import { Routes, Route, useLocation } from "react-router-dom";

import './styles/components/PageTransition.css'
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
                <Route path="/" element={<MyModels />} />
                <Route path="/shared" element={<Shared />} />
                <Route path="/public" element={<Public />} />
                <Route path="/printrequests" element={<PrintRequests />} />
                <Route path="/upload" element={<Upload />} />
                {/* <Route path="/newpage" element={<NewPage />} /> */}
            </Routes>
        </div>
    )
}