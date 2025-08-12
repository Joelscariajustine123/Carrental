import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { assets } from '../assets/assets';
import Loader from '../components/Loader';
import { fetchCar, createBooking } from '../api';
import { useAuth } from '../context/AuthContext'; // Import useAuth to check login status

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, currentUser } = useAuth(); // Get user authentication status

  const [car, setCar] = useState(null);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const currency = import.meta.env.VITE_CURRENCY || '$';
  
  // State management for loading, booking submission, and errors
  const [loading, setLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCarDetails = async () => {
      setLoading(true);
      try {
        const res = await fetchCar(id);
        setCar(res.data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Failed to load car details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    loadCarDetails();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
        alert("Please log in to book a car.");
        return;
    }

    // Basic date validation
    if (!pickupDate || !returnDate || new Date(returnDate) < new Date(pickupDate)) {
        alert("Please select a valid pickup and return date.");
        return;
    }

    // Calculate number of days, minimum 1
    const oneDay = 1000 * 60 * 60 * 24;
    const diffDays = Math.ceil((new Date(returnDate) - new Date(pickupDate)) / oneDay);
    const rentalDays = Math.max(1, diffDays);

    const totalPrice = rentalDays * car.price_per_day;

    setIsBooking(true);
    try {
      await createBooking({
        car_id: car.id, // Use car_id to match the backend serializer
        pickup_date: pickupDate,
        return_date: returnDate,
        total_price: totalPrice,
      });
      alert('Booking submitted successfully!');
      navigate('/my-bookings');
    } catch (err) {
      console.error('Booking failed:', err);
      alert('Booking failed. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  // Conditional rendering for loading and error states
  if (loading) return <Loader />;
  if (error) return <div className="text-center p-10 text-red-500">{error}</div>;
  if (!car) return <div className="text-center p-10">Car not found.</div>;

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
      <button
        onClick={() => navigate(-1)}
        className='flex items-center gap-2 mb-6 text-gray-500 cursor-pointer hover:text-gray-800'
      >
        <img src={assets.arrow_icon} alt="Back" className='rotate-180 opacity-65' />
        Back to all cars
      </button>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>
        {/* Left Column: Car Image & Details */}
        <div className='lg:col-span-2'>
          <img
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            className='w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md'
          />

          <div className='space-y-6'>
            <div>
              <h1 className='text-3xl font-bold text-gray-900'>
                {car.brand} {car.model}
              </h1>
              <p className='text-gray-500 text-lg'>
                {car.category} • {car.year}
              </p>
            </div>

            <hr className='border-borderColor my-6' />

            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
              {[
                { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
                { icon: assets.fuel_icon, text: car.fuel_type },
                { icon: assets.car_icon, text: car.transmission },
                { icon: assets.location_icon, text: car.location },
              ].map(({ icon, text }) => (
                <div
                  key={text}
                  className='flex flex-col items-center bg-gray-100 p-4 rounded-lg'
                >
                  <img src={icon} alt={text} className='h-5 mb-2' />
                  {text}
                </div>
              ))}
            </div>

            <div className='mt-6'>
              <h2 className='text-xl font-medium mb-3'>Description</h2>
              <p className='text-gray-600'>{car.description}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Booking Form */}
        <form
          onSubmit={handleSubmit}
          className='bg-white shadow-lg h-max sticky top-24 rounded-xl p-6 space-y-6 text-gray-600'
        >
          <p className='flex items-center justify-between text-2xl text-gray-800 font-semibold'>
            {currency}{car.price_per_day}
            <span className='text-base text-gray-400 font-normal'> per day</span>
          </p>

          <hr className='border-borderColor my-6' />

          <div className='flex flex-col gap-2'>
            <label htmlFor='pickup-date'>Pickup Date</label>
            <input
              type='date'
              id='pickup-date'
              className='border border-borderColor px-3 py-2 rounded-lg'
              required
              onChange={(e) => setPickupDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor='return-date'>Return Date</label>
            <input
              type='date'
              id='return-date'
              className='border border-borderColor px-3 py-2 rounded-lg'
              required
              onChange={(e) => setReturnDate(e.target.value)}
              min={pickupDate || new Date().toISOString().split('T')[0]}
            />
          </div>

          <button
            type='submit'
            disabled={isBooking}
            className={`w-full py-3 font-medium text-white rounded-xl cursor-pointer transition-all ${
              isBooking ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
            {isBooking ? 'Booking...' : 'Book Now'}
          </button>

          <p className='text-center text-sm'>No credit card required to reserve</p>
        </form>
      </div>
    </div>
  );
};

export default CarDetails;
