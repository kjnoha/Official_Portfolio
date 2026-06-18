import React from 'react';
import './NeonButton.css';

export const NeonButton = ({ children, className = '', onClick, ...props }) => {
  return (
    <button className={"neon-button "} onClick={onClick} {...props}>
      <span className="neon-line-top" />
      {children}
      <span className="neon-line-bottom" />
    </button>
  );
};

export default NeonButton;