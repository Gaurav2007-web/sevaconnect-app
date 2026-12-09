import AwsCloudPanel from './AwsCloudPanel.jsx';
import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';
import {
  Wrench,
  Star,
  MapPin,
  Sparkles,
  Zap,
  ShieldCheck,
  FileText,
  Share2,
  BarChart3,
  Database,
  CheckCircle2,
  Tag
} from 'lucide-react';

const SEED_PROVIDERS = [
  { id: 'p1', name: 'Rajesh Sharma', category: 'Electrician', city: 'Bhopal', rating: 4.9, jobs: 142, price: 299, experience: '8 Years', verified: true },
  { id: 'p2', name: 'Amit Verma', category: 'Plumber', city: 'Bhopal', rating: 4.8, jobs: 98, price: 249, experience: '6 Years', verified: true },
  { id: 'p3', name: 'Suresh Cooling Care', category: 'AC Repair', city: 'Indore', rating: 4.9, jobs: 215, price: 499, experience: '10 Years', verified: true },
  { id: 'p4', name: 'Deepak Woodworks', category: 'Carpenter', city: 'Bhopal', rating: 4.7, jobs: 76, price: 349, experience: '5 Years', verified: true },
  { id: 'p5', name: 'CleanPro Home Services', category: 'Home Cleaning', city: 'Indore', rating: 4.8, jobs: 180, price: 799, experience: '7 Years', verified: true },
  { id: 'p6', name: 'Vikram Power Solutions', category: 'Electrician', city: 'Jabalpur', rating: 4.6, jobs: 64, price: 279, experience: '4 Years', verified: true },
];

const SEED_BOOKINGS = [
  {
    id: 'b1',
    bookingCode: 'SC-101',
    service: 'AC Repair',
    provider: 'Suresh Cooling Care',
    customer: 'Gaurav Yadav',
    phone: '9876543210',
    address: 'MP Nagar, Bhopal',
    date: '2026-12-10',
    time: '11:00 AM',
    isExpress: true,
    promoApplied: 'NONE',
    total: 648,
    fee: 50,
    otp: '4829',
    status: 'Confirmed'
  }
];

export default function App({ isCloudConnected = false }) {
  const [providers, setProviders] = useState(() => {
    const saved = localStorage.getItem('sc_providers_v2');
    return saved ? JSON.parse(saved) : SEED_PROVIDERS;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('sc_bookings_v2');
    return saved ? JSON.parse(saved) : SEED_BOOKINGS;
  });

  const [cloudSynced, setCloudSynced] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('explore');
  const [selectedProvider, setSelectedProvider] = useState(null);

  // AI Diagnosis State
  const [problemInput, setProblemInput] = useState('');
  const [aiDiagnosis, setAiDiagnosis] = useState(null);

  // Booking Modal State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [isExpress, setIsExpress] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Partner Form State
  const [partnerName, setPartnerName] = useState('');
  const [partnerCategory, setPartnerCategory] = useState('Electrician');
  const [partnerCity, setPartnerCity] = useState('');
  const [partnerPrice, setPartnerPrice] = useState('');
  const [partnerExp, setPartnerExp] = useState('');

  // Load from AWS Amplify Gen 2 (Amazon DynamoDB) if connected
  useEffect(() => {
    localStorage.setItem('sc_providers_v2', JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem('sc_bookings_v2', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (!isCloudConnected) return;
    let client;
    try {
      client = generateClient();
      const loadCloudData = async () => {
        const [{ data: cloudPros }, { data: cloudBooks }] = await Promise.all([
          client.models.Provider.list(),
          client.models.Booking.list()
        ]);
        if (cloudPros && cloudPros.length > 0) {
          setProviders([...cloudPros, ...SEED_PROVIDERS]);
        }
        if (cloudBooks && cloudBooks.length > 0) {
          setBookings([...cloudBooks, ...SEED_BOOKINGS]);
        }
        setCloudSynced(true);
      };
      loadCloudData();
    } catch (err) {
      console.warn('Running with local persistence fallback:', err);
    }
  }, [isCloudConnected]);

  const categories = ['All', 'Electrician', 'Plumber', 'AC Repair', 'Carpenter', 'Home Cleaning'];

  // Smart AI Diagnosis Engine
  const handleAnalyzeProblem = (e) => {
    e.preventDefault();
    const text = problemInput.toLowerCase().trim();
    if (!text) return;

    let detected = {
      category: 'Electrician',
      issue: 'General Electrical Inspection & Wiring Check',
      estimate: '₹299 – ₹499',
      urgency: 'Standard Same-Day Visit'
    };

    if (text.includes('ac') || text.includes('cool') || text.includes('gas') || text.includes('air')) {
      detected = {
        category: 'AC Repair',
        issue: 'AC Cooling / Water Leakage / Gas Pressure Servicing',
        estimate: '₹499 – ₹899',
        urgency: 'Recommended: 60-Min Express Visit'
      };
    } else if (text.includes('water') || text.includes('pipe') || text.includes('tap') || text.includes('leak') || text.includes('flush') || text.includes('plumb')) {
      detected = {
        category: 'Plumber',
        issue: 'Pipeline Leakage / Tap & Valve Replacement',
        estimate: '₹249 – ₹549',
        urgency: 'Recommended: 60-Min Express Visit'
      };
    } else if (text.includes('door') || text.includes('wood') || text.includes('lock') || text.includes('furniture') || text.includes('bed')) {
      detected = {
        category: 'Carpenter',
        issue: 'Door Hinge / Lock Alignment & Woodwork Repair',
        estimate: '₹349 – ₹699',
        urgency: 'Standard Scheduled Slot'
      };
    } else if (text.includes('clean') || text.includes('sofa') || text.includes('bathroom') || text.includes('kitchen') || text.includes('dust')) {
      detected = {
        category: 'Home Cleaning',
        issue: 'Deep Home & Sanitization Package',
        estimate: '₹799 – ₹1,499',
        urgency: 'Scheduled 2-Hour Slot'
      };
    } else if (text.includes('switch') || text.includes('fan') || text.includes('mcb') || text.includes('light') || text.includes('wire') || text.includes('inverter')) {
      detected = {
        category: 'Electrician',
        issue: 'MCB / Switchboard / Fan & Inverter Fault Repair',
        estimate: '₹279 – ₹599',
        urgency: 'Recommended: 60-Min Express Visit'
      };
    }

    setAiDiagnosis(detected);
    setSelectedCategory(detected.category);
  };

  const filteredProviders = providers.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Dynamic Pricing Calculator
  const platformFee = 50;
  const expressCharge = isExpress ? 99 : 0;
  const discount = promoCode.trim().toUpperCase() === 'FIRST50' ? 50 : 0;
  const finalTotal = selectedProvider
    ? Math.max(99, selectedProvider.price + platformFee + expressCharge - discount)
    : 0;

  const handleBookService = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const otpCode = String(Math.floor(1000 + Math.random() * 9000));
    const bookingCode = 'SC-' + Math.floor(100 + Math.random() * 900);

    const newBooking = {
      id: Date.now().toString(),
      bookingCode,
      service: selectedProvider.category,
      provider: selectedProvider.name,
      customer: customerName,
      phone: customerPhone,
      address: customerAddress,
      date: bookingDate,
      time: isExpress ? 'Within 60 Mins (Express)' : bookingTime,
      isExpress,
      promoApplied: discount > 0 ? 'FIRST50' : 'NONE',
      total: finalTotal,
      fee: platformFee,
      otp: otpCode,
      status: 'Confirmed'
    };

    if (isCloudConnected) {
      try {
        const client = generateClient();
        await client.models.Booking.create({
          bookingCode: newBooking.bookingCode,
          service: newBooking.service,
          provider: newBooking.provider,
          customer: newBooking.customer,
          phone: newBooking.phone,
          address: newBooking.address,
          date: newBooking.date,
          time: newBooking.time,
          isExpress: newBooking.isExpress,
          promoApplied: newBooking.promoApplied,
          total: newBooking.total,
          fee: newBooking.fee,
          otp: newBooking.otp,
          status: newBooking.status,
        });
      } catch (err) {
        console.warn('Saved locally while cloud syncs:', err);
      }
    }

    setBookings([newBooking, ...bookings]);
    setSelectedProvider(null);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setBookingDate('');
    setIsExpress(false);
    setPromoCode('');
    setIsSubmitting(false);
    setActiveTab('bookings');
  };

  const handlePartnerRegister = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const newProvider = {
      id: Date.now().toString(),
      name: partnerName,
      category: partnerCategory,
      city: partnerCity,
      rating: 5.0,
      jobs: 1,
      price: Number(partnerPrice),
      experience: partnerExp + ' Years',
      verified: true
    };

    if (isCloudConnected) {
      try {
        const client = generateClient();
        await client.models.Provider.create({
          name: newProvider.name,
          category: newProvider.category,
          city: newProvider.city,
          rating: newProvider.rating,
          jobs: newProvider.jobs,
          price: newProvider.price,
          experience: newProvider.experience,
          verified: true,
        });
      } catch (err) {
        console.warn('Saved locally while cloud syncs:', err);
      }
    }

    setProviders([newProvider, ...providers]);
    setPartnerName('');
    setPartnerCity('');
    setPartnerPrice('');
    setPartnerExp('');
    setIsSubmitting(false);
    setActiveTab('explore');
  };

  const handleDownloadInvoice = (b) => {
    const invoiceText = [
      '==========================================',
      '        SEVACONNECT TAX INVOICE           ',
      '   Hyperlocal Home Services Marketplace   ',
      '==========================================',
      `Booking ID     : ${b.bookingCode || b.id}`,
      `Date & Slot    : ${b.date} | ${b.time}`,
      `Customer Name  : ${b.customer}`,
      `Phone          : ${b.phone || 'Verified User'}`,
      `Service Address: ${b.address}`,
      '------------------------------------------',
      `Category       : ${b.service}`,
      `Technician     : ${b.provider} (Verified Pro)`,
      `Priority Mode  : ${b.isExpress ? '60-Min Express (+₹99)' : 'Standard Slot'}`,
      `Promo Code     : ${b.promoApplied || 'NONE'}`,
      `Platform Fee   : ₹${b.fee}`,
      `Total Payable  : ₹${b.total}`,
      '------------------------------------------',
      `SERVICE START OTP: ${b.otp || '4829'}`,
      '(Share OTP only when technician arrives)',
      '=========================================='
    ].join('\n');

    const blob = new Blob([invoiceText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${b.bookingCode || b.id}-SevaConnect-Invoice.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleWhatsAppShare = (b) => {
    const msg = encodeURIComponent(
      `✅ *SevaConnect Booking Confirmed!*\n` +
      `Booking ID: *${b.bookingCode || b.id}*\n` +
      `Service: ${b.service} by *${b.provider}*\n` +
      `Slot: ${b.date} (${b.time})\n` +
      `Total: ₹${b.total}\n` +
      `🔐 Service Start OTP: *${b.otp || '4829'}*`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const totalRevenue = bookings.reduce((sum, item) => sum + item.fee, 0);
  const grossGMV = bookings.reduce((sum, item) => sum + item.total, 0);

  // Analytics Aggregation
  const categoryStats = categories
    .filter((c) => c !== 'All')
    .map((cat) => {
      const count = bookings.filter((b) => b.service === cat).length;
      const gmv = bookings.filter((b) => b.service === cat).reduce((s, b) => s + b.total, 0);
      return { cat, count, gmv };
    });

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <Wrench size={26} color="#38bdf8" />
          Seva<span>Connect</span>
          <span className="cloud-pill">
            <Database size={12} style={{ display: 'inline', marginRight: '4px' }} />
            {cloudSynced || isCloudConnected ? 'AWS DynamoDB Live' : 'AWS Amplify Ready'}
          </span>
        </div>
        <div className="nav-btns">
          <button className={activeTab === 'explore' ? 'active' : ''} onClick={() => setActiveTab('explore')}>
            Find Services
          </button>
          <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>
            My Bookings ({bookings.length})
          </button>
          <button className={activeTab === 'analytics' ? 'active' : ''} onClick={() => setActiveTab('analytics')}>
            <BarChart3 size={15} /> Revenue Analytics
          </button>
          <button className={activeTab === 'partner' ? 'active' : ''} onClick={() => setActiveTab('partner')}>
            Join as Pro
          </button>
        </div>
      </nav>
      <AwsCloudPanel isCloudConnected={isCloudConnected} />

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-tag">⚡ Powered by AWS Amplify Gen 2 & Amazon DynamoDB</div>
        <h1>Trusted Local Home Services, Booked in Seconds</h1>
        <p>Verified electricians, plumbers, and AC technicians in Tier-2 & Tier-3 cities with upfront pricing, OTP protection, and 60-minute express dispatch.</p>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by city (e.g., Bhopal, Indore, Jabalpur) or service..."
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
            <p>Active Cloud Bookings</p>
          </div>
          <div className="stat-card">
            <h3>₹{grossGMV}</h3>
            <p>Gross Marketplace GMV</p>
          </div>
          <div className="stat-card">
            <h3>₹{totalRevenue}</h3>
            <p>Net Platform Fee Revenue</p>
          </div>
        </div>

        {/* TAB 1: EXPLORE SERVICES + AI ESTIMATOR */}
        {activeTab === 'explore' && (
          <>
            {/* Smart AI Problem Diagnosis & Cost Estimator */}
            <div className="ai-panel">
              <div className="ai-header">
                <Sparkles size={18} /> Smart Problem Diagnosis & Instant Cost Estimator
              </div>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>
                Describe your household issue in plain English or Hinglish (e.g., &quot;AC not cooling properly&quot; or &quot;Bathroom tap leaking&quot;) to match the right specialist and price range.
              </p>
              <form className="ai-input-row" onSubmit={handleAnalyzeProblem}>
                <input
                  type="text"
                  placeholder="Describe your repair issue here..."
                  value={problemInput}
                  onChange={(e) => setProblemInput(e.target.value)}
                />
                <button type="submit" className="btn-primary">
                  Diagnose & Match Pro
                </button>
              </form>

              {aiDiagnosis && (
                <div className="ai-result">
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#7dd3fc', fontWeight: 700 }}>
                      RECOMMENDED CATEGORY: {aiDiagnosis.category.toUpperCase()}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: '2px' }}>
                      {aiDiagnosis.issue}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '3px' }}>
                      Estimated Repair Cost: <strong>{aiDiagnosis.estimate}</strong> • {aiDiagnosis.urgency}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setAiDiagnosis(null);
                      setProblemInput('');
                      setSelectedCategory('All');
                    }}
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>

            <div className="categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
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
                    <div className="badge-row">
                      <span className="badge">{provider.category}</span>
                      <span className="verified-tag">
                        <ShieldCheck size={13} style={{ display: 'inline', marginRight: '3px' }} />
                        KYC Verified
                      </span>
                    </div>
                    <h3>{provider.name}</h3>
                    <div className="meta">
                      <span><MapPin size={14} style={{ display: 'inline' }} /> {provider.city} • {provider.experience} exp</span>
                      <span><Star size={14} color="#eab308" fill="#eab308" style={{ display: 'inline' }} /> {provider.rating} ({provider.jobs} jobs completed)</span>
                    </div>
                  </div>
                  <div className="price-row">
                    <div>
                      <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block' }}>Base Visiting Charge</span>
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

        {/* TAB 2: MY BOOKINGS (WITH OTP, INVOICE & WHATSAPP) */}
        {activeTab === 'bookings' && (
          <div>
            <h2 style={{ marginBottom: '1rem' }}>Your Scheduled & Cloud-Synced Bookings</h2>
            {bookings.map((b) => (
              <div className="booking-item" key={b.id}>
                <div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="badge">{b.bookingCode || b.id} • {b.service}</span>
                    {b.isExpress && (
                      <span className="badge" style={{ background: '#fef3c7', color: '#b45309' }}>
                        ⚡ 60-Min Express
                      </span>
                    )}
                  </div>
                  <h3>{b.provider}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '4px' }}>
                    Customer: <strong>{b.customer}</strong> {b.phone ? `(${b.phone})` : ''} | Address: {b.address}
                  </p>
                  <p style={{ color: '#64748b', fontSize: '0.88rem', marginTop: '2px' }}>
                    Schedule: {b.date} at {b.time}
                  </p>
                  <p style={{ fontSize: '0.9rem', marginTop: '6px', color: '#0f172a' }}>
                    Total Paid: <strong>₹{b.total}</strong> (Includes ₹{b.fee} Platform Fee {b.promoApplied && b.promoApplied !== 'NONE' ? `• Promo ${b.promoApplied} Applied` : ''})
                  </p>
                  <div className="otp-badge">
                    🔐 Service Start OTP: {b.otp || '4829'}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <span className="status-confirmed">
                    <CheckCircle2 size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {b.status}
                  </span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button type="button" className="btn-secondary" onClick={() => handleDownloadInvoice(b)}>
                      <FileText size={14} /> Invoice
                    </button>
                    <button type="button" className="btn-whatsapp" onClick={() => handleWhatsAppShare(b)}>
                      <Share2 size={14} /> WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: COMMERCIAL UNIT-ECONOMICS ANALYTICS */}
        {activeTab === 'analytics' && (
          <div>
            <h2 style={{ marginBottom: '0.4rem' }}>Live Commercial Traction & Unit Economics</h2>
            <p style={{ color: '#64748b', fontSize: '0.92rem', marginBottom: '1rem' }}>
              Real-time marketplace performance across Tier-2/Tier-3 service verticals (₹50 flat commission per booking + Express surge margin).
            </p>

            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>Category-Wise Demand & GMV</h3>
                {categoryStats.map((item) => {
                  const pct = bookings.length ? Math.round((item.count / bookings.length) * 100) : 0;
                  return (
                    <div className="bar-row" key={item.cat}>
                      <div className="bar-label">
                        <span>{item.cat} ({item.count} bookings)</span>
                        <span>₹{item.gmv} GMV</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${Math.max(pct, 8)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="analytics-card">
                <h3>SaaS & Marketplace Unit Economics</h3>
                <div className="bill-summary" style={{ marginTop: '12px' }}>
                  <div className="bill-row">
                    <span>Customer Acquisition Cost (CAC)</span>
                    <strong>₹0 (Organic Hyperlocal SEO)</strong>
                  </div>
                  <div className="bill-row">
                    <span>Partner Onboarding Fee</span>
                    <strong>₹0 (Zero-Friction Supply)</strong>
                  </div>
                  <div className="bill-row">
                    <span>Take-Rate / Platform Fee</span>
                    <strong>₹50 Flat + ₹99 Express Option</strong>
                  </div>
                  <div className="bill-row">
                    <span>AWS Amplify + DynamoDB Infra Cost</span>
                    <strong style={{ color: '#16a34a' }}>$0.00 / mo (Free Tier)</strong>
                  </div>
                  <div className="bill-row bill-total">
                    <span>Net Platform Margin</span>
                    <span>~98.5% Gross Margin</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: JOIN AS SERVICE PARTNER */}
        {activeTab === 'partner' && (
          <div className="modal" style={{ maxWidth: '550px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Register as a Service Professional</h2>
            <p style={{ color: '#64748b', marginBottom: '1.3rem', fontSize: '0.9rem' }}>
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
                <input required type="number" min="99" placeholder="e.g. 299" value={partnerPrice} onChange={(e) => setPartnerPrice(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Experience (in Years)</label>
                <input required type="number" min="1" placeholder="e.g. 5" value={partnerExp} onChange={(e) => setPartnerExp(e.target.value)} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
                {isSubmitting ? 'Syncing to AWS DynamoDB...' : 'List My Service Now'}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* BOOKING MODAL */}
      {selectedProvider && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 style={{ marginBottom: '0.3rem' }}>Book {selectedProvider.name}</h2>
            <p style={{ color: '#64748b', fontSize: '0.88rem', marginBottom: '1rem' }}>
              {selectedProvider.category} • {selectedProvider.city} • KYC Verified Pro
            </p>
            <form onSubmit={handleBookService}>
              <div className="form-group">
                <label>Your Full Name</label>
                <input required type="text" placeholder="e.g. Ravi Sharma" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Mobile Number (for OTP & WhatsApp)</label>
                <input required type="tel" pattern="[0-9]{10}" placeholder="10-digit mobile number" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Service Address</label>
                <input required type="text" placeholder="House No, Colony, City" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label>Preferred Date</label>
                  <input required type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Time Slot</label>
                  <select value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} disabled={isExpress}>
                    <option>10:00 AM</option>
                    <option>12:00 PM</option>
                    <option>03:00 PM</option>
                    <option>06:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Express 60-Min Surge Toggle */}
              <div className="express-box">
                <div>
                  <strong style={{ fontSize: '0.9rem', color: '#92400e', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Zap size={15} /> 60-Min Emergency Express Dispatch
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: '#78350f' }}>Priority technician arrival (+₹99)</span>
                </div>
                <input
                  type="checkbox"
                  checked={isExpress}
                  onChange={(e) => setIsExpress(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
              </div>

              {/* Promo Code Input */}
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Tag size={14} /> Promo Code (Try: <code style={{ background: '#f1f5f9', padding: '1px 5px', borderRadius: '4px' }}>FIRST50</code>)
                </label>
                <input
                  type="text"
                  placeholder="Enter FIRST50 for ₹50 off"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
              </div>

              {/* Transparent Itemized Bill */}
              <div className="bill-summary">
                <div className="bill-row">
                  <span>Base Visiting Charge</span>
                  <span>₹{selectedProvider.price}</span>
                </div>
                <div className="bill-row">
                  <span>Platform Convenience Fee</span>
                  <span>₹{platformFee}</span>
                </div>
                {isExpress && (
                  <div className="bill-row" style={{ color: '#b45309' }}>
                    <span>60-Min Express Surge</span>
                    <span>+₹{expressCharge}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="bill-row" style={{ color: '#16a34a' }}>
                    <span>Promo Discount (FIRST50)</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="bill-row bill-total">
                  <span>Total Payable</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '1.2rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={isSubmitting}>
                  {isSubmitting ? 'Booking...' : `Confirm & Generate OTP (₹${finalTotal})`}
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

