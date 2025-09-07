import Navigation from '../Navigation/Navigation.jsx';

const Header = () => (
  <header className='bg-badges'>
    <div className='w-full max-w-[1440px] mx-auto py-7 px-16 flex items-center gap-[450px]'>
      <a href="/">
        <img alt='logo' src='/Logo.png' />
      </a>
      <Navigation/>
    </div>
  </header>
);

export default Header;
