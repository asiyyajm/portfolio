import LogoTitle from '../../assets/images/logo-a.png';
import { Link } from 'react-router-dom';
import './index.scss';

const Home = () => {
  return (
    <div className="container home-page">
      <div className="text-zone">
        <h1>
          Hi,
          <br />
          I'm <img src={LogoTitle} alt="A" />siya
          <br />
          
        </h1>

        <h2>Software Engineer | Full stack developer | AI researcher</h2>

        <Link to="/contact" className="flat-button">
          Contact me!
        </Link>
      </div>
    </div>
  );
};

export default Home;