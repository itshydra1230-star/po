import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Clock, IndianRupee } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

interface Train {
  id: string;
  train_number: string;
  train_name: string;
  origin_station: string;
  destination_station: string;
  departure_time: string;
  arrival_time: string;
  fare_first_class: number;
  fare_second_class: number;
  fare_third_class: number;
  capacity_first?: number;
  capacity_second?: number;
  capacity_third?: number;
}

export const SearchTrains: React.FC = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [stations, setStations] = useState<string[]>([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [passengers, setPassengers] = useState(1);
  const [trains, setTrains] = useState<Train[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  // ✅ Fetch station list on load
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const result = await api.getStations();
        setStations(result);
      } catch (err) {
        console.error('Failed to fetch stations', err);
      }
    };
    fetchStations();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) return alert('Please select both stations');
    setLoading(true);
    try {
      const results = await api.searchTrains(origin, destination);
      setTrains(results);
      setSearched(true);
    } catch (error) {
      console.error('Search error:', error);
      alert('Failed to search trains');
    } finally {
      setLoading(false);
    }
  };

  const handleBookTrain = (train: Train) => {
    navigate('/book', { state: { train, travelDate: date, passengers } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Search Trains</h1>

          <form onSubmit={handleSearch} className="grid md:grid-cols-5 gap-4">
            {/* ✅ Origin Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Origin</option>
                  {stations.map((station) => (
                    <option key={station} value={station}>
                      {station}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* ✅ Destination Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Destination</option>
                  {stations
                    .filter((s) => s !== origin)
                    .map((station) => (
                      <option key={station} value={station}>
                        {station}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Date input (still present but irrelevant to backend) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Passenger count */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="number"
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                  max="10"
                  required
                />
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center disabled:opacity-50"
              >
                <Search className="h-5 w-5 mr-2" />
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {searched && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Available Trains ({trains.length})
            </h2>

            {trains.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center">
                <p className="text-gray-600 text-lg">No trains found for this route.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {trains.map((train) => (
                  <div
                    key={train.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <h3 className="text-xl font-bold text-gray-800">{train.train_name}</h3>
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                            {train.train_number}
                          </span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center text-gray-600">
                            <MapPin className="h-5 w-5 mr-2 text-green-600" />
                            <span>{train.origin_station}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <MapPin className="h-5 w-5 mr-2 text-red-600" />
                            <span>{train.destination_station}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Clock className="h-5 w-5 mr-2" />
                            <span>Departure: {train.departure_time}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Clock className="h-5 w-5 mr-2" />
                            <span>Arrival: {train.arrival_time}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="bg-yellow-50 p-3 rounded-lg">
                            <p className="font-semibold text-gray-700">1st Class</p>
                            <p className="flex items-center text-gray-900 font-bold mt-1">
                              <IndianRupee className="h-4 w-4" />
                              {train.fare_first_class}
                            </p>
                            <p className="text-gray-600 mt-1">
                              {train.capacity_first || 100} seats available
                            </p>
                          </div>
                          <div className="bg-blue-50 p-3 rounded-lg">
                            <p className="font-semibold text-gray-700">2nd Class</p>
                            <p className="flex items-center text-gray-900 font-bold mt-1">
                              <IndianRupee className="h-4 w-4" />
                              {train.fare_second_class}
                            </p>
                            <p className="text-gray-600 mt-1">
                              {train.capacity_second || 100} seats available
                            </p>
                          </div>
                          <div className="bg-green-50 p-3 rounded-lg">
                            <p className="font-semibold text-gray-700">3rd Class</p>
                            <p className="flex items-center text-gray-900 font-bold mt-1">
                              <IndianRupee className="h-4 w-4" />
                              {train.fare_third_class}
                            </p>
                            <p className="text-gray-600 mt-1">
                              {train.capacity_third || 100} seats available
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 md:mt-0 md:ml-6">
                        <button
                          onClick={() => handleBookTrain(train)}
                          className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
