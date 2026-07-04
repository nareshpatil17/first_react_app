import React from "react";

const ProductsCard = ({ product, del }) => {
  // del()

  return (
    <div className=" p-2 border-2 h-fit rounded border-black bg-green-whitesmoke flex flex-col gap-2">
      <div className="w-40 h-50">
        <img className="w-40 h-40 rounded" src={product.image} alt="" />
      </div>
      <div>
        <h2 className="font-semibold ">{product.title.substring(0, 20)}</h2>
        <p className="text-xs font-semibold">{product.category}</p>
        <p className="text-xs font-semibold">{product.price}</p>
      </div>
      <div>
        <button
          className="bg-red-500 w-40 p-1 rounded text-white font-semibold cursor-pointer"
          onClick={() => {
            console.log("hello");
            return del(product.id);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductsCard;
