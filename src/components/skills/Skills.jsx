import React from 'react'
import "./skills.css"
import Frontend from './Frontend'
import Backend from './Backend'
import Language from './Language'
import Tools from './Tools'
import { useCvData } from '../../data/cvData'

const Skills = () => {
  const { skills } = useCvData();

  return (
    <section className="skills section" id='skills'>
        <h2 className='section__title'>Skills</h2>
        <span className='section__subtitle'>{skills.subtitle || 'My technical level'}</span>

        <div className="skills__container container grid">
            <Frontend/>
            <Backend/>
            <Tools/>
            <Language/>
        </div>
    </section>
  )
}

export default Skills
