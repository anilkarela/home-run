import React from 'react';

const ProductCard = ({ product, quantity, onUpdateQuantity, error }) => {
  const { id, name, price, mrp, discount, image, maxQuantity } = product;

  const handleAdd = () => {
    onUpdateQuantity(id, 1, maxQuantity);
  };

  const handleIncrement = () => {
    onUpdateQuantity(id, quantity + 1, maxQuantity);
  };

  const handleDecrement = () => {
    onUpdateQuantity(id, quantity - 1, maxQuantity);
  };

  const handleFastIncrement = () => {
    onUpdateQuantity(id, quantity + 5, maxQuantity);
  };

  const handleFastDecrement = () => {
    onUpdateQuantity(id, Math.max(0, quantity - 5), maxQuantity);
  };

  const isMaxReached = quantity >= maxQuantity;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="aspect-square">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-gray-900">₹{price}</span>
          <span className="text-sm text-gray-500 line-through">₹{mrp}</span>
          <span className="text-sm text-green-600 font-medium">{discount}% off</span>
        </div>

        {error && (
          <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
            {error}
          </div>
        )}

        {quantity === 0 ? (
          <button
            onClick={handleAdd}
            className="w-full bg-homerun-green text-white py-2 px-4 rounded-md font-medium hover:bg-green-700 transition-colors"
          >
            Add
          </button>
        ) : (
          <div className="flex items-center justify-between bg-gray-50 rounded-md p-1">
            <button
              onClick={handleFastDecrement}
              className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50"
              disabled={quantity <= 5}
            >
              &lt;&lt;
            </button>
            
            <button
              onClick={handleDecrement}
              className="p-2 text-gray-600 hover:text-gray-800"
            >
              -
            </button>
            
            <span className="px-4 py-2 font-medium text-gray-900 min-w-[3rem] text-center">
              {quantity}
            </span>
            
            <button
              onClick={handleIncrement}
              className={`p-2 ${isMaxReached ? 'text-gray-400 cursor-not-allowed' : 'text-gray-600 hover:text-gray-800'}`}
              disabled={isMaxReached}
            >
              +
            </button>
            
            <button
              onClick={handleFastIncrement}
              className={`p-2 ${isMaxReached ? 'text-gray-400 cursor-not-allowed' : 'text-gray-600 hover:text-gray-800'}`}
              disabled={isMaxReached}
            >
              &gt;&gt;
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
