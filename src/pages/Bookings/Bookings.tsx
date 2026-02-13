import { useState } from "react";
import { Search, Filter, Grid, List, MoreVertical, Trash2, Eye, Calendar, User, Mail, Phone, Clock, CheckCircle, XCircle, AlertCircle, Briefcase, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import CommonPagination from "../../components/common/CommonPagination";

interface BookingData {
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

const mockBookings: BookingData[] = [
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
  },
  {
    id: "4",
    name: "Sarah Williams",
    email: "sarah@example.com",
    phone: "+1 (555) 234-5678",
    preferredDate: "2024-01-25",
    preferredTime: "11:00 AM",
    message: "Interested in business coaching",
    serviceName: "Business Strategy",
    serviceId: "3",
    status: "active",
    createdAt: "2024-01-04T11:20:00Z"
  },
  {
    id: "5",
    name: "David Brown",
    email: "david@example.com",
    phone: "+1 (555) 345-6789",
    preferredDate: "2024-01-22",
    preferredTime: "4:00 PM",
    message: "Need financial advice",
    serviceName: "Financial Planning",
    serviceId: "4",
    status: "pending",
    createdAt: "2024-01-05T16:45:00Z"
  },
  {
    id: "6",
    name: "Emily Davis",
    email: "emily@example.com",
    phone: "+1 (555) 456-7890",
    preferredDate: "2024-01-28",
    preferredTime: "9:00 AM",
    message: "Looking for relationship counseling",
    serviceName: "Relationship Coaching",
    serviceId: "6",
    status: "active",
    createdAt: "2024-01-06T08:30:00Z"
  },
  {
    id: "7",
    name: "Robert Wilson",
    email: "robert@example.com",
    phone: "+1 (555) 567-8901",
    preferredDate: "2024-01-30",
    preferredTime: "2:30 PM",
    message: "Need help with stress management",
    serviceName: "Wellness Coaching",
    serviceId: "7",
    status: "inactive",
    createdAt: "2024-01-07T13:15:00Z"
  },
  {
    id: "8",
    name: "Lisa Anderson",
    email: "lisa@example.com",
    phone: "+1 (555) 678-9012",
    preferredDate: "2024-02-01",
    preferredTime: "10:30 AM",
    message: "Career transition guidance needed",
    serviceName: "Career Mentorship",
    serviceId: "2",
    status: "active",
    createdAt: "2024-01-08T10:00:00Z"
  },
  {
    id: "9",
    name: "James Taylor",
    email: "james@example.com",
    phone: "+1 (555) 789-0123",
    preferredDate: "2024-02-03",
    preferredTime: "3:30 PM",
    message: "Leadership development coaching",
    serviceName: "Executive Coaching",
    serviceId: "8",
    status: "pending",
    createdAt: "2024-01-09T15:20:00Z"
  },
  {
    id: "10",
    name: "Maria Garcia",
    email: "maria@example.com",
    phone: "+1 (555) 890-1234",
    preferredDate: "2024-02-05",
    preferredTime: "11:30 AM",
    message: "Health and wellness consultation",
    serviceName: "Wellness Coaching",
    serviceId: "7",
    status: "active",
    createdAt: "2024-01-10T11:45:00Z"
  },
  {
    id: "11",
    name: "Thomas Martinez",
    email: "thomas@example.com",
    phone: "+1 (555) 901-2345",
    preferredDate: "2024-02-07",
    preferredTime: "1:00 PM",
    message: "Startup business advice",
    serviceName: "Business Strategy",
    serviceId: "3",
    status: "inactive",
    createdAt: "2024-01-11T12:30:00Z"
  },
  {
    id: "12",
    name: "Jennifer Lee",
    email: "jennifer@example.com",
    phone: "+1 (555) 012-3456",
    preferredDate: "2024-02-09",
    preferredTime: "4:30 PM",
    message: "Personal development coaching",
    serviceName: "Personal Life Guidance",
    serviceId: "1",
    status: "active",
    createdAt: "2024-01-12T16:00:00Z"
  },
  {
    id: "13",
    name: "Christopher White",
    email: "chris@example.com",
    phone: "+1 (555) 123-4568",
    preferredDate: "2024-02-11",
    preferredTime: "9:30 AM",
    message: "Investment portfolio review",
    serviceName: "Financial Planning",
    serviceId: "4",
    status: "pending",
    createdAt: "2024-01-13T09:15:00Z"
  },
  {
    id: "14",
    name: "Amanda Thompson",
    email: "amanda@example.com",
    phone: "+1 (555) 234-5679",
    preferredDate: "2024-02-13",
    preferredTime: "2:00 PM",
    message: "Family counseling services",
    serviceName: "Relationship Coaching",
    serviceId: "6",
    status: "active",
    createdAt: "2024-01-14T14:20:00Z"
  },
  {
    id: "15",
    name: "Daniel Rodriguez",
    email: "daniel@example.com",
    phone: "+1 (555) 345-6780",
    preferredDate: "2024-02-15",
    preferredTime: "11:00 AM",
    message: "Executive leadership training",
    serviceName: "Executive Coaching",
    serviceId: "8",
    status: "inactive",
    createdAt: "2024-01-15T11:30:00Z"
  }
];

export default function Bookings() {
  const [bookings, setBookings] = useState<BookingData[]>(mockBookings);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive" | "pending">("all");
  const [viewMode, setViewMode] = useState<"list" | "card">("list");
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.phone.includes(searchQuery);
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate paginated data
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedBookings = filteredBookings.slice(startIndex, endIndex);

  const handlePageChange = (page: number, size: number) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };


  const getStatusBadge = (status: string) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case "active":
        return `${baseClasses} bg-green-100 text-green-800`;
      case "inactive":
        return `${baseClasses} bg-red-100 text-red-800`;
      case "pending":
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      default:
        return baseClasses;
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      setBookings(bookings.filter(booking => booking.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    const booking = bookings.find(b => b.id === id);
    if (!booking) return;

    const newStatus = booking.status === "active" ? "inactive" : "active";
    setBookings(bookings.map(b =>
      b.id === id ? { ...b, status: newStatus } : b
    ));
  };

  const BookingListItem = ({ booking }: { booking: BookingData }) => (
    <tr className="border hover:bg-gray-50 transition-colors">
      <td className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${booking.name}`} />
            <AvatarFallback>{booking.name.split(' ').map(n => n[0]).join('').toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">{booking.name}</h3>
            <p className="text-sm text-gray-600">{booking.email}</p>
          </div>
        </div>
      </td>
      <td className="p-4">
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Phone className="w-3 h-3" />
          {booking.phone}
        </div>
      </td>
      <td className="p-4">
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Calendar className="w-3 h-3" />
          <div>
            <div>{new Date(booking.preferredDate).toLocaleDateString()}</div>
            <div className="text-xs">{booking.preferredTime}</div>
          </div>
        </div>
      </td>
      <td className="p-4">
        <span className={getStatusBadge(booking.status)}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </td>
      <td className="p-4">
        <div className="text-xs text-gray-500">
          Booked {new Date(booking.createdAt).toLocaleDateString()}
        </div>
      </td>
      <td className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1 hover:bg-gray-100 rounded">
              <MoreVertical className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => toggleStatus(booking.id)}>
              {booking.status === "active" ? "Mark Inactive" : "Mark Active"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleDelete(booking.id)} className="text-red-600">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );

  return (
    <div className="px-6 md:px-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Bookings</h1>
        <p className="text-gray-600">Manage and track all consultation bookings</p>
      </div>

      <div className="bg-card rounded-xl p-4 shadow-card mb-6 animate-fade-in border border-gray-300">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative rounded-lg border border-gray-300 ">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2 rounded-lg border border-gray-300">
            <Select value={statusFilter} onValueChange={(value: "all" | "active" | "inactive" | "pending") => setStatusFilter(value)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>

          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-4 font-medium text-gray-700"
                onClick={() => handleSort("name")}
              >
                <div className="flex items-center gap-1">
                  Customer
                  <img
                    src="/sortingIcon.svg"
                    alt="sort"
                    className="w-3 h-3"
                  />
                </div>
              </th>
              <th className="text-left p-4 font-medium text-gray-700"
                onClick={() => handleSort("phone")}
              >
                <div className="flex items-center gap-1">
                Phone
                 <img
                    src="/sortingIcon.svg"
                    alt="sort"
                    className="w-3 h-3"
                  />
                </div>
                </th>
              <th className="text-left p-4 font-medium text-gray-700">Appointment</th>
              <th className="text-left p-4 font-medium text-gray-700">Status</th>
              <th className="text-left p-4 font-medium text-gray-700">Booked Date</th>
              <th className="text-left p-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBookings.map(booking => (
              <BookingListItem key={booking.id} booking={booking} />
            ))}
          </tbody>
        </table>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="flex justify-center mb-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Loading bookings...</h3>
          <p className="text-gray-500">Please wait while we fetch your bookings.</p>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="text-center py-12">
          <div className="flex justify-center mb-4">
            <Calendar className="w-12 h-12 text-gray-300" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
          <p className="text-gray-500">
            No bookings have been created yet
          </p>
        </div>
      ) : null}

      {/* Pagination */}
      <CommonPagination
        totalItems={filteredBookings.length}
        initialPage={currentPage}
        initialPageSize={pageSize}
        onPageChange={handlePageChange}
        className="px-6 py-4 border-t border-border"
      />
    </div>
  );
}