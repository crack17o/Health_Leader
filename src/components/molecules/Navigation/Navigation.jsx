import { useState, useEffect, useRef } from 'react';
import Button from '../../atoms/Button';
import Icon from '../../atoms/Icon';
import './Navigation.css';

const Navigation = ({ currentPage, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  
  const navigationItems = [
    { id: 'home', label: 'Accueil', icon: 'home' },
    { id: 'diseases', label: 'Maladies', icon: 'stethoscope' },
    { id: 'about', label: 'À propos', icon: 'info' },
    { id: 'contact', label: 'Contact', icon: 'contact' }
  ];

  const handleNavigate = (pageId) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
  };

  // Fermer le menu mobile quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="navigation" ref={mobileMenuRef}>
      <div className="navigation__container">
        <div className="navigation__brand">
          <Icon name="medical" size="large" color="primary" />
          <span className="navigation__title">Health Leader</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="navigation__menu">
          {navigationItems.map((item) => (
            <Button
              key={item.id}
              variant={currentPage === item.id ? 'primary' : 'ghost'}
              size="small"
              onClick={() => handleNavigate(item.id)}
              icon={<Icon name={item.icon} size="small" />}
            >
              {item.label}
            </Button>
          ))}
        </div>
        
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="small"
          className="navigation__mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          icon={<Icon name={isMobileMenuOpen ? 'close' : 'menu'} size="small" />}
        />
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="navigation__mobile-menu">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`navigation__mobile-item ${
                currentPage === item.id ? 'navigation__mobile-item--active' : ''
              }`}
              onClick={() => handleNavigate(item.id)}
            >
              <Icon name={item.icon} size="small" color={currentPage === item.id ? 'white' : 'primary'} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
