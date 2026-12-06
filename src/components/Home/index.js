import { Link } from 'react-router-dom';
import LogoTitle from '../../assets/images/logo-a.png';
import AnimatedLetters from '../AnimatedLetters';
import OrbitLogo from './OrbitLogo';
import Topography from './Topography';
import './index.scss';

const Home = () => {
  return (
    <div className="container home-page">
      <div className="home-topography" aria-hidden="true">
        <Topography
          color="#4f7cff"
          lineCount={22}
          lineWidth={1.2}
          elevation={1}
          foreground={0.2}
          tilt={32}
          speed={0.25}
          direction="forward"
          glow={0.6}
          depthOfField={0.4}
          fog={0.35}
          hoverEffect="lift"
          clickEffect="pulse"
          majorLines
          scale={1}
          detail={0.35}
          morph={0.2}
          brightness={1}
          markers="none"
          glitch={0}
          opacity={0.35}
          mouseInteraction
          mouseRadius={1}
          mouseStrength={0.6}
          trail={0.3}
          parallax={0.5}
          intro
          lightMode={false}
        />
      </div>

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
            strArray={Array.from('Computer Scientist')}
          />
        </h1>

        <h2>Software Engineer | Full stack developer | AI researcher</h2>

        <Link to="/contact" className="flat-button">
          Contact me
        </Link>
      </div>

      <OrbitLogo />
    </div>
  );
};

export default Home;