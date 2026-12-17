import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../utils/firebase";
import "./booking-module.css";

const BookingComponent = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    customService: "",
    date: "",
    time: "",
  });

  // Prefill name and email once Firebase has the signed-in user
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: currentUser.displayName || "",
        email: currentUser.email || "",
      }));
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert("Please log in to book a service.");
      navigate("/login");
      return;
    }
    const { customService, ...booking } = formData;
    if (booking.service === "other") {
      booking.service = customService.trim();
      if (!booking.service) return;
    }
    try {
      await addDoc(collection(db, "servicebookings"), {
        ...booking,
        userId: currentUser.uid,
        createdAt: serverTimestamp(),
      });
      navigate("/confirmation", { state: { ...booking } });
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("Failed to submit booking. Please try again.");
    }
  };

  return (
    <div className="booking-container">
      <h2>Book a Service</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="service">Service</label>
          <select
            id="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">Select a service</option>
            <option value="oil-change">Oil Change</option>
            <option value="tire-rotation">Tire Rotation</option>
            <option value="brake-inspection">Brake Inspection</option>
            <option value="battery-replacement">Battery Replacement</option>
            <option value="other">Other (describe it)</option>
          </select>
        </div>
        {formData.service === "other" && (
          <div className="form-group">
            <label htmlFor="customService">Describe the service</label>
            <input
              type="text"
              id="customService"
              value={formData.customService}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>
        )}
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="time">Time</label>
          <input
            type="time"
            id="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary booking-button">
          Book Now
        </button>
      </form>
    </div>
  );
};

export default BookingComponent;
