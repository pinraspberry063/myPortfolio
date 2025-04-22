import React from 'react'
import "../styles/card.css";

export default function Card({title, link}) {
  return ( 
    <a href={link} target="_blank" className='card'>
        <h1 className="card-title"> {title} </h1>
    </a>
  )
}
