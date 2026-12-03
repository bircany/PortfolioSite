import React from 'react';
import { FaExternalLinkAlt, FaMobileAlt } from 'react-icons/fa';
import { useSitePreferences } from '../context/SitePreferences';

const websites = [
  { name: 'mizander.org', url: 'https://mizander.org/' },
  { name: 'backlineses.com', url: 'https://backlineses.com/' },
  { name: 'samsunilkhaber.com.tr', url: 'https://samsunilkhaber.com.tr/', mobile: true },
  { name: 'firikzeytin.com.tr', url: 'https://firikzeytin.com.tr/' },
  { name: 'samsundigiturk.com', url: 'https://samsundigiturk.com/' },
  { name: 'digiturksatis.com', url: 'https://digiturksatis.com/' },
  { name: 'sivasironmetal.com.tr', url: 'https://sivasironmetal.com.tr/' },
  { name: 'ruveydaozdemir.com', url: 'https://ruveydaozdemir.com/' },
  { name: 'rummeyhanesi.com.tr', url: 'https://rummeyhanesi.com.tr/' },
  { name: 'muteqr.com.tr', url: 'https://muteqr.com.tr/' },
  { name: 'bykechi.com.tr', url: 'https://bykechi.com.tr/' },
  { name: 'jimmyjamespub.com', url: 'https://jimmyjamespub.com/' },
  { name: 'dalyanyoga.com.tr', url: 'https://dalyanyoga.com.tr/' },
  { name: 'yagmurdemirci.com', url: 'https://yagmurdemirci.com/' },
  { name: 'softartstudios.com', url: 'https://softartstudios.com/' },
];

const WebsitesDelivered = () => {
  const { language } = useSitePreferences();
  const ui = language === 'tr' ? {
    title: 'Teslim edilen web siteleri',
    mobile: 'Mobil uygulamasıyla birlikte',
  } : {
    title: 'Websites delivered',
    mobile: 'With a mobile app',
  };

  return (
    <section id="websites" className="websites-delivered">
      <div className="container">
        <h3>{ui.title}</h3>
        <ul className="websites-list">
          {websites.map((site) => (
            <li key={site.url}>
              <a href={site.url} target="_blank" rel="noreferrer">
                <span>{site.name}</span>
                {site.mobile && <FaMobileAlt title={ui.mobile} />}
                <FaExternalLinkAlt />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WebsitesDelivered;
