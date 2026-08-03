import { NavLink } from "react-router-dom"
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
      <nav>
        <ul className="ul_list">
            <li>
                <NavLink to='/'>Home</NavLink>
            </li>
            <li>
                <NavLink to='/admin'>Admin</NavLink>
            </li>
            <li>
                <NavLink to='/articles'>Articles</NavLink>
            </li>
            <li>
                <NavLink to='/contact'>Contact</NavLink>
            </li>
            <li>
                <NavLink to='/products'>Products</NavLink>
            </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
