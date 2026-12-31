import React from 'react'
import "./work.css"
import Works from './Works'
import { useCvData } from '../../data/cvData'

const Work = () => {
  const { portfolio } = useCvData();

  return (
    <section className='work section' id='portfolio'>
        <h2 className='section__title'>Portfolio</h2>
        <span className="section__subtitle">{portfolio.subtitle || 'My Project From 2020 - Now'}</span>

        <Works/>
    </section>
  )
}

export default Work
