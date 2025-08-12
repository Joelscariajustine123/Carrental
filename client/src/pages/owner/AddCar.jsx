import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../components/owner/Title';
import { assets } from '../../assets/assets';
import { createCar } from '../../api';
import Loader from '../../components/Loader';

const AddCar = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$';
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: '',
    price_per_day: '', // Match Django model field name
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: '',
    location: '',
    description: '',
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setCar(prevCar => ({ ...prevCar, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    // Append all car data to formData
    for (const key in car) {
        formData.append(key, car[key]);
    }
    if (image) {
        formData.append('image', image);
    }

    try {
      const response = await createCar(formData);
      if (response.status === 201) {
        alert('Car added successfully!');
        // Redirect to manage cars page after success
        navigate('/owner/manage-car');
      }
    } catch (error) {
      console.error(error);
      alert('Failed to add car. Please check the console for details.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="px-4 py-10 md:px-10 flex-1">
      <Title
        title="Add New Car"
        subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specification"
      />

      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl"
      >
        {/* Car Image Upload */}
        <div className="flex items-center gap-2 w-full">
          <label htmlFor="car-image" className="cursor-pointer">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt="car"
              className="h-20 w-28 object-cover rounded"
            />
            <input
              type="file"
              id="car-image"
              accept="image/*"
              required
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
          <p className="text-gray-500 text-sm">Upload a picture of your car</p>
        </div>

        {/* Brand & Model */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col w-full">
            <label>Brand</label>
            <input
              type="text"
              name="brand"
              placeholder="e.g. BMW, Mercedes, Audi..."
              required
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.brand}
              onChange={onChangeHandler}
            />
          </div>

          <div className="flex flex-col w-full">
            <label>Model</label>
            <input
              type="text"
              name="model"
              placeholder="e.g. X5, E-class, M4..."
              required
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.model}
              onChange={onChangeHandler}
            />
          </div>
        </div>

        {/* Year, Price, Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label>Year</label>
            <input
              type="number"
              name="year"
              placeholder="2025"
              required
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.year}
              onChange={onChangeHandler}
            />
          </div>

          <div className="flex flex-col w-full">
            <label>Daily Price ({currency})</label>
            <input
              type="number"
              name="price_per_day"
              placeholder="100"
              required
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.price_per_day}
              onChange={onChangeHandler}
            />
          </div>

          <div className="flex flex-col w-full">
            <label>Category</label>
            <select
              name="category"
              required
              value={car.category}
              onChange={onChangeHandler}
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none bg-white"
            >
              <option value="">Select a category</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
              <option value="Sports Car">Sports Car</option>
            </select>
          </div>
        </div>

        {/* Transmission, Fuel Type, Seating Capacity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label>Transmission</label>
            <select
              name="transmission"
              required
              value={car.transmission}
              onChange={onChangeHandler}
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none bg-white"
            >
              <option value="">Select a transmission</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>

          <div className="flex flex-col w-full">
            <label>Fuel Type</label>
            <select
              name="fuel_type"
              required
              value={car.fuel_type}
              onChange={onChangeHandler}
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none bg-white"
            >
              <option value="">Select a fuel type</option>
              <option value="Gasoline">Gasoline</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="flex flex-col w-full">
            <label>Seating Capacity</label>
            <input
              type="number"
              name="seating_capacity"
              placeholder="4"
              required
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.seating_capacity}
              onChange={onChangeHandler}
            />
          </div>
        </div>

        {/* Location */}
        <div className="flex flex-col w-full">
          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="e.g. New York"
            required
            className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
            value={car.location}
            onChange={onChangeHandler}
          />
        </div>

        {/* Description */}
        <div className="flex flex-col w-full">
          <label>Description</label>
          <textarea
            rows={5}
            name="description"
            placeholder="e.g. A luxurious SUV with a spacious interior and a powerful engine."
            required
            className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
            value={car.description}
            onChange={onChangeHandler}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="flex items-center gap-2 px-4 py-2.5 mt-4 bg-blue-600 text-white rounded-md font-medium w-max cursor-pointer hover:bg-blue-700 transition-colors"
        >
          <img src={assets.tick_icon} alt="Tick" />
          List Your Car
        </button>
      </form>
    </div>
  );
};

export default AddCar;
