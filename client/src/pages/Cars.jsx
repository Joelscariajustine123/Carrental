import React, { useState, useEffect } from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CarCard from '../components/CarCard';
import { fetchCars } from '../api';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCars()
      .then(res => setCars(res.data))
      .catch(console.error);
  }, []);

  const filtered = cars.filter(c =>
    `${c.brand} ${c.model}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Hero + Search Bar */}
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Title
          title='Available Cars'
          subTitle='Browse our selection of premium vehicles available for your next adventure'
        />

        <div className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
          <img src={assets.search_icon} alt="search" className='w-4.5 h-4.5 mr-2' />
          <input
            placeholder='Search by make, model, or features'
            value={search}
            onChange={e => setSearch(e.target.value)}
            className='w-full h-full outline-none text-gray-500'
          />
          <img src={assets.filter_icon} alt="filter" className='w-4.5 h-4.5 ml-2' />
        </div>
      </div>

      {/* Car Grid */}
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>
          Showing {filtered.length} {filtered.length === 1 ? 'Car' : 'Cars'}
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {filtered.map(car => (
            <CarCard key={car._id || car.id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cars;
