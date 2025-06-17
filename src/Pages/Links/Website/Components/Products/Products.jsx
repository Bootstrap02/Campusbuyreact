import React from "react";
import Assets from "./Assets";
import { Link } from "react-router-dom";

const Products = ({data}) => {
  return (
    <div id="products" className="text-white">
      <div className="p-4">
          <h2 className="text-2xl md:text-4xl font-bold">Our Products</h2>
        <div>
          <Assets data={data} />
        </div>
      </div>
    </div>
  );
};

export default Products;
