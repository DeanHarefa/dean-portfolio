import React, { useState } from 'react'
import "./qualification.css"
import { useCvData } from '../../data/cvData'

const QualificationTimeline = ({ items }) => {
    return (
        <>
            {(items || []).map((item, idx) => {
                const isEven = idx % 2 === 0;
                const isLast = idx === items.length - 1;
                return (
                    <div className="qualification__data" key={item.id || idx}>
                        {isEven ? (
                            <>
                                <div>
                                    <h3 className="qualification__title">{item.title}</h3>
                                    <span className="qualification__subtitle">{item.subtitle}</span>
                                    <div className="qualification__calender">
                                        <i className="uil uil-calendar-alt"></i> {item.period}
                                    </div>
                                </div>
                                <div>
                                    <span className='qualification__rounder'></span>
                                    {!isLast && <span className="qualification__line"></span>}
                                    {isLast && <span className="qualification__line"></span>}
                                </div>
                            </>
                        ) : (
                            <>
                                <div></div>
                                <div>
                                    <span className='qualification__rounder'></span>
                                    <span className="qualification__line"></span>
                                </div>
                                <div>
                                    <h3 className="qualification__title">{item.title}</h3>
                                    <span className="qualification__subtitle">{item.subtitle}</span>
                                    <div className="qualification__calender">
                                        <i className="uil uil-calendar-alt"></i> {item.period}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                );
            })}
        </>
    );
};

const Qualification = () => {
    const [toggleState, setToggleState] = useState(1);
    const { qualification } = useCvData();

    const toggleTab = (index) => {
        setToggleState(index);
    }

    return (
        <section className='qualification section'>
            <h2 className='section__title'>Qualification</h2>
            <span className='section__subtitle'>{qualification.subtitle || 'My Personel Journey'}</span>

            <div className="qualification__container container">
                <div className="qualification__tabs">
                    <div
                        className={toggleState === 1 ? "qualification__button qualification__active button--flex" : "qualification__button button--flex"}
                        onClick={() => toggleTab(1)}
                    >
                        <i className="uil uil-graduation-cap qualification__icon"></i>
                        Education
                        {toggleState === 1 && <span className="qualification__hr"></span>}
                    </div>

                    <div
                        className={toggleState === 2 ? "qualification__button qualification__active button--flex" : "qualification__button button--flex"}
                        onClick={() => toggleTab(2)}
                    >
                        <i className="uil uil-briefcase-alt qualification__icon"></i>
                        Experience
                        {toggleState === 2 && <span className="qualification__hr"></span>}
                    </div>
                </div>

                <div className="qualification__sections">
                    <div className={toggleState === 1 ? "qualification__content qualification__content-active" : "qualification__content"}>
                        <QualificationTimeline items={qualification.education} />
                    </div>

                    <div className={toggleState === 2 ? "qualification__content qualification__content-active" : "qualification__content"}>
                        <QualificationTimeline items={qualification.experience} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Qualification
