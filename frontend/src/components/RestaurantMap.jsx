import React from "react";
import "./RestaurantMap.css";

export default function RestaurantMap({ tables }) {
  return (
    <div className="map-container">
      {tables.map((table) => (
        <div
          key={table.id}
          className="table-dot"
          style={{
            left: table.x,
            top: table.y,
          }}
        >
          {table.id}
        </div>
      ))}
    </div>
  );
}
