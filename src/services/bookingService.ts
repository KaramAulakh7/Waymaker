export interface BookingData {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  serviceName?: string;
  serviceId?: string;
  status: "active" | "inactive" | "pending";
  createdAt: string;
}

class BookingService {
  private bookings: BookingData[] = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
      preferredDate: "2024-01-15",
      preferredTime: "10:00 AM",
      message: "Looking for career guidance",
      serviceName: "Career Mentorship",
      serviceId: "2",
      status: "active",
      createdAt: "2024-01-01T10:00:00Z"
    },
    {
      id: "2", 
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+1 (555) 987-6543",
      preferredDate: "2024-01-20",
      preferredTime: "2:00 PM",
      message: "Need help with life planning",
      serviceName: "Life Planning Sessions",
      serviceId: "5",
      status: "pending",
      createdAt: "2024-01-02T14:30:00Z"
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike@example.com", 
      phone: "+1 (555) 456-7890",
      preferredDate: "2024-01-18",
      preferredTime: "3:00 PM",
      serviceName: "Personal Life Guidance",
      serviceId: "1",
      status: "inactive",
      createdAt: "2024-01-03T09:15:00Z"
    }
  ];

  async getBookings(): Promise<BookingData[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return this.bookings;
  }

  async submitBooking(bookingData: Omit<BookingData, 'id' | 'status' | 'createdAt'>): Promise<BookingData> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newBooking: BookingData = {
      ...bookingData,
      id: Date.now().toString(),
      status: "pending",
      createdAt: new Date().toISOString()
    };

    this.bookings.push(newBooking);
    return newBooking;
  }

  async updateBookingStatus(id: string, status: BookingData['status']): Promise<BookingData> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const bookingIndex = this.bookings.findIndex(b => b.id === id);
    if (bookingIndex === -1) {
      throw new Error('Booking not found');
    }

    this.bookings[bookingIndex].status = status;
    return this.bookings[bookingIndex];
  }

  async deleteBooking(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const bookingIndex = this.bookings.findIndex(b => b.id === id);
    if (bookingIndex === -1) {
      throw new Error('Booking not found');
    }

    this.bookings.splice(bookingIndex, 1);
  }
}

export const bookingService = new BookingService();
