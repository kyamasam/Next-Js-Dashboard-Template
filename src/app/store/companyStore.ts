import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Company, OnboardingData } from '../types';

interface CompanyState {
  company: Company | null;
  isOnboarded: boolean;
  setCompany: (company: Company) => void;
  updateCompany: (data: Partial<Company>) => void;
  completeOnboarding: (data: OnboardingData) => Promise<void>;
  clearCompany: () => void;
}

export const useCompanyStore = create<CompanyState>()(
  persist(
    (set) => ({
      company: null,
      isOnboarded: false,

      setCompany: (company: Company) => {
        set({ company, isOnboarded: true });
      },

      updateCompany: (data: Partial<Company>) => {
        set((state) => ({
          company: state.company ? { ...state.company, ...data } : null,
        }));
      },

      completeOnboarding: async (data: OnboardingData) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const company: Company = {
          id: '1',
          name: data.companyName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          zipCode: data.zipCode,
          country: data.country,
          taxId: data.taxId,
          currency: data.currency,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set({ company, isOnboarded: true });
      },

      clearCompany: () => {
        set({ company: null, isOnboarded: false });
      },
    }),
    {
      name: 'company-storage',
    }
  )
);
