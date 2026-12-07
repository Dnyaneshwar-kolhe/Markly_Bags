import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
} from 'motion/react';
import { Check } from 'lucide-react';
import { CURATED_BAGS } from './data/marklyData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { AdventureSection } from './components/AdventureSection';
import { OccasionSection } from './components/OccasionSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CuratedCollectionSection } from './components/CuratedCollectionSection';
import { LatestTrendsSection } from './components/LatestTrendsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

export function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [toastName, setToastName] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setToastName(product.name);
    window.setTimeout(() => {
      setToastName((current) => (current === product.name ? null : current));
    }, 2600);
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const scrollToCollection = () => {
    document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-white text-[#111111]">
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#d48b63] via-[#7f2e3d] to-[#111111]"
        />

        <Navbar
          cartCount={totalCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main>
          <HeroSection
            onShopNow={() => {
              handleAddToCart(CURATED_BAGS[1]);
              setCartOpen(true);
            }}
          />
          <SustainabilitySection />
          <AdventureSection onShopNow={scrollToCollection} />
          <OccasionSection
            onShopNow={() => {
              handleAddToCart(CURATED_BAGS[3]);
              setCartOpen(true);
            }}
          />
          <WhyChooseSection />
          <CuratedCollectionSection onAddToCart={handleAddToCart} />
          <LatestTrendsSection />
          <NewsletterSection />
        </main>

        <Footer onOpenCart={() => setCartOpen(true)} />

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cartItems}
          onAdd={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
        />

        <AnimatePresence>
          {toastName && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#111111] px-4 py-3 text-[12.5px] font-medium text-white shadow-xl"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#111111]">
                <Check className="h-3 w-3" strokeWidth={2.5} />
              </span>
              <span>Added {toastName} to bag</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;

