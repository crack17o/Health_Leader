import Icon from '../../atoms/Icon';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <Icon name="medical" size="medium" color="primary" />
          <span className="footer__title">Health Leader</span>
        </div>
        
        <div className="footer__content">
          <p className="footer__description">
            Base de données médicale complète pour professionnels de santé
          </p>
          
          <div className="footer__links">
            <a href="#privacy" className="footer__link">Confidentialité</a>
            <a href="#terms" className="footer__link">Conditions d'utilisation</a>
            <a href="#help" className="footer__link">Aide</a>
          </div>
        </div>
        
        <div className="footer__bottom">
          <p>&copy; {currentYear} Health Leader. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
