import { Link, useLocation } from "react-router-dom";
import "./confirmation-module.css";

// oil-change -> Oil Change (custom services stay readable too)
const formatService = (service) =>
  service.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const Confirmation = () => {
  const { state: booking } = useLocation();

  // Someone opened /confirmation without submitting a booking
  if (!booking) {
    return (
      <main className="confirmation">
        <h2>No booking to show</h2>
        <Link to="/booking">Book a service</Link>
      </main>
    );
  }

  return (
    <main className="confirmation">
      <h2>Booking received</h2>
      <p>Thank you, {booking.name}. Here is what you booked:</p>
      <dl>
        <dt>Service</dt>
        <dd>{formatService(booking.service)}</dd>
        <dt>Date</dt>
        <dd>{booking.date}</dd>
        <dt>Time</dt>
        <dd>{booking.time}</dd>
        <dt>Phone</dt>
        <dd>{booking.phone}</dd>
        <dt>Email</dt>
        <dd>{booking.email}</dd>
      </dl>
      <Link to="/">Back to home</Link>
    </main>
  );
};

export default Confirmation;
