import React from 'react';
import './Merchants.css';

// Import real farm images
const farmImages = {
  organic: 'https://images.unsplash.com/photo-1597848212624-e6d4bd7d907d?w=400&h=300&fit=crop',
  dairy: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
  orchard: 'https://images.unsplash.com/photo-1570913149826-2f7d4bce4995?w=400&h=300&fit=crop',
  vegetable: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
  poultry: 'https://images.unsplash.com/photo-1589923189623-c-79f-a-4e-87-8-e-9-eb-9-d-2-9-d-3?w=400&h=300&fit=crop',
  flowers: 'https://images.unsplash.com/photo-1463320721488-78966a53ab8e?w=400&h=300&fit=crop'
};

function Merchants() {
  const farmData = [
    {
      id: 1,
      isFavorite: true,
      type: "Organic Farm Stay",
      location: "Nashik, Maharashtra",
      price: "14,461",
      duration: "2 nights",
      rating: 4.92,
      reviews: 128,
      image: farmImages.organic,
      category: "organic"
    },
    {
      id: 2,
      isFavorite: false,
      type: "Dairy Farm Experience",
      location: "Pune, Maharashtra", 
      price: "15,587",
      duration: "2 nights",
      rating: 4.83,
      reviews: 94,
      image: farmImages.dairy,
      category: "dairy"
    },
    {
      id: 3,
      isFavorite: true,
      type: "Fruit Orchard Retreat",
      location: "Nagpur, Maharashtra",
      price: "14,736", 
      duration: "2 nights",
      rating: 4.34,
      reviews: 76,
      image: farmImages.orchard,
      category: "orchard"
    },
    {
      id: 4,
      isFavorite: false,
      type: "Vegetable Farm Stay",
      location: "Satara, Maharashtra",
      price: "16,505",
      duration: "2 nights", 
      rating: 4.39,
      reviews: 112,
      image: farmImages.vegetable,
      category: "vegetable"
    },
    {
      id: 5,
      isFavorite: true,
      type: "Poultry Farm Experience", 
      location: "Kolhapur, Maharashtra",
      price: "15,819",
      duration: "2 nights",
      rating: 4.37,
      reviews: 88,
      image: farmImages.poultry,
      category: "poultry"
    },
    {
      id: 6,
      isFavorite: false,
      type: "Floriculture Farm",
      location: "Sangli, Maharashtra",
      price: "18,460",
      duration: "2 nights",
      rating: 4.35,
      reviews: 67,
      image: farmImages.flowers,
      category: "flowers"
    }
  ];

  const toggleFavorite = (id) => {
    // Handle favorite toggle - will be connected to backend
    console.log('Toggle favorite:', id);
  };

  return (
    <div className="farm-listings">
      {/* Header Section */}
      <div className="listings-header">
        <div>
          <h1>Popular farms in Maharashtra</h1>
          <p>Experience authentic farm life with modern comforts</p>
        </div>
        <button className="show-all-btn">Show all</button>
      </div>

      {/* Farm Listings Grid */}
      <div className="farm-grid">
        {farmData.map((farm) => (
          <div key={farm.id} className="farm-card">
            {/* Farm Image with Favorite Button */}
            <div className="farm-image-container">
              <img 
                src={farm.image} 
                alt={farm.type}
                className="farm-image"
                loading="lazy"
              />
              <button 
                className={`favorite-btn ${farm.isFavorite ? 'favorited' : ''}`}
                onClick={() => toggleFavorite(farm.id)}
              >
                <span className="favorite-icon">🌱</span>
              </button>
            </div>

            {/* Farm Details */}
            <div className="farm-details">
              <div className="farm-info">
                <h3 className="farm-type">{farm.type}</h3>
                <p className="farm-location">{farm.location}</p>
                
                <div className="farm-pricing">
                  <span className="price">₹{farm.price}</span>
                  <span className="duration">night</span>
                </div>
              </div>

              <div className="farm-rating">
                <div className="rating-info">
                  <span className="rating-star">★</span>
                  <span className="rating-value">{farm.rating}</span>
                  <span className="rating-count">({farm.reviews})</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section
      <div className="listings-bottom">
        <div>
          <h2>Explore more farms in North Maharashtra</h2>
          <p>Discover unique agricultural experiences</p>
        </div>
        <button className="explore-btn">Show all farms</button>
      </div>
    */}
    </div >
  );
}

export default Merchants;