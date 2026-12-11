import { BrowserRouter } from 'react-router-dom'
import AppRouter from './AppRouter'
import NavBar from './components/NavBar'
import AuthProvider from './auth/AuthProvider'

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <NavBar />
                <AppRouter />
            </AuthProvider>
        </BrowserRouter>
    )
}
