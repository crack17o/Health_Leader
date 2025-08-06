import Navigation from '../../molecules/Navigation';
import './Header.css';

const Header = ({ currentPage, onNavigate }) => {
  return (
    <header className="header">
      <Navigation currentPage={currentPage} onNavigate={onNavigate} />
    </header>
  );
};

export default Header;
