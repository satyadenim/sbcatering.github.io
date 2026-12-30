import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { LanguageToast } from '@/components/ui/LanguageToast';

export const AppLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-charcoal text-ivory">
      <Navbar />
      <main className="flex-1 pt-[75px]">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingActions />
      <LanguageToast />
    </div>
  );
};
