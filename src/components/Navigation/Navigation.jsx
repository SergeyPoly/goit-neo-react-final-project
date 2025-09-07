import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

const buildLinkClass = ({ isActive }) => {
  return clsx('font-medium', isActive && 'text-button-hover');
};

const Navigation = () => (
  <nav className='flex gap-8'>
    <NavLink to="/" className={buildLinkClass}>
      Home
    </NavLink>
    <NavLink to="/catalog" className={buildLinkClass}>
      Catalog
    </NavLink>
  </nav>
);

export default Navigation;
