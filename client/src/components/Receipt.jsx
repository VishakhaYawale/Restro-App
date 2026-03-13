import React from "react";
import "./receipt.css";

export default function Receipt({ items, total, billNo }) {
  const date = new Date().toLocaleString();

  return (
    <div className="receipt-container">
      <div className="receipt">
        <h3 className="text-center">Restaurant Billing System</h3>
        <p className="text-center">Pune, Maharashtra</p>
        <hr />

        <p>Bill No: {billNo}</p>
        <p>Date: {date}</p>
        <hr />

        <table className="receipt-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>₹</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr />

        <h4 className="text-end">Total: ₹ {total}</h4>

        <hr />
        <p className="text-center">Thank You! Visit Again 😊</p>
      </div>
    </div>
  );
}