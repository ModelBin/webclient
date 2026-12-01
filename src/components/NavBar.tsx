import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/components/NavBar.css'
import Logo from '../assets/logo/ModelBin.png'

import Cube from '../assets/icons/Cube.svg'
import Share from '../assets/icons/Share.svg'
import Public from '../assets/icons/Public.svg'
import Printer from '../assets/icons/Printer.svg'
import Upload from '../assets/icons/Upload.svg'
import Bell from '../assets/icons/Bell.svg'
import Profile from '../assets/icons/Profile.svg'

export default function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false)

    // Logo ausblenden, sobald die Seite ein Stück gescrollt wurde
    const [scrolled, setScrolled] = useState(() => window.scrollY > 10)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (!menuOpen) return

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false)
        }

        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [menuOpen])

    return (
        <>
            <div className={`brand${scrolled ? ' hidden' : ''}`}>
                <img src={Logo} alt="ModelBin" className="logo" />
                <h1 className='brand-text'>ModelBin</h1>
            </div>
            
            <div className={`navbar${menuOpen ? ' menu-open' : ''}`}>
                <div className="nav-items" id="primary-navigation">
                    <NavLink to="/" end onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
                        <img src={Cube} alt="" className="home-icon" />
                        <p className="label">Meine Modelle</p>
                    </NavLink>
                    <NavLink to="/shared" onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
                        <img src={Share} alt="" className="home-icon" />
                        <p className="label">Für mich geteilt</p>
                    </NavLink>
                    <NavLink to="/public" onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
                        <img src={Public} alt="" className="home-icon" />
                        <p className="label">Öffentlich</p>
                    </NavLink>
                    <NavLink to="/printrequests" onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
                        <img src={Printer} alt="" className="home-icon" />
                        <p className="label">Druckaufträge</p>
                    </NavLink>
                    <NavLink to="/upload" onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
                        <img src={Upload} alt="" className="home-icon" />
                        <p className="label">Hochladen</p>
                    </NavLink>
                </div>
                <button
                    className="menu-toggle"
                    type="button"
                    aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            <div className="navbar-profile">
                <button className="notifications" aria-label="Benachrichtigungen">
                    <img src={Bell} alt="" />
                </button>
                <button className="profile" aria-label="Profil">
                    <img src={Profile} alt="" />
                </button>
            </div>
        </>
    )
}