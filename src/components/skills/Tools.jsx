import React from 'react'
import { useCvData } from '../../data/cvData'

const Tools = () => {
    const { skills } = useCvData();
    const list = skills.tools || [];
    const mid = Math.ceil(list.length / 2);
    const leftGroup = list.slice(0, mid);
    const rightGroup = list.slice(mid);

    return (
        <div className="skills__content">
            <h3 className="skills__title">Tools</h3>

            <div className="skills__box">
                <div className="skills__group">
                    {leftGroup.map((tool, idx) => (
                        <div className="skills__data" key={tool.id || idx}>
                            <i className="bx bx-badge-check"></i>
                            <div>
                                <h3 className='skills__name'>{tool.name}</h3>
                                {tool.level && <span className='skills__level'>{tool.level}</span>}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="skills__group">
                    {rightGroup.map((tool, idx) => (
                        <div className="skills__data" key={tool.id || idx}>
                            <i className="bx bx-badge-check"></i>
                            <div>
                                <h3 className='skills__name'>{tool.name}</h3>
                                {tool.level && <span className='skills__level'>{tool.level}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Tools
