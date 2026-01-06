import { NavLink } from 'react-router-dom'
import './Header.css'

function Header() {
    return (
        <nav>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/contacts">Contacts</NavLink>
            <NavLink to="/portfolio">Portfolio</NavLink>
        </nav>
    )
}

export default Header
