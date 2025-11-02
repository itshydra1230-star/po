import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Calendar, MapPin, Users, IndianRupee, XCircle } from 'lucide-react';
import { api } from '../services/api';

interface Passenger {
  passenger_name: string;
  age: number;
  gender: string;
}

interface TrainDetails {
  train_number: string;
  train_name: string;
  origin_station: string;
  destination_station: string;
  departure_time: string;
}

interface Booking {
  id: string;
  booking_date: string;
  travel_date: string;
  class_type: string;
  total_seats: number;
  total_fare: number;
  booking_status: string;
  train_number?: string;
  train_name?: string;
  origin_station?: string;
  destination_station?: string;
  departure_time?: string;
  passengers: Passenger[];
  train?: TrainDetails;
}

export const BookingHistory: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<'all' | 'confirmed' | 'cancelled'>('all');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await api.getBookingHistory();
      setBookings(data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
      if (error instanceof Error && error.message.includes('Unauthorized')) {
        alert('Your session expired. Please login again.');
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await api.cancelBooking(bookingId);
      alert('Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to cancel booking');
    }
  };

  const filteredBookings = bookings.filter((booking) =>
    filterStatus === 'all' ? true : booking.booking_status === filterStatus
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Bookings</h1>
          <div className="flex space-x-2">
            {['all', 'confirmed', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status as any)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {status[0].toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <p className="text-gray-600 text-lg">No bookings found</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking) => {
              const train = booking.train || booking; // fallback if backend doesn't nest
              return (
                <div key={booking.id} className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{train.train_name}</h3>
                      <p className="text-gray-600">{train.train_number}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          booking.booking_status === 'confirmed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {booking.booking_status.toUpperCase()}
                      </span>
                      {booking.booking_status === 'confirmed' && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="text-red-600 hover:text-red-700 p-2"
                          title="Cancel Booking"
                        >
                          <XCircle className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-5 w-5 mr-2 text-green-600" />
                      <span>
                        <strong>From:</strong> {train.origin_station}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-5 w-5 mr-2 text-red-600" />
                      <span>
                        <strong>To:</strong> {train.destination_station}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Calendar className="h-5 w-5 mr-2" />
                      <span>
                        <strong>Travel Date:</strong>{' '}
                        {new Date(booking.travel_date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Users className="h-5 w-5 mr-2" />
                      <span>
                        <strong>Passengers:</strong> {booking.total_seats}
                      </span>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-gray-800 mb-3">Passenger Details:</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {booking.passengers.map((p, i) => (
                        <div key={i} className="bg-white p-3 rounded border border-gray-200">
                          <p className="font-medium text-gray-800">{p.passenger_name}</p>
                          <p className="text-sm text-gray-600">
                            Age: {p.age} | Gender: {p.gender}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-sm text-gray-600">Class: {booking.class_type}</p>
                      <p className="text-sm text-gray-600">
                        Booked on: {new Date(booking.booking_date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Fare</p>
                      <p className="text-2xl font-bold text-gray-900 flex items-center">
                        <IndianRupee className="h-6 w-6" />
                        {booking.total_fare}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
