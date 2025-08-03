"use client";

import "../styles/global.css";
import { Provider } from "react-redux";
import { persistor, store } from "@/store/index";
import { PersistGate } from "redux-persist/integration/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Nilphyx Quizzer</title>
        <meta name="description" content="Nilphyx Quizzer is a fun simple quizing platform built for knowledge sharing and learning" />
        <meta name="keywords" content="Nilphyx Quizzer, Nilphyx, intelligence, strategy, network, connectivity, innovation, technology, quiz platform" />
        <meta name="author" content="Nilphyx" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* NILPHYX Brand Favicon */}
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        
        {/* NILPHYX Brand Typography - Poppins Font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" 
          rel="stylesheet" 
        />
        
        {/* Open Graph Tags for NILPHYX */}
        <meta property="og:title" content="Nilphyx Quizzer" />
        <meta property="og:description" content="Nilphyx Quizzer is a fun simple quizing platform built for knowledge sharing and learning" />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nilphyx Quizzer" />
        <meta name="twitter:description" content="Nilphyx Quizzer is a fun simple quizing platform built for knowledge sharing and learning" />
        <meta name="twitter:image" content="/logo.png" />
        
        {/* Theme Color - NILPHYX Brand */}
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="msapplication-TileColor" content="#0A0A0A" />
      </head>

      <body className="nilphyx-body antialiased">
        <Provider store={store}>
          <PersistGate loading={<div className="nilphyx-loading">Loading Nilphyx Quizzer...</div>} persistor={persistor}>
            {children}
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
