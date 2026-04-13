import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSiteSettings, getNavLinks, getSocialLinks, getFooterLinks } from '../services/api';

const SiteContext = createContext(null);

export const useSiteData = () => useContext(SiteContext);

export const SiteProvider = ({ children }) => {
  const [settings, setSettings] = useState(null);
  const [navLinks, setNavLinks] = useState([]);
  const [socialLinks, setSocialLinks] = useState([]);
  const [footerLinks, setFooterLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getSiteSettings().catch(() => null),
      getNavLinks().catch(() => []),
      getSocialLinks().catch(() => []),
      getFooterLinks().catch(() => []),
    ]).then(([s, n, so, f]) => {
      setSettings(s);
      setNavLinks(n);
      setSocialLinks(so);
      setFooterLinks(f);
      setLoading(false);
    });
  }, []);

  return (
    <SiteContext.Provider value={{ settings, navLinks, socialLinks, footerLinks, loading }}>
      {children}
    </SiteContext.Provider>
  );
};
