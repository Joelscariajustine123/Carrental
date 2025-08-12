import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api'
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

// --- Auth Endpoints ---
export const register = data => api.post('/auth/register/', data);
export const login = data => api.post('/auth/login/', data);

// --- Car Endpoints ---
export const fetchCars = () => api.get('/cars/');
export const fetchCar = id => api.get(`/cars/${id}/`);
export const createCar = carData => api.post('/cars/', carData, {
    headers: { 'Content-Type': 'multipart/form-data' },
});
export const deleteCar = id => api.delete(`/cars/${id}/`);

// This is the corrected and clarified function
export const updateCarAvailability = (id, newAvailability) => {
    // The key here, `is_available`, MUST match the field name in your Django model.
    // The backend expects snake_case, not camelCase.
    const payload = {
        is_available: newAvailability
    };
    return api.patch(`/cars/${id}/`, payload);
}

// --- Booking Endpoints ---
export const createBooking = data => api.post('/bookings/', data);
export const fetchMyBookings = () => api.get('/bookings/');
export const fetchOwnerBookings = () => api.get('/owner/bookings/');
export const updateBookingStatus = (id, data) => api.patch(`/bookings/${id}/`, data);


// --- Owner/Dashboard Endpoints ---
export const fetchDashboardStats = () => api.get('/dashboard-stats/');
export const fetchOwnerCars = () => api.get('/manage/cars/');


// Export the api instance itself as a named export
export { api };

