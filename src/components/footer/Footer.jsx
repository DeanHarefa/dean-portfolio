import React from 'react'
import "./footer.css"
import { useCvData } from '../../data/cvData'

const Footer = () => {
    const { contact } = useCvData();
    const footerSocials = (contact.items || []).filter((item) => item.showInFooter);

    return (
        <footer className='footer'>
            <div className="footer__container container">
                <h1 className='footer__title'>Dean</h1>

                <ul className="footer__list">
                    <li>
                        <a href="#about" className='footer__link'>About</a>
                    </li>

                    <li>
                        <a href="#portfolio" className='footer__link'>Projects</a>
                    </li>
                </ul>

                <div className="footer__social">
                    {footerSocials.map((item, idx) => (
                        <a
                            key={item.id || idx}
                            href={item.url}
                            className='footer__social-link'
                            target='_blank'
                            rel='noopener noreferrer'
                            title={item.platform}
                        >
                            <i className={item.icon || 'bx bx-link'}></i>
                        </a>
                    ))}
                </div>
                <span className='footer__copy'>
                    &#169; DeanYankrisHarefa. All rigths reserved
                </span>
            </div>
        </footer>
    )
}

export default Footer
