import { useEffect } from 'react';
import logo from './logo2.png';
import './style.css'

const Splash = ({ Finish }) => {
  useEffect(() => {
    const timer = setTimeout(Finish, 2000);
    return () => clearTimeout(timer);
  }, [Finish]);

  return (
    <div className='logo-container'>
      <img src={logo} className='logo' id='start-page' />
    </div>
  );
};

export default Splash;
