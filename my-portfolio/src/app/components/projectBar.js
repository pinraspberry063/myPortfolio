import React from 'react'
import Card from './card'
import "../styles/projectBar.css"

export default function ProjectBar() {
  return (
    <section className="projContainer">
        <h1 className='projTitle'>Projects</h1>
        <div className="scrollBar">
        <ul> 
            <Card title="College Matcher" link='https://github.com/pinraspberry063/CollegeMatcher'/>
            <Card title="Coffee Scheduler" link='https://github.com/pinraspberry063/ross-coffee-scheduler' />
            <Card title="Poke Dex" link='https://github.com/pinraspberry063/Elite102Project'/>
            <Card title="Chat Bot" link='https://github.com/pinraspberry063/elite-qualifier'/>
        </ul>
        </div>
    </section>
  )
}
