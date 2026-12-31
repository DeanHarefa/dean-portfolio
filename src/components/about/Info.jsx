import React, { useState } from 'react'
import "./info.css"
import { resolveAsset, useCvData } from '../../data/cvData'

const Info = () => {
    const [toggleState, setToggleState] = useState(0);
    const { about } = useCvData();

    const toggleTab = (index) => {
        setToggleState(index);
    }

    return (
        <div className="about__info grid">
            <div className="about__box" onClick={() => toggleTab(1)}>
                <i className="bx bx-award about__icon"></i>
                <h3 className="about__title">{about.experienceTitle || 'Experience'}</h3>
                <span className="about__subtitle">{about.experienceSubtitle}</span>
            </div>

            <div className={toggleState === 1 ? "about__modal active-modal" : "about__modal"}>
                <div className="about__modal-content">
                    <i onClick={() => toggleTab(0)} className='uil uil-times about__modal-close'></i>
                    <h3 className='about__modal-title'>{about.experienceTitle || 'Experience'}</h3>

                    <ul className='about__modal-services grid'>
                        {(about.experienceItems || []).map((item, index) => {
                            const href = resolveAsset(item.url, 'internLetter');
                            return (
                                <li key={item.id || index} className='about__modal-service border__effect'>
                                    <p className='about__modal-info'>{item.title}</p>
                                    {href && (
                                        <a
                                            download={item.isDownload ? "" : undefined}
                                            href={href}
                                            target={item.isDownload ? undefined : "_blank"}
                                            rel={item.isDownload ? undefined : "noopener noreferrer"}
                                        >
                                            <i className={item.isDownload ? 'uil uil-download-alt about__modal-icon' : 'uil uil-eye about__modal-icon'}></i>
                                        </a>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>

            <div className="about__box" onClick={() => toggleTab(2)}>
                <i className="bx bx-certification about__icon"></i>
                <h3 className="about__title">{about.certificationTitle || 'Certification'}</h3>
                <span className="about__subtitle">
                    {about.certificationSubtitle || `${(about.certificationItems || []).length} certification`}
                </span>
            </div>

            <div className={toggleState === 2 ? "about__modal active-modal" : "about__modal"}>
                <div className="about__modal-content">
                    <i onClick={() => toggleTab(0)} className='uil uil-times about__modal-close'></i>
                    <h3 className='about__modal-title'>{about.certificationTitle || 'Certification'}</h3>

                    <ul className='about__modal-services grid'>
                        {(about.certificationItems || []).map((cert, index) => (
                            <li key={cert.id || index} className='about__modal-service border__effect'>
                                <p className='about__modal-info'>{cert.title}</p>
                                {cert.url && (
                                    <a href={cert.url} target="_blank" rel="noopener noreferrer">
                                        <i className='uil uil-eye about__modal-icon'></i>
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Info
