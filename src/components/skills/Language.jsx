import React from 'react'
import { useCvData } from '../../data/cvData'

const Languange = () => {
    const { skills } = useCvData();
    const list = skills.languages || [];
    const mid = Math.ceil(list.length / 2);
    const leftGroup = list.slice(0, mid);
    const rightGroup = list.slice(mid);

    return (
        <div className="skills__content">
            <h3 className="skills__title">Language</h3>

            <div className="skills__box">
                <div className="skills__group">
                    {leftGroup.map((lang, idx) => (
                        <div className="skills__data" key={lang.id || idx}>
                            <i className="bx bx-badge-check"></i>
                            <div>
                                <h3 className='skills__name'>{lang.name}</h3>
                                {lang.level && <span className='skills__level'>{lang.level}</span>}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="skills__group">
                    {rightGroup.map((lang, idx) => (
                        <div className="skills__data" key={lang.id || idx}>
                            <i className="bx bx-badge-check"></i>
                            <div>
                                <h3 className='skills__name'>{lang.name}</h3>
                                {lang.level && <span className='skills__level'>{lang.level}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Languange
