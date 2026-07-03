import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Orders = () => {
  const [allOrder, setAllorder] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/allOrders").then((res) => {
      setAllorder(res.data);
    });
  });

  return (
    <>
      <div className="orders">
        <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
           
            <th>Price</th>
           
          
            <th>Mode</th>
            
          </tr>
          {allOrder.map((stock, index) => {
            const quantity = stock.qyt ?? stock.qyt ?? 0;
            const curValue = stock.price * quantity;
            const isProfit = curValue - (stock.avg ?? 0) * quantity >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

             return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{quantity}</td>
                <td>{(stock.price ?? 0).toFixed(2)}</td>
                <td>{stock.mode}</td>
                
                
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
        </div>
        <div className="no-orders">
          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      </div>
    </>
  );
};

export default Orders;
