import { useState, useEffect, useCallback } from 'react';

export const useCookieConsent = () => {
  const [cookieConsent, setCookieConsent] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('novaworks-cookie-consent');
    if (consent === 'true') {
      setCookieConsent(true);
      setShowCookieBanner(false);
      // Analytics would be initialized here for returning users with consent
      console.log('Cookie consent already given. Initializing analytics...');
    } else if (consent === null) { // Only show banner if consent has not been set
      setShowCookieBanner(true);
    }
  }, []);

  const handleAcceptCookies = useCallback(() => {
    setCookieConsent(true);
    localStorage.setItem('novaworks-cookie-consent', 'true');
    setShowCookieBanner(false);
    // Initialize analytics after consent is given
    console.log('Cookie consent given. Initializing analytics...');
    // GA4 script would be injected here
  }, []);

  const handleDeclineCookies = useCallback(() => {
    setShowCookieBanner(false);
    localStorage.setItem('novaworks-cookie-consent', 'false');
  }, []);

  return {
    showCookieBanner,
    handleAcceptCookies,
    handleDeclineCookies,
  };
};
