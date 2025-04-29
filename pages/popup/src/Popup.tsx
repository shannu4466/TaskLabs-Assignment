import React from 'react';
import './Popup.css';

export default function Popup() {
  const sendMessage = (action: string) => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      if (tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, { action });
      }
    });
  };

  return (
    <div className="p-4 space-y-2 w-[200px] container">
      <h1 className="heading">Download Options</h1>
      <button onClick={() => sendMessage('download_images')} className="download-btn">
        Download all Images
      </button>
      <button onClick={() => sendMessage('download_tables')} className="download-btn">
        Download all Tables
      </button>
    </div>
  );
}
