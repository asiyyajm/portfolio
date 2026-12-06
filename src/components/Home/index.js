import { Link } from 'react-router-dom';
import LogoTitle from '../../assets/images/logo-a.png';
import AnimatedLetters from '../AnimatedLetters';
import OrbitLogo from './OrbitLogo';
import './index.scss';

const Home = () => {
  return (
    <div className="container home-page">
      <div className="text-zone">
        <h1>
          <AnimatedLetters
            letterClass="text-animate-hover"
            strArray={Array.from('Hi,')}
          />
          <br />
          <AnimatedLetters
            letterClass="text-animate-hover"
            strArray={Array.from("I'm")}
          />
          {' '}
          <img src={LogoTitle} alt="A" />
          <AnimatedLetters
            letterClass="text-animate-hover"
            strArray={Array.from('siya')}
          />
          <br />
          <AnimatedLetters
            letterClass="text-animate-hover"
            strArray={Array.from('Software Engineer')}
          />
        </h1>

        <h2>Full stack developer | AI researcher</h2>

        <Link to="/contact" className="flat-button">
          Contact me
        </Link>
      </div>

      <OrbitLogo />
    </div>
  );
};

export default Home;