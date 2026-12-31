import React from 'react'
import { useCvData } from '../../data/cvData'

const Frontend = () => {
    const { skills } = useCvData();
    const list = skills.softSkills || [];
    const mid = Math.ceil(list.length / 2);
    const leftGroup = list.slice(0, mid);
    const rightGroup = list.slice(mid);

    return (
        <div className="skills__content">
            <h3 className="skills__title">Soft Skills</h3>

            <div className="skills__box">
                <div className="skills__group">
                    {leftGroup.map((skill, idx) => (
                        <div className="skills__data" key={skill.id || idx}>
                            <i className="bx bx-badge-check"></i>
                            <div>
                                <h3 className='skills__name'>{skill.name}</h3>
                                {skill.level && <span className='skills__level'>{skill.level}</span>}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="skills__group">
                    {rightGroup.map((skill, idx) => (
                        <div className="skills__data" key={skill.id || idx}>
                            <i className="bx bx-badge-check"></i>
                            <div>
                                <h3 className='skills__name'>{skill.name}</h3>
                                {skill.level && <span className='skills__level'>{skill.level}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Frontend
