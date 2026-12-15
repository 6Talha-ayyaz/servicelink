import { useCallback, useRef, useState } from 'react';

export default function useToast() {
  const [toast, setToast] = useState({ message: '', isError: false, show: false });
  const timeoutRef = useRef(null);

  const showToast = useCallback((message, isError = false) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setToast({ message, isError, show: true });
    timeoutRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);
  }, []);

  return { toast, showToast };
}
