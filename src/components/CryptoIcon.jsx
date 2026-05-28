import React from 'react';

const CryptoIcon = ({ symbol, size = 32 }) => {
  switch (symbol.toUpperCase()) {
    case 'BTC':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="crypto-svg-icon">
          <circle cx="16" cy="16" r="16" fill="#F7931A"/>
          <path d="M22 14.5C22 12.2 20.2 11.2 18 10.7V8.5H16.5V10.6H15.1V8.5H13.6V10.6H11V12H12.2C12.7 12 13 12.3 13.1 12.8V20.2C13 20.7 12.7 21 12.2 21H11V22.4H13.6V24.5H15.1V22.4H16.5V24.5H18V22.3C20.5 21.9 22.3 20.8 22.3 18.2C22.3 16.3 21 15 19.5 14.5C21 14.2 22 13 22 14.5ZM15.1 12.6H17.4C18.4 12.6 19.2 13.1 19.2 14.1C19.2 15.1 18.4 15.6 17.4 15.6H15.1V12.6ZM15.1 20.4V17.2H17.6C18.6 17.2 19.4 17.8 19.4 18.8C19.4 19.8 18.6 20.4 17.6 20.4H15.1Z" fill="white"/>
        </svg>
      );
    case 'ETH':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="crypto-svg-icon">
          <circle cx="16" cy="16" r="16" fill="#627EEA"/>
          <path d="M16.2 4.5V13.8L23.5 17L16.2 4.5Z" fill="white" fillOpacity="0.6"/>
          <path d="M16.2 4.5L8.9 17L16.2 13.8V4.5Z" fill="white"/>
          <path d="M16.2 23.3V27.5L23.5 18.2L16.2 23.3Z" fill="white" fillOpacity="0.6"/>
          <path d="M16.2 27.5V23.3L8.9 18.2L16.2 27.5Z" fill="white"/>
          <path d="M16.2 22L23.5 17L16.2 13.8V22Z" fill="white" fillOpacity="0.2"/>
          <path d="M8.9 17L16.2 22V13.8L8.9 17Z" fill="white" fillOpacity="0.6"/>
        </svg>
      );
    case 'USDT':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="crypto-svg-icon">
          <circle cx="16" cy="16" r="16" fill="#26A17B"/>
          <path d="M17.9 12.8H21.5V10.2H10.5V12.8H14.1V19.8H17.9V12.8Z" fill="white"/>
          <path d="M16 13.6C12.4 13.6 9.5 12.9 9.5 12C9.5 11.1 12.4 10.4 16 10.4C19.6 10.4 22.5 11.1 22.5 12C22.5 12.9 19.6 13.6 16 13.6ZM16 18.5C12.4 18.5 9.5 17.8 9.5 16.9V14.4C11.3 15.1 13.5 15.4 16 15.4C18.5 15.4 20.7 15.1 22.5 14.4V16.9C22.5 17.8 19.6 18.5 16 18.5ZM16 23.5C12.4 23.5 9.5 22.8 9.5 21.9V19.4C11.3 20.1 13.5 20.4 16 20.4C18.5 20.4 20.7 20.1 22.5 19.4V21.9C22.5 22.8 19.6 23.5 16 23.5Z" fill="white" fillOpacity="0.8"/>
        </svg>
      );
    case 'MATIC':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="crypto-svg-icon">
          <circle cx="16" cy="16" r="16" fill="#8247E5"/>
          <path d="M20.7 9.8L16 7.1L11.3 9.8V15.2L16 17.9L20.7 15.2V9.8ZM16 8.5L19.5 10.5L16 12.5L12.5 10.5L16 8.5ZM12.5 14.5V11.9L16 13.9L12.5 14.5ZM19.5 14.5L16 13.9L19.5 11.9V14.5ZM20.7 16.8L16 19.5L11.3 16.8V22.2L16 24.9L20.7 22.2V16.8ZM16 20.5L12.5 18.5L16 16.5L19.5 18.5L16 20.5ZM12.5 21.5V19.9L16 21.9L12.5 21.5ZM19.5 21.5L16 21.9L19.5 19.9V21.5Z" fill="white"/>
        </svg>
      );
    default:
      return (
        <div className="crypto-avatar-fallback" style={{ width: size, height: size }}>
          {symbol.slice(0, 2).toUpperCase()}
        </div>
      );
  }
};

export default CryptoIcon;
