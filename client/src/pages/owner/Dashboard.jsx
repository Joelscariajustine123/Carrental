import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import Title from '../../components/owner/Title';
import { fetchDashboardStats } from '../../api';
import Loader from '../../components/Loader';

const Dashboard = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const response = await fetchDashboardStats();
        setData(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        alert('Could not load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (!data) {
    return <div className="p-10">Failed to load dashboard data.</div>;
  }

  const dashboardCards = [
    { title: 'Total Cars', value: data.totalCars, icon: assets.carIconColored },
    { title: 'Total Bookings', value: data.totalBookings, icon: assets.listIconColored },
    { title: 'Pending Bookings', value: data.pendingBookings, icon: assets.cautionIconColored },
    { title: 'Confirmed Bookings', value: data.completedBookings, icon: assets.listIconColored },
  ];

  return (
    <div className="px-4 pt-10 md:px-10 flex-1">
      <Title
        title="Admin Dashboard"
        subTitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities"
      />

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-4xl">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor bg-white"
          >
            <div>
              <h1 className="text-xs text-gray-500">{card.title}</h1>
              <p className="text-lg font-semibold text-gray-800">{card.value}</p>
            </div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50">
              <img src={card.icon} alt={`${card.title} Icon`} className="h-4 w-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Sections */}
      <div className="flex flex-wrap items-start gap-6 mb-8 w-full">
        {/* Recent Bookings */}
        <div className="p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full bg-white">
          <h1 className="text-lg font-medium">Recent Bookings</h1>
          <p className="text-gray-500 text-sm">Latest customer bookings</p>

          {data.recentBookings.length === 0 ? (
            <p className="text-sm text-gray-400 mt-4">No recent bookings found.</p>
          ) : (
            data.recentBookings.map((booking) => (
              <div key={booking.id} className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-blue-50">
                    <img
                      src={assets.listIconColored}
                      alt="Booking Icon"
                      className="h-5 w-5"
                    />
                  </div>
                  <div>
                    <p className='font-medium text-gray-800'>{booking.car.brand} {booking.car.model}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(booking.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <p className="text-sm text-gray-500">
                    {currency}{booking.total_price}
                  </p>
                  <p className={`px-3 py-0.5 border rounded-full text-xs capitalize ${
                      booking.status === 'confirmed' ? 'border-green-200 bg-green-50 text-green-600' :
                      booking.status === 'cancelled' ? 'border-red-200 bg-red-50 text-red-600' :
                      'border-yellow-200 bg-yellow-50 text-yellow-600'
                    }`}>
                    {booking.status}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Monthly Revenue */}
        <div className="p-4 md:p-6 mb-6 border border-borderColor rounded-md w-full md:max-w-xs bg-white">
          <h1 className="text-lg font-medium">Monthly Revenue</h1>
          <p className="text-gray-500 text-sm">Revenue for current month</p>
          <p className="text-3xl mt-6 font-semibold text-blue-600">
            {currency}{parseFloat(data.monthlyRevenue).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
