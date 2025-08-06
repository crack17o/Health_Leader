import Card from '../components/atoms/Card';
import Icon from '../components/atoms/Icon';
import './AboutPage.css';

const AboutPage = () => {
  const features = [
    {
      icon: 'medical',
      title: 'Base de données complète',
      description: 'Collection exhaustive de maladies avec symptômes détaillés et traitements recommandés'
    },
    {
      icon: 'search',
      title: 'Recherche intelligente',
      description: 'Système de recherche avancé permettant de trouver rapidement les informations pertinentes'
    },
    {
      icon: 'treatment',
      title: 'Protocoles de traitement',
      description: 'Recommandations thérapeutiques basées sur les meilleures pratiques médicales'
    },
    {
      icon: 'prevention',
      title: 'Mesures préventives',
      description: 'Conseils et stratégies pour prévenir les maladies et maintenir une bonne santé'
    }
  ];

  const team = [
    {
      name: 'Dr. Marie',
      role: 'Directrice médicale',
      description: 'Spécialiste en médecine interne avec 15 ans d\'expérience'
    },
    {
      name: 'Dr. Aron',
      role: 'Consultant expert',
      description: 'Infectiologue reconnu, auteur de nombreuses publications'
    },
    {
      name: 'Dan Beze',
      role: 'Développeur principal',
      description: 'Expert en technologies de santé numérique'
    }
  ];

  return (
    <div className="about-page">
      <div className="about-page__hero">
        <Icon name="info" size="xl" color="primary" />
        <h1 className="about-page__title">À propos de Health Leader</h1>
        <p className="about-page__subtitle">
          Votre référence médicale de confiance pour l'identification, le diagnostic et le traitement des maladies
        </p>
      </div>

      <section className="about-page__mission">
        <Card variant="highlight" padding="large">
          <div className="about-page__mission-content">
            <h2>Notre Mission</h2>
            <p>
              Health Leader a été créé dans le but de fournir aux professionnels de santé et aux étudiants 
              en médecine un accès rapide et fiable à une base de données complète de maladies. Notre plateforme 
              centralise les informations essentielles sur les symptômes, les traitements et les mesures préventives 
              pour faciliter la prise de décision clinique.
            </p>
            <p>
              Nous croyons que l'accès à une information médicale de qualité est fundamental pour améliorer 
              les soins de santé et les résultats pour les patients.
            </p>
          </div>
        </Card>
      </section>

      <section className="about-page__features">
        <h2 className="about-page__section-title">Nos Fonctionnalités</h2>
        <div className="about-page__features-grid">
          {features.map((feature, index) => (
            <Card key={index} variant="default" padding="large" hover>
              <div className="about-page__feature">
                <div className="about-page__feature-icon">
                  <Icon name={feature.icon} size="large" color="primary" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="about-page__team">
        <h2 className="about-page__section-title">Notre Équipe</h2>
        <div className="about-page__team-grid">
          {team.map((member, index) => (
            <Card key={index} variant="default" padding="large">
              <div className="about-page__team-member">
                <div className="about-page__team-avatar">
                  <Icon name="doctor" size="large" color="primary" />
                </div>
                <h3>{member.name}</h3>
                <h4>{member.role}</h4>
                <p>{member.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="about-page__values">
        <Card variant="primary" padding="large">
          <div className="about-page__values-content">
            <h2>Nos Valeurs</h2>
            <div className="about-page__values-grid">
              <div className="about-page__value">
                <h3><Icon name="stethoscope" size="small" color="primary" /> Précision</h3>
                <p>Informations médicales vérifiées et mises à jour régulièrement</p>
              </div>
              <div className="about-page__value">
                <h3><Icon name="biotech" size="small" color="primary" /> Innovation</h3>
                <p>Technologies modernes pour une expérience utilisateur optimale</p>
              </div>
              <div className="about-page__value">
                <h3><Icon name="handwash" size="small" color="primary" /> Collaboration</h3>
                <p>Travail en étroite collaboration avec des experts médicaux</p>
              </div>
              <div className="about-page__value">
                <h3><Icon name="book" size="small" color="primary" /> Éducation</h3>
                <p>Engagement envers la formation continue des professionnels de santé</p>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
};

export default AboutPage;
