import React from "react";
import { PayPalButtons } from "@paypal/react-paypal-js";

function PayPalCheckout({ amount, onSuccess }) {
  return (
    <div className="mt-4">
      <PayPalButtons
        forceReRender={[amount]}
        style={{ layout: "vertical", color: "blue", shape: "pill" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: amount,
                },
              },
            ],
          });
        }}
        onApprove={(data, actions) => {
          return actions.order.capture().then((details) => {
            onSuccess(details);
          });
        }}
        onError={(err) => {
          console.error("PayPal Error", err);
          alert("Something went wrong with the payment.");
        }}
      />
    </div>
  );
}

export default PayPalCheckout;
