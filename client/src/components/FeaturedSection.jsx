import React, { useEffect, useState } from 'react';
import Title from './Title';
import CarCard from './CarCard';
import { fetchCars } from '../api';

const FeaturedSection = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetchCars()
      .then(res => setCars(res.data))
      .catch(err => console.error("Failed to fetch cars:", err));
  }, []);

  return (
    <div className="py-24 px-6 md:px-16">
      <Title 
        title="Featured Vehicles" 
        subTitle="Premium vehicles ready for rent" 
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {cars.slice(0, 6).map(car => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;
