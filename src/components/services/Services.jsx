import React, { useState } from 'react'
import "./services.css"
import { useCvData } from '../../data/cvData'

const Services = () => {
    const [toggleState, setToggleState] = useState(0);
    const { professionalExperience } = useCvData();

    const toggleTab = (index) => {
        setToggleState(index);
    }

    const items = professionalExperience.items || [];

    return (
        <section className="services section" id='services'>
            <h2 className='section__title'>Professional Experience</h2>
            <span className='section__subtitle'>{professionalExperience.subtitle || 'Work history'}</span>

            <div className="services__container container grid">
                {items.map((exp, idx) => {
                    const modalIndex = idx + 1;
                    return (
                        <div className="services__content" key={exp.id || idx}>
                            <div>
                                <i className={`${exp.icon || 'uil uil-briefcase-alt'} services__icon`}></i>
                                <h3 className='services__title'>
                                    {exp.titleLine1}
                                    {exp.titleLine2 && (
                                        <>
                                            <br /> {exp.titleLine2}
                                        </>
                                    )}
                                </h3>
                            </div>

                            <span className='services__button' onClick={() => toggleTab(modalIndex)}>
                                View More<i className='uil uil-arrow-right services__button-icon'></i>
                            </span>

                            <div className={toggleState === modalIndex ? "services__modal active-modal" : "services__modal"}>
                                <div className="services__modal-content">
                                    <i onClick={() => toggleTab(0)} className='uil uil-times services__modal-close'></i>
                                    <h3 className='services__modal-title'>{exp.modalTitle || exp.titleLine1}</h3>
                                    <p className="services__modal-description">
                                        {exp.companyPeriod}
                                    </p>

                                    <ul className='services__modal-services grid'>
                                        {(exp.responsibilities || []).map((resp, rIdx) => (
                                            <li className='services__modal-service' key={rIdx}>
                                                <i className='uil uil-check-circle services__modal-icon'></i>
                                                <p className='services__modal-info'>{resp}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    )
}

export default Services
