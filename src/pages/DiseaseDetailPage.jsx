import Button from '../components/atoms/Button';
import Card from '../components/atoms/Card';
import Icon from '../components/atoms/Icon';
import { diseases } from '../data/diseases';
import './DiseaseDetailPage.css';

const DiseaseDetailPage = ({ diseaseId, onBack }) => {
  const disease = diseases.find(d => d.id === parseInt(diseaseId));

  const getCategoryIcon = (category) => {
    const categoryIcons = {
      'Infectieuse': 'coronavirus',
      'Cardiovasculaire': 'heartbeat',
      'Métabolique': 'bloodtype',
      'Neurologique': 'brain',
      'Respiratoire': 'lungs'
    };
    return categoryIcons[category] || 'medical';
  };

  const getSeverityColor = (severity) => {
    if (severity.includes('sévère')) return 'danger';
    if (severity.includes('Modérée')) return 'warning';
    return 'success';
  };

  if (!disease) {
    return (
      <div className="disease-detail-page">
        <div className="disease-detail-page__error">
          <Icon name="warning" size="xl" color="danger" />
          <h2>Maladie introuvable</h2>
          <p>La maladie demandée n'existe pas dans notre base de données.</p>
          <Button variant="primary" onClick={onBack} icon={<Icon name="back" size="small" />}>
            Retour à la liste
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="disease-detail-page">
      <div className="disease-detail-page__header">
        <Button 
          variant="ghost" 
          size="small" 
          onClick={onBack}
          icon={<Icon name="back" size="small" />}
        >
          Retour à la liste
        </Button>
      </div>

      <div className="disease-detail-page__hero">
        <div className="disease-detail-page__hero-icon">
          <Icon name={getCategoryIcon(disease.category)} size="xxl" color="primary" />
        </div>
        <div className="disease-detail-page__hero-content">
          <h1 className="disease-detail-page__title">{disease.name}</h1>
          <span className="disease-detail-page__category">{disease.category}</span>
          <p className="disease-detail-page__description">{disease.shortDescription}</p>
        </div>
      </div>

      <div className="disease-detail-page__meta">
        <Card variant="highlight" padding="medium">
          <div className="disease-detail-page__meta-grid">
            <div className="disease-detail-page__meta-item">
              <Icon name="time" size="medium" color="primary" />
              <div>
                <h4>Durée</h4>
                <p>{disease.duration}</p>
              </div>
            </div>
            <div className="disease-detail-page__meta-item">
              <Icon name="severity" size="medium" color={getSeverityColor(disease.severity)} />
              <div>
                <h4>Sévérité</h4>
                <p>{disease.severity}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="disease-detail-page__content">
        <div className="disease-detail-page__section">
          <Card variant="default" padding="large">
            <div className="disease-detail-page__section-header">
              <Icon name="symptoms" size="large" color="primary" />
              <h2>Symptômes</h2>
            </div>
            <ul className="disease-detail-page__list">
              {disease.symptoms.map((symptom, index) => (
                <li key={index}>{symptom}</li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="disease-detail-page__section">
          <Card variant="default" padding="large">
            <div className="disease-detail-page__section-header">
              <Icon name="treatment" size="large" color="primary" />
              <h2>Traitements</h2>
            </div>
            <ul className="disease-detail-page__list">
              {disease.treatments.map((treatment, index) => (
                <li key={index}>{treatment}</li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="disease-detail-page__section">
          <Card variant="default" padding="large">
            <div className="disease-detail-page__section-header">
              <Icon name="prevention" size="large" color="primary" />
              <h2>Prévention</h2>
            </div>
            <ul className="disease-detail-page__list">
              {disease.prevention.map((prevention, index) => (
                <li key={index}>{prevention}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetailPage;
