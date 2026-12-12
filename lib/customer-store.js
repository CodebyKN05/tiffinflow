'use client';
import { useEffect, useState } from 'react';
import { customers as sampleCustomers } from './data';

const STORAGE_KEY = 'annapurna-customers-v1';

export function useCustomers() {
  const [customers, setCustomers] = useState(sampleCustomers);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(stored)) setCustomers([...sampleCustomers, ...stored]);
    } catch { /* The sample data remains available if storage is unavailable. */ }
    setLoaded(true);
  }, []);
  return { customers, loaded };
}

export function saveCustomer(customer) {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (!Array.isArray(stored)) throw new Error('Invalid customer storage');
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...stored, customer]));
}
