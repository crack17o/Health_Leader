import { useState, useMemo } from 'react';
import DiseaseCard from '../components/molecules/DiseaseCard';
import SearchFilter from '../components/molecules/SearchFilter';
import { diseases, categories } from '../data/diseases';
import './DiseasesPage.css';

const DiseasesPage = ({ onViewDiseaseDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');

  const filteredDiseases = useMemo(() => {
    return diseases.filter(disease => {
      const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           disease.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           disease.symptoms.some(symptom => 
                             symptom.toLowerCase().includes(searchTerm.toLowerCase())
                           );
      
      const matchesCategory = selectedCategory === 'Toutes' || 
                             disease.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="diseases-page">
      <div className="diseases-page__header">
        <h1 className="diseases-page__title">Base de données des maladies</h1>
        <p className="diseases-page__subtitle">
          Explorez notre collection complète de maladies, leurs symptômes et traitements
        </p>
      </div>

      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
      />

      <div className="diseases-page__results">
        <div className="diseases-page__results-header">
          <h2>
            {filteredDiseases.length} maladie{filteredDiseases.length > 1 ? 's' : ''} trouvée{filteredDiseases.length > 1 ? 's' : ''}
            {selectedCategory !== 'Toutes' && ` dans la catégorie "${selectedCategory}"`}
            {searchTerm && ` pour "${searchTerm}"`}
          </h2>
        </div>

        {filteredDiseases.length === 0 ? (
          <div className="diseases-page__no-results">
            <div className="diseases-page__no-results-content">
              <span className="diseases-page__no-results-icon">🔍</span>
              <h3>Aucune maladie trouvée</h3>
              <p>
                Essayez de modifier vos critères de recherche ou de sélectionner une autre catégorie.
              </p>
            </div>
          </div>
        ) : (
          <div className="diseases-page__grid">
            {filteredDiseases.map(disease => (
              <DiseaseCard
                key={disease.id}
                disease={disease}
                onViewDetails={onViewDiseaseDetails}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseasesPage;
