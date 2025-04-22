import React from 'react';
import "../styles/header.css";


export default function header() {
  return (
    <div name="header" className="header">
       
        <h1 className="title">Katie's Portfolio 🐼</h1>
        <nav>
            <a href="/">Home</a>
            <a href="/about">About Me</a>
            <a href="/">Projects</a>
            <a href="/">Blog</a>
        </nav>
        
      
    </div>
  )
}

