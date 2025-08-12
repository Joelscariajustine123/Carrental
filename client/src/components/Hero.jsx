import React, { useState } from 'react';
import { assets, cityList } from '../assets/assets';

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ pickupLocation, pickupDate, returnDate });
    // Add navigation or filtering logic here
  };

  return (
    <div className='h-screen flex flex-col items-center justify-center gap-14 bg-light text-center'>
      <h1 className='text-4xl md:text-5xl font-semibold'>Luxury cars on Rent</h1>

      <form
        onSubmit={handleSubmit}
        className='flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-4xl bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'
      >
        <div className='flex flex-col md:flex-row items-start md:items-center gap-10 md:ml-8'>
          {/* Location */}
          <div className='flex flex-col items-start gap-2'>
            <select
              className='border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
              required
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
            >
              <option value="">Pickup Location</option>
              {cityList.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <p className='px-1 text-sm text-gray-500'>
              {pickupLocation ? pickupLocation : 'Please select location'}
            </p>
          </div>

          {/* Pickup Date */}
          <div className='flex flex-col items-start gap-2'>
            <label htmlFor="pickup-date">Pick-up Date</label>
            <input
              type="date"
              id="pickup-date"
              min={new Date().toISOString().split('T')[0]}
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className='text-sm text-gray-500 border border-gray-300 rounded-md px-3 py-2'
              required
            />
          </div>

          {/* Return Date */}
          <div className='flex flex-col items-start gap-2'>
            <label htmlFor="return-date">Return Date</label>
            <input
              type="date"
              id="return-date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className='text-sm text-gray-500 border border-gray-300 rounded-md px-3 py-2'
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className='flex items-center justify-center gap-1 px-9 py-3 mt-4 md:mt-0 bg-blue-500 hover:bg-blue-600 text-white rounded-full cursor-pointer'
        >
          <img src={assets.search_icon} alt="search" className='brightness-300' />
          Search
        </button>
      </form>

      <img src={assets.main_car} alt="car" className='max-h-72 object-contain' />
    </div>
  );
};

export default Hero;
