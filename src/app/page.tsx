'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore, useCompanyStore } from './store';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { isOnboarded } = useCompanyStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (!isOnboarded) {
      router.push('/onboarding');
    } else {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isOnboarded, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-gray-50">
      <div className="text-center">
        <div className="w-16 h-16 bg-teal-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
          <span className="text-white font-bold text-2xl">S</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Sequence</h1>
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  );
}
