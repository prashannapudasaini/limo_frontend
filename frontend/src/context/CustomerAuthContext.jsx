import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { customerLogin, customerLogout, customerMe } from '../services/api';

// The session lives in an HttpOnly cookie that JavaScript cannot read. This context only keeps
// the signed-in customer's public profile, fetched from the server.
const CustomerAuthContext = createContext(null);

export const CustomerAuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setCustomer(await customerMe());
    } catch {
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(async (email, password) => {
    const res = await customerLogin(email, password);
    setCustomer(res.customer);
    return res.customer;
  }, []);

  const logout = useCallback(async () => {
    try {
      await customerLogout();
    } finally {
      setCustomer(null);
    }
  }, []);

  const value = useMemo(
    () => ({ customer, loading, refresh, login, logout, setCustomer }),
    [customer, loading, refresh, login, logout]
  );
  return <CustomerAuthContext.Provider value={value}>{children}</CustomerAuthContext.Provider>;
};

export const useCustomerAuth = () => {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) throw new Error('useCustomerAuth must be used inside CustomerAuthProvider');
  return ctx;
};
