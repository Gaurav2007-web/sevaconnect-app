import React, { useState } from 'react';
import { Wrench, Star, MapPin } from 'lucide-react';

const INITIAL_PROVIDERS = [
  { id: 1, name: "Rajesh Sharma", category: "Electrician", city: "Bhopal", rating: 4.9, jobs: 142, price: 299, experience: "8 Years", verified: true },
  { id: 2, name: "Amit Verma", category: "Plumber", city: "Bhopal", rating: 4.8, jobs: 98, price: 249, experience: "6 Years", verified: true },
  { id: 3, name: "Suresh Cooling Care", category: "AC Repair", city: "Indore", rating: 4.9, jobs: 215, price: 499, experience: "10 Years", verified: true },
  { id: 4, name: "Deepak Woodworks", category: "Carpenter", city: "Bhopal", rating: 4.7, jobs: 76, price: 349, experience: "5 Years", verified: true },
  { id: 5, name: "CleanPro Home Services", category: "Home Cleaning", city: "Indore", rating: 4.8, jobs: 180, price: 799, experience: "7 Years", verified: true },
  { id: 6, name: "Vikram Power Solutions", category: "Electrician", city: "Jabalpur", rating: 4.6, jobs: 64, price: 279, experience: "4 Years", verified: true },
];

export default function App() {
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("explore");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [bookings, setBookings] = useState([
    {
      id: "BK-101",
      service: "AC Repair",
      provider: "Suresh Cooling Care",
      customer: "Gaurav Yadav",
      address: "MP Nagar, Bhopal",
      date: "2026-12-10",
      time: "11:00 AM",
      total: 549,
      fee: 50,
      status: "Confirmed"
    }
  ]);

  // Booking form state
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("10:00 AM");

  // New Partner form state
  const [partnerName, setPartnerName] = useState("");
  const [partnerCategory, setPartnerCategory] = useState("Electrician");
  const [partnerCity, setPartnerCity] = useState("");
  const [partnerPrice, setPartnerPrice] = useState("");
  const [partnerExp, setPartnerExp] = useState("");

  const categories = ["All", "Electrician", "Plumber", "AC Repair", "Carpenter", "Home Cleaning"];

  const filteredProviders = providers.filter((p) => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleBookService = (e) => {
    e.preventDefault();
    const platformFee = 50;
    const newBooking = {
      id: "BK-" + Math.floor(100 + Math.random() * 900),
      service: selectedProvider.category,
      provider: selectedProvider.name,
      customer: customerName,
      address: customerAddress,
      date: bookingDate,
      time: bookingTime,
      total: selectedProvider.price + platformFee,
      fee: platformFee,
      status: "Confirmed"
    };
    setBookings([newBooking, ...bookings]);
    setSelectedProvider(null);
    setCustomerName("");
    setCustomerAddress("");
    setBookingDate("");
    setActiveTab("bookings");
  };

  const handlePartnerRegister = (e) => {
    e.preventDefault();
    const newProvider = {
      id: providers.length + 1,
      name: partnerName,
      category: partnerCategory,
      city: partnerCity,
      rating: 5.0,
      jobs: 1,
      price: Number(partnerPrice),
      experience: partnerExp + " Years",
      verified: true
    };
    setProviders([newProvider, ...providers]);
    setPartnerName("");
    setPartnerCity("");
    setPartnerPrice("");
    setPartnerExp("");
    setActiveTab("explore");
  };

  const totalRevenue = bookings.reduce((sum, item) => sum + item.fee, 0);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <Wrench size={26} color="#38bdf8" />
          Seva<span>Connect</span>
        </div>
        <div className="nav-btns">
          <button className={activeTab === "explore" ? "active" : ""} onClick={() => setActiveTab("explore")}>
            Find Services
          </button>
          <button className={activeTab === "bookings" ? "active" : ""} onClick={() => setActiveTab("bookings")}>
            My Bookings ({bookings.length})
          </button>
          <button className={activeTab === "partner" ? "active" : ""} onClick={() => setActiveTab("partner")}>
            Join as Pro
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Trusted Local Home Services, Booked in Seconds</h1>
        <p>Verified electricians, plumbers, and AC technicians in your city with transparent pricing and instant slot confirmation.</p>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by city (e.g., Bhopal, Indore) or service..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <div className="container">
        {/* Commercial Metrics Bar */}
        <div className="stats-bar">
          <div className="stat-card">
            <h3>{providers.length}+</h3>
            <p>Verified Local Pros</p>
          </div>
          <div className="stat-card">
            <h3>{bookings.length}</h3>
            <p>Active Bookings</p>
          </div>
          <div className="stat-card">
            <h3>₹{totalRevenue}</h3>
            <p>Platform Fee Generated</p>
          </div>
          <div className="stat-card">
            <h3>4.8 ★</h3>
            <p>Customer Satisfaction</p>
          </div>
        </div>

        {/* TAB 1: EXPLORE SERVICES */}
        {activeTab === "explore" && (
          <>
            <div className="categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid">
              {filteredProviders.map((provider) => (
                <div className="card" key={provider.id}>
                  <div>
                    <span className="badge">{provider.category}</span>
                    <h3>{provider.name}</h3>
                    <div className="meta">
                      <span><MapPin size={14} style={{ display: 'inline' }} /> {provider.city} • {provider.experience} exp</span>
                      <span><Star size={14} color="#eab308" fill="#eab308" style={{ display: 'inline' }} /> {provider.rating} ({provider.jobs} jobs completed)</span>
                    </div>
                  </div>
                  <div className="price-row">
                    <div>
                      <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block' }}>Visiting Charge</span>
                      <span className="price">₹{provider.price}</span>
                    </div>
                    <button className="btn-primary" onClick={() => setSelectedProvider(provider)}>
                      Book Slot
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* TAB 2: MY BOOKINGS */}
        {activeTab === "bookings" && (
          <div>
            <h2 style={{ marginBottom: '1rem' }}>Your Scheduled Services</h2>
            {bookings.map((b) => (
              <div className="booking-item" key={b.id}>
                <div>
                  <span className="badge">{b.id} • {b.service}</span>
                  <h3>{b.provider}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    Customer: {b.customer} | Address: {b.address} | Date: {b.date} at {b.time}
                  </p>
                  <p style={{ fontSize: '0.85rem', marginTop: '4px', color: '#0f172a' }}>
                    Total Paid: <strong>₹{b.total}</strong> (Includes ₹{b.fee} Platform Convenience Fee)
                  </p>
                </div>
                <span className="status-confirmed">✓ {b.status}</span>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: JOIN AS SERVICE PARTNER */}
        {activeTab === "partner" && (
          <div className="modal" style={{ maxWidth: '550px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Register as a Service Professional</h2>
            <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              Grow your local business with SevaConnect. Zero joining fee — pay only ₹50 commission per completed booking.
            </p>
            <form onSubmit={handlePartnerRegister}>
              <div className="form-group">
                <label>Full Name / Business Name</label>
                <input required type="text" placeholder="e.g. Verma Electricals" value={partnerName} onChange={(e) => setPartnerName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Service Category</label>
                <select value={partnerCategory} onChange={(e) => setPartnerCategory(e.target.value)}>
                  <option>Electrician</option>
                  <option>Plumber</option>
                  <option>AC Repair</option>
                  <option>Carpenter</option>
                  <option>Home Cleaning</option>
                </select>
              </div>
              <div className="form-group">
                <label>City</label>
                <input required type="text" placeholder="e.g. Bhopal" value={partnerCity} onChange={(e) => setPartnerCity(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Base Visiting Charge (₹)</label>
                <input required type="number" placeholder="e.g. 299" value={partnerPrice} onChange={(e) => setPartnerPrice(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Experience (in Years)</label>
                <input required type="number" placeholder="e.g. 5" value={partnerExp} onChange={(e) => setPartnerExp(e.target.value)} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                List My Service Now
              </button>
            </form>
          </div>
        )}
      </div>

      {/* BOOKING MODAL */}
      {selectedProvider && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 style={{ marginBottom: '0.5rem' }}>Book {selectedProvider.name}</h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>
              {selectedProvider.category} • Base Charge: ₹{selectedProvider.price} + ₹50 Platform Fee
            </p>
            <form onSubmit={handleBookService}>
              <div className="form-group">
                <label>Your Name</label>
                <input required type="text" placeholder="Enter your full name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Service Address</label>
                <input required type="text" placeholder="House No, Colony, City" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Preferred Date</label>
                <input required type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Preferred Time Slot</label>
                <select value={bookingTime} onChange={(e) => setBookingTime(e.target.value)}>
                  <option>10:00 AM</option>
                  <option>12:00 PM</option>
                  <option>03:00 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '1.5rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                  Confirm Booking (₹{selectedProvider.price + 50})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProvider(null)}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: 'white', cursor: 'pointer' }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}