import React from 'react';
import './LoadingSpinner.css';

export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="loading-spinner-container">
      <div className="spinner"></div>
      <div className="loading-text">{text}</div>
    </div>
  );
}
