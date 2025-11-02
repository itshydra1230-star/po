// src/pages/BookTicket.tsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { User, Calendar, CreditCard, IndianRupee } from 'lucide-react';
import { api } from '../services/api';

export const BookTicket: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, travelDate, passengers: numPassengers } = location.state || {};

  const [classType, setClassType] = useState<'1st' | '2nd' | '3rd'>('2nd');
  const [passengers, setPassengers] = useState(
    Array(numPassengers || 1).fill({ name: '', age: '', gender: 'Male' })
  );
  const [loading, setLoading] = useState(false);

  if (!train) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <p className="text-gray-600">No train selected. Please search for trains first.</p>
            <button
              onClick={() => navigate('/search')}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Search Trains
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handlePassengerChange = (index: number, field: string, value: string) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const getFare = () => {
    return classType === '1st'
      ? train.fare_first_class
      : classType === '2nd'
      ? train.fare_second_class
      : train.fare_third_class;
  };

  // FIX: use capacity_* fields (these come from backend)
  const getAvailableSeats = () => {
    return classType === '1st'
      ? train.capacity_first
      : classType === '2nd'
      ? train.capacity_second
      : train.capacity_third;
  };

  const totalFare = getFare() * passengers.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const invalidPassenger = passengers.find(
      (p) => !p.name || !p.age || Number(p.age) < 1 || Number(p.age) > 120
    );

    if (invalidPassenger) {
      alert('Please fill in all passenger details correctly');
      return;
    }

    if (getAvailableSeats() < passengers.length) {
      alert('Not enough seats available in selected class');
      return;
    }

    setLoading(true);

    try {
      const bookingData = {
        trainId: train.id,
        travelDate,
        classType,
        passengers: passengers.map((p) => ({
          name: p.name,
          age: Number(p.age),
          gender: p.gender,
        })),
      };

      await api.createBooking(bookingData);
      alert('Booking successful!');
      navigate('/bookings');
    } catch (error) {
      console.error('Booking error:', error);
      alert(error instanceof Error ? error.message : 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Book Ticket</h1>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Train Details</h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700">
            <div>
              <p>
                <strong>Train:</strong> {train.train_name} ({train.train_number})
              </p>
              <p>
                <strong>From:</strong> {train.origin_station || train.origin}
              </p>
              <p>
                <strong>To:</strong> {train.destination_station || train.destination}
              </p>
            </div>
            <div>
              <p>
                <strong>Departure:</strong> {train.departure_time}
              </p>
              <p>
                <strong>Arrival:</strong> {train.arrival_time}
              </p>
              <p>
                <strong>Travel Date:</strong>{' '}
                {travelDate ? new Date(travelDate).toLocaleDateString() : '—'}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Select Class</h2>
            <div className="grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setClassType('1st')}
                className={`p-4 rounded-lg border-2 transition ${
                  classType === '1st'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-300 hover:border-blue-300'
                }`}
              >
                <p className="font-semibold text-gray-800">1st Class</p>
                <p className="flex items-center justify-center text-lg font-bold text-gray-900 mt-2">
                  <IndianRupee className="h-5 w-5" />
                  {train.fare_first_class}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {train.capacity_first} seats
                </p>
              </button>

              <button
                type="button"
                onClick={() => setClassType('2nd')}
                className={`p-4 rounded-lg border-2 transition ${
                  classType === '2nd'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-300 hover:border-blue-300'
                }`}
              >
                <p className="font-semibold text-gray-800">2nd Class</p>
                <p className="flex items-center justify-center text-lg font-bold text-gray-900 mt-2">
                  <IndianRupee className="h-5 w-5" />
                  {train.fare_second_class}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {train.capacity_second} seats
                </p>
              </button>

              <button
                type="button"
                onClick={() => setClassType('3rd')}
                className={`p-4 rounded-lg border-2 transition ${
                  classType === '3rd'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-300 hover:border-blue-300'
                }`}
              >
                <p className="font-semibold text-gray-800">3rd Class</p>
                <p className="flex items-center justify-center text-lg font-bold text-gray-900 mt-2">
                  <IndianRupee className="h-5 w-5" />
                  {train.fare_third_class}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {train.capacity_third} seats
                </p>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Passenger Details ({passengers.length} passenger{passengers.length > 1 ? 's' : ''})
            </h2>
            <div className="space-y-6">
              {passengers.map((passenger, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Passenger {index + 1}
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={passenger.name}
                        onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        value={passenger.age}
                        onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="25"
                        min="1"
                        max="120"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Gender
                      </label>
                      <select
                        value={passenger.gender}
                        onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <CreditCard className="h-6 w-6 mr-2" />
              Payment Summary
            </h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Fare per seat ({classType} Class):</span>
                <span className="flex items-center font-semibold">
                  <IndianRupee className="h-4 w-4" />
                  {getFare()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Number of passengers:</span>
                <span className="font-semibold">{passengers.length}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total Amount:</span>
                  <span className="flex items-center">
                    <IndianRupee className="h-5 w-5" />
                    {totalFare}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/search')}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default BookTicket;
