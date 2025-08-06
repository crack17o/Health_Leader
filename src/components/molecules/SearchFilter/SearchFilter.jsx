import { useState } from 'react';
import Button from '../../atoms/Button';
import Icon from '../../atoms/Icon';
import './SearchFilter.css';

const SearchFilter = ({ 
  searchTerm, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange, 
  categories 
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="search-filter">
      <div className="search-filter__search">
        <div className="search-filter__input-container">
          <Icon name="search" size="small" color="secondary" />
          <input
            type="text"
            placeholder="Rechercher une maladie..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-filter__input"
          />
        </div>
      </div>
      
      <div className="search-filter__filters">
        <Button
          variant="secondary"
          size="small"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          icon={<Icon name="filter" size="small" />}
        >
          Filtres
        </Button>
        
        {isFilterOpen && (
          <div className="search-filter__dropdown">
            <h4>Catégories</h4>
            <div className="search-filter__categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`search-filter__category ${
                    selectedCategory === category ? 'search-filter__category--active' : ''
                  }`}
                  onClick={() => onCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;
