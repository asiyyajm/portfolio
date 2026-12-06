import logo from '../../assets/images/logo-s.png';
import './OrbitLogo.scss';

export default function OrbitLogo() {
  return (
    <div className="orbit-logo" aria-hidden="true">
      <img className="orbit-logo__eye" src={logo} alt="" />

      <div className="orbit-logo__letters">
        <img className="orbit-logo__a orbit-logo__a--top" src={logo} alt="" />
        <img className="orbit-logo__a orbit-logo__a--bottom" src={logo} alt="" />
      </div>
    </div>
  );
}