import Button from '../components/atoms/Button';
import Card from '../components/atoms/Card';
import Icon from '../components/atoms/Icon';
import './ContactPage.css';

const ContactPage = () => {
  const contactMethods = [
    {
      icon: 'contact',
      title: 'Email',
      content: 'contact@healthleader.com',
      description: 'Pour toutes vos questions générales'
    },
    {
      icon: 'stethoscope',
      title: 'Support médical',
      content: 'medical@healthleader.com',
      description: 'Pour les questions médicales spécialisées'
    },
    {
      icon: 'info',
      title: 'Support technique',
      content: 'tech@healthleader.com',
      description: 'Pour l\'aide technique et les bugs'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici on ajouterait la logique d'envoi du formulaire
    alert('Message envoyé! Nous vous répondrons dans les plus brefs délais.');
  };

  return (
    <div className="contact-page">
      <div className="contact-page__hero">
        <Icon name="contact" size="xl" color="primary" />
        <h1 className="contact-page__title">Contactez-nous</h1>
        <p className="contact-page__subtitle">
          Notre équipe est là pour vous aider. N'hésitez pas à nous contacter pour toute question ou suggestion.
        </p>
      </div>

      <div className="contact-page__content">
        <div className="contact-page__methods">
          <h2>Moyens de contact</h2>
          <div className="contact-page__methods-grid">
            {contactMethods.map((method, index) => (
              <Card key={index} variant="default" padding="large" hover>
                <div className="contact-page__method">
                  <div className="contact-page__method-icon">
                    <Icon name={method.icon} size="large" color="primary" />
                  </div>
                  <div className="contact-page__method-content">
                    <h3>{method.title}</h3>
                    <p className="contact-page__method-contact">{method.content}</p>
                    <p className="contact-page__method-description">{method.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="contact-page__form-section">
          <Card variant="highlight" padding="large">
            <h2>Envoyez-nous un message</h2>
            <form className="contact-page__form" onSubmit={handleSubmit}>
              <div className="contact-page__form-row">
                <div className="contact-page__form-field">
                  <label htmlFor="name">Nom complet *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="contact-page__input"
                  />
                </div>
                <div className="contact-page__form-field">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="contact-page__input"
                  />
                </div>
              </div>

              <div className="contact-page__form-field">
                <label htmlFor="profession">Profession</label>
                <select id="profession" name="profession" className="contact-page__input">
                  <option value="">Sélectionnez votre profession</option>
                  <option value="medecin">Médecin</option>
                  <option value="infirmier">Infirmier(e)</option>
                  <option value="pharmacien">Pharmacien(ne)</option>
                  <option value="etudiant">Étudiant en médecine</option>
                  <option value="chercheur">Chercheur</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className="contact-page__form-field">
                <label htmlFor="subject">Sujet *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="contact-page__input"
                />
              </div>

              <div className="contact-page__form-field">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  className="contact-page__textarea"
                ></textarea>
              </div>

              <div className="contact-page__form-actions">
                <Button 
                  type="submit" 
                  variant="primary" 
                  size="large"
                  icon={<Icon name="arrow" size="small" />}
                >
                  Envoyer le message
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>

      <div className="contact-page__info">
        <Card variant="default" padding="large">
          <div className="contact-page__info-content">
            <h3>📍 Informations supplémentaires</h3>
            <div className="contact-page__info-grid">
              <div className="contact-page__info-item">
                <h4>⏰ Heures de support</h4>
                <p>Lundi - Vendredi: 9h00 - 18h00</p>
                <p>Samedi: 10h00 - 16h00</p>
              </div>
              <div className="contact-page__info-item">
                <h4>🌍 Langues supportées</h4>
                <p>Français, Anglais, Espagnol</p>
              </div>
              <div className="contact-page__info-item">
                <h4>⚡ Temps de réponse</h4>
                <p>Moins de 24 heures en moyenne</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ContactPage;
