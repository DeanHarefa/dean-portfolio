import React from 'react'
import { useCvData } from '../../data/cvData'

const Social = () => {
  const { contact } = useCvData();
  const homeSocials = (contact.items || []).filter((item) => item.showInHome);

  return (
    <div className="home__social">
        {homeSocials.map((item, idx) => (
          <a
            key={item.id || idx}
            href={item.url}
            className='home__social-icon'
            target='_blank'
            rel='noopener noreferrer'
            title={item.platform}
          >
            <i className={item.icon || 'uil uil-link'}></i>
          </a>
        ))}
    </div>
  )
}

export default Social
