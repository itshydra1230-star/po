import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Train } from 'lucide-react';
import { api } from '../services/api';

interface OccupancyData {
  train_number: string;
  train_name: string;
  departure_time: string;
  total_capacity: number;
  booked_seats: number;
  available_seats: number;
  occupancy_percentage: string;
}

export const TrainOccupancy: React.FC = () => {
  const [occupancyData, setOccupancyData] = useState<OccupancyData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOccupancy();
  }, []);

  const fetchOccupancy = async () => {
    try {
      const data = await api.getTrainOccupancyReport();
      setOccupancyData(data);
    } catch (error) {
      console.error('Failed to fetch occupancy data:', error);
      alert('Failed to fetch occupancy data');
    } finally {
      setLoading(false);
    }
  };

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
        <div className="flex items-center mb-8">
          <Train className="h-8 w-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Train Occupancy Report</h1>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Train Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Train Name
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Departure Time
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Capacity
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Booked Seats
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Available Seats
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupancy
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {occupancyData.map((train, index) => {
                  const occupancy = parseFloat(train.occupancy_percentage);
                  let occupancyColor = 'text-green-600 bg-green-50';
                  if (occupancy >= 80) occupancyColor = 'text-red-600 bg-red-50';
                  else if (occupancy >= 50) occupancyColor = 'text-orange-600 bg-orange-50';

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {train.train_number}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {train.train_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-900">
                        {train.departure_time}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-semibold text-gray-900">
                        {train.total_capacity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                          {train.booked_seats}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                          {train.available_seats}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                        <div className="flex flex-col items-center">
                          <span className={`px-3 py-1 rounded-full font-bold ${occupancyColor}`}>
                            {train.occupancy_percentage}%
                          </span>
                          <div className="w-24 bg-gray-200 rounded-full h-2 mt-2">
                            <div
                              className={`h-2 rounded-full ${
                                occupancy >= 80
                                  ? 'bg-red-600'
                                  : occupancy >= 50
                                  ? 'bg-orange-600'
                                  : 'bg-green-600'
                              }`}
                              style={{ width: `${Math.min(occupancy, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Occupancy Legend:</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-600 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Low (&lt; 50%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-orange-600 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Medium (50-79%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-600 rounded mr-2"></div>
              <span className="text-sm text-gray-700">High (≥ 80%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
