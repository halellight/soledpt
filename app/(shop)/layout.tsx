import Footer from '@/components/Footer';
import Header from '@/components/Header';
import StoreProvider from '@/components/StoreProvider';

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <Header />
      <main>{children}</main>
      <Footer />
    </StoreProvider>
  );
}
