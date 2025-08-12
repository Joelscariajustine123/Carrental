import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import Title from '../../components/owner/Title';
import { fetchOwnerCars, deleteCar, updateCarAvailability } from '../../api';
import Loader from '../../components/Loader';

const ManageCars = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$';
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function to fetch cars from the backend
  const loadCars = async () => {
    setLoading(true);
    try {
      const response = await fetchOwnerCars();
      setCars(response.data);
    } catch (error) {
      console.error('Failed to fetch cars:', error);
      alert('Failed to load your cars.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

  // Function to handle car deletion
  const onDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
        try {
            await deleteCar(id);
            // Refresh the car list after deletion
            loadCars();
            alert('Car deleted successfully.');
        } catch (err) {
            console.error('Failed to delete car:', err);
            alert('Failed to delete car.');
        }
    }
  };

  // Function to toggle a car's availability
  const toggleAvailability = async (id, currentAvailability) => {
    const newAvailability = !currentAvailability;
    try {
        await updateCarAvailability(id, newAvailability);
        // Update the car's status in the local state for immediate feedback
        setCars(prevCars => 
            prevCars.map(car => 
                car.id === id ? { ...car, is_available: newAvailability } : car
            )
        );
    } catch (err) {
        console.error('Failed to update car availability:', err);
        alert('Failed to update status.');
    }
  };
  
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="px-4 pt-10 md:pt-10 w-full">
      <Title
        title="Manage Cars"
        subTitle="View all listed cars, update their details, or remove them from the booking platform."
      />

      <div className="max-w-4xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500 bg-gray-50">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Category</th>
              <th className="p-3 font-medium">Price</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {cars.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-400">
                  You have not listed any cars yet.
                </td>
              </tr>
            ) : (
              cars.map((car) => (
                <tr key={car.id} className="border-t border-borderColor hover:bg-gray-50">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="h-12 w-16 aspect-video rounded-md object-cover"
                    />
                    <div className='max-md:hidden'>
                      <p className="font-medium text-gray-800">{car.brand} {car.model}</p>
                      <p className="text-xs">{car.year}</p>
                    </div>
                  </td>
                  <td className="p-3 max-md:hidden">{car.category}</td>
                  <td className="p-3">{currency}{car.price_per_day}/day</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${car.is_available ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {car.is_available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-4">
                        <img
                          src={car.is_available ? assets.eye_close_icon : assets.eye_icon}
                          alt={car.is_available ? "Make Unavailable" : "Make Available"}
                          className="cursor-pointer w-5 h-5"
                          onClick={() => toggleAvailability(car.id, car.is_available)}
                          title={car.is_available ? "Make Unavailable" : "Make Available"}
                        />
                        <img
                          src={assets.delete_icon}
                          alt="Delete Car"
                          className="cursor-pointer w-5 h-5"
                          onClick={() => onDelete(car.id)}
                          title="Delete Car"
                        />
                    </div>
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

export default ManageCars;
