import React from 'react'
import '../styles/about.css';
import Image from 'next/image';

export default function about() {
  return (
    <div className="main">
      {/* <!-- TODO: replace with profile Image--> */}
      <div className="profile">
        <Image src="/panda2.png" height={250} width={250} alt="a picture of a cute panda soon to be replaced with a headshot photo"/>
      </div>

      <h1 className="name"> Katie Sparr </h1> 
        
      <h2 className="title"> Summary </h2>
      
    </div>
  )
}
