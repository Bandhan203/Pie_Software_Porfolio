import { useState, useEffect } from 'react';
import { getPageContent } from '../services/api';

export function usePageContent(pageSlug) {
  const [sections, setSections] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPageContent(pageSlug)
      .then((data) => {
        const map = {};
        data.forEach((item) => {
          map[item.section_key] = item;
        });
        setSections(map);
      })
      .catch(() => setSections({}))
      .finally(() => setLoading(false));
  }, [pageSlug]);

  return { sections, loading };
}
