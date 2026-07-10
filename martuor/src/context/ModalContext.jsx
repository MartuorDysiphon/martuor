import React, { createContext, useContext, useState, useCallback } from 'react';

const ModalContext = createContext(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within ModalProvider');
  return ctx;
}

export function ModalProvider({ children }) {
  const [openId, setOpenId] = useState(null);
  const [payload, setPayload] = useState(null);

  const openModal = useCallback((id, data = null) => {
    setOpenId(id);
    setPayload(data);
    document.body.style.overflow = 'hidden';
  }, []);
  const closeModal = useCallback(() => {
    setOpenId(null);
    setPayload(null);
    document.body.style.overflow = '';
  }, []);

  return (
    <ModalContext.Provider value={{ openId, payload, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}
