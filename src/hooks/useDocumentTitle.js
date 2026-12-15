import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `Service Link Islamabad | ${title}`;
  }, [title]);
}
