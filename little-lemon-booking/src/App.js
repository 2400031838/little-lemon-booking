import React from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import BookingForm from "./components/bookingform";

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="booking-section">
          <h2>Reserve Your Table</h2>
          <BookingForm />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
