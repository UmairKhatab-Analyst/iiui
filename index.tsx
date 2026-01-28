
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

const container = document.getElementById('root');

if (container) {
  // We want to keep the container but clear the loading UI when React is ready
  const root = createRoot(container);
  
  // Successful mount callback
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  console.log("IIUI Intelligence System Mounted Successfully.");
} else {
  console.error("Critical Failure: Root element not found.");
}
