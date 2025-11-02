const API_URL = 'http://localhost:3001/api';

class ApiService {
  private getHeaders(includeAuth: boolean = true): HeadersInit {
    const headers: HeadersInit = { 'Content-Type': 'application/json' };
    if (includeAuth) {
      const token = localStorage.getItem('token');
      if (token) headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  // ---------- AUTH ----------
  async login(email: string, password: string) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    if (data.token) localStorage.setItem('token', data.token);
    return data;
  }

  async register(data: { name: string; email: string; password: string; phone?: string }) {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Registration failed');
    return result;
  }

  logout() {
    localStorage.removeItem('token');
  }

  // ---------- TRAINS ----------
  async getStations(): Promise<string[]> {
    const res = await fetch(`${API_URL}/trains/stations`, {
      headers: this.getHeaders(false),
    });
    if (!res.ok) throw new Error('Failed to fetch stations');
    return res.json();
  }

  async getAllTrains() {
    const res = await fetch(`${API_URL}/trains`, { headers: this.getHeaders(false) });
    if (!res.ok) throw new Error('Failed to fetch trains');
    return res.json();
  }

  async searchTrains(origin: string, destination: string, date?: string, passengers?: number) {
    const params = new URLSearchParams({
      origin,
      destination,
      ...(date && { date }),
      ...(passengers && { passengers: passengers.toString() }),
    });
    const res = await fetch(`${API_URL}/trains/search?${params}`, {
      headers: this.getHeaders(false),
    });
    if (!res.ok) throw new Error('Failed to search trains');
    return res.json();
  }

  // ---------- BOOKINGS ----------
  async createBooking(data: {
    trainId: string;
    travelDate: string;
    classType: string;
    passengers: Array<{ name: string; age: number; gender: string }>;
  }) {
    const res = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Booking failed');
    return result;
  }

  async getBookingHistory() {
    const res = await fetch(`${API_URL}/bookings/history`, {
      headers: this.getHeaders(),
    });
    if (res.status === 401) throw new Error('Unauthorized');
    if (!res.ok) throw new Error('Failed to fetch booking history');
    return res.json();
  }

  async cancelBooking(bookingId: string) {
    const res = await fetch(`${API_URL}/bookings/${bookingId}/cancel`, {
      method: 'PATCH',
      headers: this.getHeaders(),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Cancel failed');
    return result;
  }

  // ---------- ADMIN ----------
  async getAllBookings() {
    const res = await fetch(`${API_URL}/admin/bookings`, { headers: this.getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch all bookings');
    return res.json();
  }

  async getPlacesByClassReport() {
    const res = await fetch(`${API_URL}/admin/reports/places-by-class`, {
      headers: this.getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch report');
    return res.json();
  }

  async getBookingsByQuarterReport() {
    const res = await fetch(`${API_URL}/admin/reports/bookings-by-quarter`, {
      headers: this.getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch report');
    return res.json();
  }

  async getTrainOccupancyReport() {
    const res = await fetch(`${API_URL}/admin/reports/train-occupancy`, {
      headers: this.getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch report');
    return res.json();
  }
}

export const api = new ApiService();
