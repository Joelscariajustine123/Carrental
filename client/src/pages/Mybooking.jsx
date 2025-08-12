import React, { useEffect, useState } from 'react';
import Title from '../components/Title';
import { fetchMyBookings } from '../api';
import Loader from '../components/Loader';
import { assets } from '../assets/assets';

const Mybooking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const currency = import.meta.env.VITE_CURRENCY || '$';

  useEffect(() => {
    const loadMyBookings = async () => {
      setLoading(true);
      try {
        const response = await fetchMyBookings();
        setBookings(response.data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
        setError("Could not load your bookings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadMyBookings();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className="text-center p-10 text-red-500">{error}</div>;
  }

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto">
      <Title
        title="My Bookings"
        subTitle="View and manage all your car bookings"
        align="left"
      />

      <div className='mt-8'>
        {bookings.length === 0 ? (
          <p className="text-center text-gray-500 mt-12">You have no bookings yet.</p>
        ) : (
          bookings.map((booking, index) => (
            <div
              key={booking.id}
              className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-borderColor rounded-lg mt-5 first:mt-0 bg-white shadow-sm"
            >
              {/* Car image + info */}
              <div className="md:col-span-1">
                <div className="rounded-md overflow-hidden mb-3">
                  <img
                    src={booking.car.image}
                    alt={`${booking.car.brand} ${booking.car.model}`}
                    className="w-full h-auto aspect-video object-cover"
                  />
                </div>
                <p className="text-lg font-medium mt-2 text-gray-800">
                  {booking.car.brand} {booking.car.model}
                </p>
                <p className="text-gray-500">
                  {booking.car.year} • {booking.car.category} • {booking.car.location}
                </p>
              </div>

              {/* Booking info */}
              <div className="flex flex-col gap-4 md:col-span-2">
                <div className="flex items-center gap-2">
                  <p className="px-3 py-1.5 bg-gray-100 rounded font-medium">Booking #{booking.id}</p>
                  <p
                    className={`px-3 py-1.5 text-xs rounded-full font-semibold capitalize ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                      booking.status === 'cancelled' ? 'bg-red-100 text-red-600' :
                      'bg-yellow-100 text-yellow-600'
                    }`}
                  >
                    {booking.status}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <img
                    src={assets.calendar_icon_colored}
                    alt="Calendar Icon"
                    className="w-4 h-4 mt-1"
                  />
                  <div>
                    <p className="text-gray-500">Rental Period</p>
                    <p className='font-medium text-gray-700'>
                      {new Date(booking.pickup_date).toLocaleDateString()} to {new Date(booking.return_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <img
                    src={assets.location_icon_colored}
                    alt="Location Icon"
                    className="w-4 h-4 mt-1"
                  />
                  <div>
                    <p className="text-gray-500">Pick-up Location</p>
                    <p className='font-medium text-gray-700'>{booking.car.location}</p>
                  </div>
                </div>
              </div>

              {/* Price info */}
              <div className="md:col-span-1 flex flex-col justify-between items-end gap-6">
                <div className="text-sm text-gray-500 text-right">
                  <p>Total Price</p>
                  <h2 className="text-2xl font-semibold text-blue-600">
                    {currency}{booking.total_price}
                  </h2>
                  <p>Booked on {new Date(booking.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Mybooking;
