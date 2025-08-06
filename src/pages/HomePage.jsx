import Button from '../components/atoms/Button';
import Card from '../components/atoms/Card';
import Icon from '../components/atoms/Icon';
import './HomePage.css';

const HomePage = ({ onNavigate }) => {
  const stats = [
    { label: 'Maladies répertoriées', value: '5+', icon: 'medical' },
    { label: 'Catégories', value: '5', icon: 'filter' },
    { label: 'Symptômes', value: '30+', icon: 'symptoms' },
    { label: 'Traitements', value: '25+', icon: 'treatment' }
  ];

  const features = [
    {
      icon: 'search',
      title: 'Recherche rapide',
      description: 'Trouvez rapidement une maladie par nom ou symptôme'
    },
    {
      icon: 'filter',
      title: 'Filtrage avancé',
      description: 'Filtrez par catégorie pour affiner votre recherche'
    },
    {
      icon: 'symptoms',
      title: 'Symptômes détaillés',
      description: 'Liste complète des symptômes pour chaque maladie'
    },
    {
      icon: 'treatment',
      title: 'Traitements recommandés',
      description: 'Protocoles de traitement et mesures préventives'
    }
  ];

  return (
    <div className="home-page">
      <section className="home-page__hero">
        <div className="home-page__hero-content">
          <Icon name="medical" size="xl" color="primary" />
          <h1 className="home-page__title">Health Leader</h1>
          <p className="home-page__subtitle">
            Votre référence médicale complète pour l'identification et le traitement des maladies
          </p>
          <div className="home-page__actions">
            <Button 
              variant="primary" 
              size="large"
              onClick={() => onNavigate('diseases')}
              icon={<Icon name="stethoscope" size="small" />}
            >
              Explorer les maladies
            </Button>
            <Button 
              variant="secondary" 
              size="large"
              onClick={() => onNavigate('about')}
              icon={<Icon name="info" size="small" />}
            >
              En savoir plus
            </Button>
          </div>
        </div>
      </section>

      <section className="home-page__stats">
        <div className="home-page__stats-grid">
          {stats.map((stat, index) => (
            <Card key={index} variant="highlight" padding="medium" className="home-page__stat-card">
              <div className="home-page__stat">
                <Icon name={stat.icon} size="large" color="primary" />
                <div className="home-page__stat-content">
                  <div className="home-page__stat-value">{stat.value}</div>
                  <div className="home-page__stat-label">{stat.label}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="home-page__features">
        <h2 className="home-page__section-title">Fonctionnalités principales</h2>
        <div className="home-page__features-grid">
          {features.map((feature, index) => (
            <Card key={index} variant="default" padding="large" hover className="home-page__feature-card">
              <div className="home-page__feature">
                <div className="home-page__feature-icon">
                  <Icon name={feature.icon} size="large" color="primary" />
                </div>
                <h3 className="home-page__feature-title">{feature.title}</h3>
                <p className="home-page__feature-description">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="home-page__cta">
        <Card variant="primary" padding="large" className="home-page__cta-card">
          <div className="home-page__cta-content">
            <h2>Prêt à commencer ?</h2>
            <p>Explorez notre base de données complète de maladies et leurs traitements</p>
            <Button 
              variant="secondary" 
              size="large"
              onClick={() => onNavigate('diseases')}
              icon={<Icon name="chevronRight" size="small" />}
            >
              Commencer maintenant
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
};

export default HomePage;
