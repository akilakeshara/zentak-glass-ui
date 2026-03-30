import React, { useState } from 'react';

const SmartCartButton = () => {
  const [buttonState, setButtonState] = useState('idle');

  const handleAddToCart = () => {
    if (buttonState !== 'idle') return;

    setButtonState('adding');

    setTimeout(() => {
      setButtonState('success');

      setTimeout(() => {
        setButtonState('idle');
      }, 2500);

    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <button 
        className={`smart-cart-btn ${buttonState === 'adding' ? 'is-adding' : ''} ${buttonState === 'success' ? 'is-success' : ''}`}
        onClick={handleAddToCart}
      >
        <span className="smart-cart-btn-text">
          <i className="fas fa-shopping-bag"></i> Add to Cart
        </span>

        <div className="smart-cart-vehicle-container">
          <i className="fas fa-box smart-cart-product-box"></i>
          <i className="fas fa-cart-shopping smart-cart-cart-icon"></i>
        </div>

        <div className="smart-cart-success-ripple"></div>
        <i className="fas fa-check smart-cart-check-icon"></i>
      </button>
      <p className="text-white/60 text-sm">Click to animate</p>
    </div>
  );
};

export default SmartCartButton;
