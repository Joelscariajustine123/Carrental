import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const CarCard = ({ car }) => {
  const currency = import.meta.env.VITE_CURRENCY || '$';
  const navigate = useNavigate();

  const handleCardClick = () => {
    // Use car.id as the identifier, which matches Django's default primary key
    navigate(`/car-details/${car.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      onClick={handleCardClick}
      className='group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-500 cursor-pointer bg-white'
    >
      <div className='relative h-48 overflow-hidden'>
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className='w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105'
        />
        {/* Use car.is_available to match the Django model field */}
        {car.is_available && (
          <p className='absolute top-4 left-4 bg-blue-600 text-white text-xs px-2.5 py-1 rounded-full z-10'>
            Available Now
          </p>
        )}

        <div className='absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg'>
          {/* Use car.price_per_day to match the Django model field */}
          <span className='font-semibold'>{currency}{car.price_per_day}</span>
          <span className='text-sm text-white/80'> / day</span>
        </div>
      </div>

      <div className='p-4 sm:p-5'>
        <div className='flex justify-between items-start mb-2'>
          <div>
            <h3 className='text-lg font-medium text-gray-900'>{car.brand} {car.model}</h3>
            <p className='text-gray-500 text-sm'>{car.category} • {car.year}</p>
          </div>
        </div>

        <div className='mt-4 grid grid-cols-2 gap-y-2 text-gray-600'>
          <div className='flex items-center text-sm'>
            <img src={assets.users_icon} alt="Seating capacity" className='h-4 mr-2' />
            <span>{car.seating_capacity} Seats</span>
          </div>
          <div className='flex items-center text-sm'>
            <img src={assets.fuel_icon} alt="Fuel type" className='h-4 mr-2' />
            <span>{car.fuel_type}</span>
          </div>
          <div className='flex items-center text-sm'>
            <img src={assets.car_icon} alt="Transmission type" className='h-4 mr-2' />
            <span>{car.transmission}</span>
          </div>
          <div className='flex items-center text-sm'>
            <img src={assets.location_icon} alt="Location" className='h-4 mr-2' />
            <span>{car.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
