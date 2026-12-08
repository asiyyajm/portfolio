import { Link, NavLink } from 'react-router-dom'
import './index.scss';
import LogoS from '../../assets/images/logo-s.png'
import LogoSubtitle from '../../assets/images/logo_sub.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faFolderOpen, faHome } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';


const Sidebar = () => (
    <div className='nav-bar'>
        <Link className='logo' to="/">
            <img src={LogoS} alt="logo" />
            <img className="sub-logo" src={LogoSubtitle} alt="asiya" />
        </Link>
        <nav>
            <NavLink exact="true" activeclassname="active" to="/">
                <FontAwesomeIcon icon={faHome} color="#ffffff" />
            </NavLink>
            <NavLink to="/projects" className="projects-link" aria-label="Projects">
                <FontAwesomeIcon icon={faFolderOpen} color="#ffffff" />
            </NavLink>
            <NavLink exact="true" activeclassname="active" className="contact-link" to="/contact">
                <FontAwesomeIcon icon={faEnvelope} color="#ffffff" />
            </NavLink>
        </nav>
        <ul>
            <li>
                <a
                target="_blank"
                rel="noreferrer"
                href="https://www.linkedin.com/in/asiyaj"
                >
                    <FontAwesomeIcon icon={faLinkedin} color="#ffffff" />
                </a>
            </li>
             <li>
                <a
                target="_blank"
                rel="noreferrer"
                href="https://github.com/asiyyajm"
                >
                    <FontAwesomeIcon icon={faGithub} color="#ffffff" />
                </a>
            </li>

        </ul>
    </div>
)
     


export default Sidebar