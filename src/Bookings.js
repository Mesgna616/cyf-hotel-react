import React, { useState, useEffect } from "react";
import Search from "./Search.js";
import SearchResults from "./SearchResult.jsx";
import FakeBookings from "./fakeBookings.json";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://cyf-react.glitch.me/delayed")
      .then(res => {
        if (res.status === 500) {
          throw new Error(res.status);
        } else {
          return res.json();
        }
      })
      .then(data => {
        setBookings(data);
        setAllBookings(data);
        setLoading(false);
      })
      .catch(() => {
        setBookings(FakeBookings);
        setAllBookings(FakeBookings);
        setLoading(false);
      });
  }, []);

  function search(searchVal) {
    if (!searchVal) {
      setBookings(allBookings);
      return;
    }
    setBookings(
      allBookings.filter(guest => {
        return (
          guest.firstName.toLowerCase().includes(searchVal.toLowerCase()) ||
          guest.surname.toLowerCase().includes(searchVal.toLowerCase())
        );
      })
    );
  }

  return (
    <div className="App-content">
      <div className="container">
        <Search search={search} />
        {!loading ? (
          <SearchResults results={bookings} />
        ) : (
          <p className="loading">Loading..... Please Wait</p>
        )}
      </div>
    </div>
  );
};

export default Bookings;
