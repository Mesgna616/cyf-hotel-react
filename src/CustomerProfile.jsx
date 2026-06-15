import React, { useState, useEffect } from "react";

const CustomerProfile = props => {
  const [customer, setCustomer] = useState("");
  useEffect(() => {
    if (!props.id) return;
    fetch(`https://cyf-react.glitch.me/customers/${props.id}`)
      .then(res => res.json())
      .then(data => {
        setCustomer(data);
      })
      .catch(() => setCustomer(""));
  }, [props.id]);

  return (
    <>
      {customer.id ? (
        <div className="customer-profile">
          <p className="customer-id"> Customer {props.id} Profile</p>
          <ul>
            <li>{customer.email}</li>
            <li>{customer.phoneNumber}</li>
            <li>VIP: {customer.vip ? "Yes " : "No"}</li>
          </ul>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default CustomerProfile;
