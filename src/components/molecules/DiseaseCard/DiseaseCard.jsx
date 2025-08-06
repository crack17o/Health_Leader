import Card from '../../atoms/Card';
import Button from '../../atoms/Button';
import Icon from '../../atoms/Icon';
import './DiseaseCard.css';

const DiseaseCard = ({ disease, onViewDetails }) => {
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

  return (
    <Card variant="default" hover shadow className="disease-card">
      <div className="disease-card__header">
        <div className="disease-card__icon">
          <Icon name={getCategoryIcon(disease.category)} size="large" color="primary" />
        </div>
        <div className="disease-card__info">
          <h3 className="disease-card__title">{disease.name}</h3>
          <span className="disease-card__category">{disease.category}</span>
        </div>
      </div>
      
      <p className="disease-card__description">
        {disease.shortDescription}
      </p>
      
      <div className="disease-card__meta">
        <div className="disease-card__meta-item">
          <Icon name="time" size="small" color="secondary" />
          <span>Durée: {disease.duration}</span>
        </div>
        <div className="disease-card__meta-item">
          <Icon name="severity" size="small" color={getSeverityColor(disease.severity)} />
          <span>Sévérité: {disease.severity}</span>
        </div>
      </div>
      
      <div className="disease-card__symptoms">
        <h4>
          <Icon name="symptoms" size="small" color="primary" />
          Symptômes principaux:
        </h4>
        <ul>
          {disease.symptoms.slice(0, 3).map((symptom, index) => (
            <li key={index}>{symptom}</li>
          ))}
          {disease.symptoms.length > 3 && (
            <li className="disease-card__more">
              +{disease.symptoms.length - 3} autres symptômes
            </li>
          )}
        </ul>
      </div>
      
      <div className="disease-card__actions">
        <Button 
          variant="primary" 
          size="small"
          onClick={() => onViewDetails(disease.id)}
          icon={<Icon name="eye" size="small" />}
        >
          Voir détails
        </Button>
      </div>
    </Card>
  );
};

export default DiseaseCard;
