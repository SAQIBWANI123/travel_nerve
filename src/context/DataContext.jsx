import React, { createContext, useContext, useState, useEffect } from "react";
import {
  destinations as initialDestinations,
  packages as initialPackages,
  blogPosts as initialBlogs
} from "../data";

const DataContext = createContext();

const initialBookings = [
  {
    id: "BK-9021",
    customerName: "Rahul & Pooja Sharma",
    phone: "+91 98765 12345",
    email: "rahul.sharma@example.com",
    packageId: "kashmir-exotic-honeymoon",
    packageTitle: "Exotic Kashmir Luxury Honeymoon",
    travelDate: "2025-04-12",
    travellers: "2 Adults (Couple)",
    amountPaid: "₹5,000",
    totalAmount: "₹32,999",
    status: "Deposit Verified",
    paymentMode: "UPI / Google Pay",
    txRef: "UPI/504938210928/GPay",
    createdAt: "2025-02-18 14:30"
  },
  {
    id: "BK-9022",
    customerName: "Venkatesh Iyer",
    phone: "+91 99887 76655",
    email: "venky.iyer@example.com",
    packageId: "ladakh-biker-safari",
    packageTitle: "Royal Enfield Ladakh Motorcycle Expedition",
    travelDate: "2025-06-10",
    travellers: "Solo Rider",
    amountPaid: "₹5,000",
    totalAmount: "₹45,999",
    status: "Pending Verification",
    paymentMode: "UPI / PhonePe",
    txRef: "UPI/504988771122/PhonePe",
    createdAt: "2025-02-18 17:15"
  },
  {
    id: "BK-9023",
    customerName: "Dr. Smita Kulkarni",
    phone: "+91 94220 11223",
    email: "smita.k@example.com",
    packageId: "ladakh-pangong-discovery",
    packageTitle: "Ladakh High Passes & Pangong Tso Discovery",
    travelDate: "2025-05-20",
    travellers: "Family (4 Members)",
    amountPaid: "₹5,000",
    totalAmount: "₹39,999",
    status: "Paid in Full",
    paymentMode: "Bank Transfer (NEFT)",
    txRef: "NFT5892019482",
    createdAt: "2025-02-17 11:00"
  }
];

const defaultPaymentSettings = {
  upiId: "saqibwani2255-1@okicici",
  upiName: "saqib Wani",
  depositAmount: "5000",
  contactPhone: "+91 8492057147",
  whatsappNumber: "+918492057147"
};

export function DataProvider({ children }) {
  // Packages State
  const [packages, setPackages] = useState(() => {
    const saved = localStorage.getItem("tnk_packages");
    return saved ? JSON.parse(saved) : initialPackages;
  });

  // Destinations State
  const [destinations, setDestinations] = useState(() => {
    const saved = localStorage.getItem("tnk_destinations");
    return saved ? JSON.parse(saved) : initialDestinations;
  });

  // Blogs State
  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem("tnk_blogs");
    return saved ? JSON.parse(saved) : initialBlogs;
  });

  // Bookings State
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem("tnk_bookings");
    return saved ? JSON.parse(saved) : initialBookings;
  });

  // Payment Settings
  const [paymentSettings, setPaymentSettings] = useState(() => {
    const saved = localStorage.getItem("tnk_payment_settings");
    if (!saved) return defaultPaymentSettings;
    const parsed = JSON.parse(saved);
    if (parsed.upiId === "travelnerve@upi") {
      return defaultPaymentSettings;
    }
    return parsed;
  });

  // Admin Login State
  const [adminAuth, setAdminAuth] = useState(() => {
    const saved = localStorage.getItem("tnk_admin_auth");
    return saved ? JSON.parse(saved) : { isLoggedIn: false, user: null };
  });

  // Save to LocalStorage on state update
  useEffect(() => {
    localStorage.setItem("tnk_packages", JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem("tnk_destinations", JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    localStorage.setItem("tnk_blogs", JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem("tnk_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("tnk_payment_settings", JSON.stringify(paymentSettings));
  }, [paymentSettings]);

  useEffect(() => {
    localStorage.setItem("tnk_admin_auth", JSON.stringify(adminAuth));
  }, [adminAuth]);

  // Packages CRUD
  const addPackage = (newPkg) => {
    const pkgWithId = {
      ...newPkg,
      id: newPkg.id || `pkg-${Date.now()}`
    };
    setPackages((prev) => [pkgWithId, ...prev]);
    return pkgWithId;
  };

  const updatePackage = (id, updatedFields) => {
    setPackages((prev) =>
      prev.map((pkg) => (pkg.id === id ? { ...pkg, ...updatedFields } : pkg))
    );
  };

  const deletePackage = (id) => {
    setPackages((prev) => prev.filter((pkg) => pkg.id !== id));
  };

  // Destinations CRUD
  const addDestination = (newDest) => {
    const destWithId = {
      ...newDest,
      id: newDest.id || `dest-${Date.now()}`
    };
    setDestinations((prev) => [destWithId, ...prev]);
    return destWithId;
  };

  const updateDestination = (id, updatedFields) => {
    setDestinations((prev) =>
      prev.map((dest) => (dest.id === id ? { ...dest, ...updatedFields } : dest))
    );
  };

  const deleteDestination = (id) => {
    setDestinations((prev) => prev.filter((dest) => dest.id !== id));
  };

  // Bookings & Payments Operations
  const addBookingRecord = (bookingData) => {
    const newRecord = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleString(),
      status: "Pending Verification",
      ...bookingData
    };
    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const deleteBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  // Settings & Auth
  const updateSettings = (newSettings) => {
    setPaymentSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const loginAdmin = (username, password) => {
    if ((username === "admin" && password === "admin123") || username === "demo") {
      const auth = { isLoggedIn: true, user: { name: "Travel Nerve Admin", role: "Administrator" } };
      setAdminAuth(auth);
      return { success: true };
    }
    return { success: false, message: "Invalid username or password (Use admin / admin123)" };
  };

  const logoutAdmin = () => {
    setAdminAuth({ isLoggedIn: false, user: null });
  };

  const resetToDefaultData = () => {
    setPackages(initialPackages);
    setDestinations(initialDestinations);
    setBlogs(initialBlogs);
    setBookings(initialBookings);
    setPaymentSettings(defaultPaymentSettings);
    localStorage.clear();
  };

  return (
    <DataContext.Provider
      value={{
        packages,
        destinations,
        blogs,
        bookings,
        paymentSettings,
        adminAuth,
        addPackage,
        updatePackage,
        deletePackage,
        addDestination,
        updateDestination,
        deleteDestination,
        addBookingRecord,
        updateBookingStatus,
        deleteBooking,
        updateSettings,
        loginAdmin,
        logoutAdmin,
        resetToDefaultData
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
