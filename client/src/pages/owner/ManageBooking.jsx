import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { fetchOwnerBookings, updateBookingStatus } from '../../api';
import Loader from '../../components/Loader';

const ManageBooking = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$';
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function to fetch bookings from the backend
  const loadBookings = async () => {
    setLoading(true);
    try {
      const response = await fetchOwnerBookings();
      setBookings(response.data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
      alert('Failed to load bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // Function to handle booking status updates
  const handleStatusChange = async (bookingId, newStatus) => {
    try {
        await updateBookingStatus(bookingId, { status: newStatus });
        // Update local state for immediate feedback
        setBookings(prevBookings => 
            prevBookings.map(booking => 
                booking.id === bookingId ? { ...booking, status: newStatus } : booking
            )
        );
        alert(`Booking status updated to ${newStatus}.`);
    } catch (error) {
        console.error('Failed to update booking status:', error);
        alert('Failed to update booking status.');
    }
  };

  const statusClasses = {
    confirmed: 'bg-green-100 text-green-600',
    cancelled: 'bg-red-100 text-red-600',
    pending: 'bg-yellow-100 text-yellow-500',
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="px-4 pt-10 md:pt-10 w-full">
      <Title
        title="Manage Bookings"
        subTitle="Track all customer bookings, approve or cancel requests, and manage booking statuses"
      />

      <div className="max-w-5xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500 bg-gray-50">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Renter</th>
              <th className="p-3 font-medium max-md:hidden">Date Range</th>
              <th className="p-3 font-medium">Total</th>
              <th className="p-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-400">
                  No bookings available.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id} className="border-t border-borderColor hover:bg-gray-50">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={booking.car.image}
                      alt={`${booking.car.brand} ${booking.car.model}`}
                      className="h-12 w-16 aspect-video rounded-md object-cover"
                    />
                    <p className="font-medium text-gray-800 max-md:hidden">
                      {booking.car.brand} {booking.car.model}
                    </p>
                  </td>
                  
                  <td className="p-3 max-md:hidden">{booking.user.username}</td>

                  <td className="p-3 max-md:hidden">
                    {new Date(booking.pickup_date).toLocaleDateString()} to {new Date(booking.return_date).toLocaleDateString()}
                  </td>

                  <td className="p-3">
                    {currency}{booking.total_price}
                  </td>

                  <td className="p-3">
                    {booking.status === 'pending' ? (
                      <select
                        value={booking.status}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                        className="px-2 py-1.5 text-gray-600 border border-borderColor rounded-md outline-none bg-white"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirm</option>
                        <option value="cancelled">Cancel</option>
                      </select>
                    ) : (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${statusClasses[booking.status]}`}
                      >
                        {booking.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBooking;
