import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Minus, 
  Plus, 
  RotateCcw, 
  ShieldCheck, 
  Truck, 
  ShoppingBag, 
  X, 
  AlertTriangle,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

// Types for product
interface ProductVariant {
  id: string;
  colorName: string;
  colorHex: string;
  image: string;
  inStock: boolean;
  thumbnails: string[];
}

export interface KettleProductPageProps {
  isLoadingInitially?: boolean;
  isErrorInitially?: boolean;
}

export default function KettleProductPage({ isLoadingInitially = false, isErrorInitially = false }: KettleProductPageProps) {
  // Demo States (controlled by floating panel)
  const [isLoading, setIsLoading] = useState(isLoadingInitially);
  const [isError, setIsError] = useState(isErrorInitially);
  
  // Cart State
  const [cartItems, setCartItems] = useState<{ variant: string; qty: number; price: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Toast State
  const [toast, setToast] = useState<{ show: boolean; message: string; variantName: string } | null>(null);

  // Variant Data
  const variants: ProductVariant[] = [
    {
      id: 'copper',
      colorName: 'Copper',
      colorHex: '#c2703d',
      image: '/copper.png',
      inStock: true,
      thumbnails: ['/copper.png', '/matte-black.png', '/cream.png']
    },
    {
      id: 'black',
      colorName: 'Matte Black',
      colorHex: '#1e1e1e',
      image: '/matte-black.png',
      inStock: true,
      thumbnails: ['/matte-black.png', '/copper.png', '/cream.png']
    },
    {
      id: 'cream',
      colorName: 'Cream',
      colorHex: '#f1ebd9',
      image: '/cream.png',
      inStock: false, // CREAM IS OUT OF STOCK
      thumbnails: ['/cream.png', '/copper.png', '/matte-black.png']
    }
  ];

  // Selected Variant & Image gallery state
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(variants[0]);
  const [activeImage, setActiveImage] = useState<string>(variants[0].image);
  const [quantity, setQuantity] = useState<number>(1);

  // Sync active image when variant changes
  useEffect(() => {
    setActiveImage(selectedVariant.image);
  }, [selectedVariant]);

  // Simulate Initial Loading for demo
  useEffect(() => {
    if (isLoadingInitially) {
      const timer = setTimeout(() => setIsLoading(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [isLoadingInitially]);

  // Handle Add to Cart
  const handleAddToCart = () => {
    if (!selectedVariant.inStock) return;
    
    // Add to cart state
    setCartItems(prev => {
      const existing = prev.find(item => item.variant === selectedVariant.colorName);
      if (existing) {
        return prev.map(item => 
          item.variant === selectedVariant.colorName 
            ? { ...item, qty: item.qty + quantity } 
            : item
        );
      }
      return [...prev, { variant: selectedVariant.colorName, qty: quantity, price: 95 }];
    });

    // Show Toast
    setToast({
      show: true,
      message: `Added ${quantity} × Aurora Kettle (${selectedVariant.colorName}) to your bag.`,
      variantName: selectedVariant.colorName
    });

    // Reset Quantity stepper
    setQuantity(1);
  };

  // Toast Auto-dismiss
  useEffect(() => {
    if (toast?.show) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Floating controls simulation handlers
  const toggleLoading = () => {
    setIsLoading(prev => !prev);
    setIsError(false);
  };

  const toggleError = () => {
    setIsError(prev => !prev);
    setIsLoading(false);
  };

  // Stepper handlers
  const incrementQty = () => setQuantity(q => Math.min(10, q + 1));
  const decrementQty = () => setQuantity(q => Math.max(1, q - 1));

  // Error State Render
  if (isError) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md p-8 bg-card border border-destructive/20 rounded-lg shadow-sm">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4 animate-bounce" />
          <h2 className="text-3xl font-serif text-foreground mb-3 font-semibold">Connection Error</h2>
          <p className="text-muted-foreground mb-6">
            We are having trouble loading the product specifications for "Aurora Pour-Over Kettle". Please check your network and try again.
          </p>
          <button 
            onClick={() => { setIsError(false); setIsLoading(true); setTimeout(() => setIsLoading(false), 1000); }}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/95 transition-all-custom shadow focus:ring-2 focus:ring-ring focus:outline-none"
          >
            <RefreshCw className="h-4 w-4" />
            Retry Connection
          </button>
        </div>
        
        {/* Floating Demo Control panel remains accessible */}
        {renderDemoControls(isLoading, isError, toggleLoading, toggleError, setIsCartOpen)}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Header / Brand Bar */}
      <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="font-serif text-2xl font-bold tracking-tight text-primary">Kettle & Co.</span>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 hover:bg-muted rounded-full transition-all-custom focus:ring-2 focus:ring-ring focus:outline-none"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="h-5 w-5 text-primary" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs font-bold h-5 w-5 rounded-full flex items-center justify-center animate-pulse">
                {cartItems.reduce((acc, item) => acc + item.qty, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Image Gallery */}
          <div className="space-y-6">
            {isLoading ? (
              /* Hero Image Skeleton */
              <div className="aspect-square bg-muted/60 animate-pulse rounded-lg border border-border flex items-center justify-center">
                <span className="sr-only">Loading image...</span>
              </div>
            ) : (
              /* Hero Image Display */
              <div className="aspect-square bg-card border border-border rounded-lg overflow-hidden relative group shadow-sm">
                <img 
                  src={activeImage} 
                  alt={`Aurora Pour-Over Kettle in ${selectedVariant.colorName}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {!selectedVariant.inStock && (
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
                    <span className="bg-primary text-primary-foreground font-serif text-lg px-6 py-2.5 rounded border border-border tracking-wider shadow">
                      Sold Out
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Thumbnail Carousel */}
            <div className="grid grid-cols-3 gap-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="aspect-square bg-muted/60 animate-pulse rounded-md border border-border" />
                ))
              ) : (
                selectedVariant.thumbnails.map((thumbUrl, idx) => {
                  const isActive = activeImage === thumbUrl;
                  const thumbVariantName = variants.find(v => v.image === thumbUrl)?.colorName || 'Variant';
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(thumbUrl)}
                      className={`aspect-square bg-card border rounded-md overflow-hidden transition-all-custom focus:ring-2 focus:ring-ring focus:outline-none ${
                        isActive 
                          ? 'border-secondary ring-2 ring-secondary/35' 
                          : 'border-border hover:border-muted-foreground'
                      }`}
                      aria-label={`View thumbnail ${idx + 1} (${thumbVariantName})`}
                    >
                      <img 
                        src={thumbUrl} 
                        alt={`Thumbnail view ${idx + 1} (${thumbVariantName})`} 
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT: Product Specs & CTAs */}
          <div className="space-y-6 md:pt-2">
            {isLoading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-6 w-32 bg-muted/60 rounded" />
                <div className="h-10 w-3/4 bg-muted/60 rounded" />
                <div className="h-6 w-24 bg-muted/60 rounded" />
                <div className="h-20 w-full bg-muted/60 rounded" />
                <div className="h-10 w-1/2 bg-muted/60 rounded" />
                <div className="h-12 w-full bg-muted/60 rounded" />
              </div>
            ) : (
              <>
                {/* Brand and Breadcrumb */}
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                  Pour-Over Series
                </div>

                {/* Product Title */}
                <h1 className="text-4xl lg:text-5xl font-serif font-bold text-foreground leading-tight">
                  Aurora Pour-Over Kettle
                </h1>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-3">
                  <div className="flex text-secondary" aria-label="4.8 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star 
                        key={idx} 
                        className={`h-4.5 w-4.5 ${idx < 4 ? 'fill-current' : 'fill-current opacity-30'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">
                    4.8 (124 Crafted Reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="text-3xl font-semibold text-foreground">
                  £95.00
                </div>

                {/* Short Description */}
                <p className="text-muted-foreground leading-relaxed">
                  A beautifully crafted 1.0L gooseneck kettle designed for the perfect pour. Featuring a precision-balanced spout, ergonomic counterbalanced handle, and rapid boiling technology. Designed for coffee artisans and tea purists alike.
                </p>

                {/* Divider */}
                <div className="h-[1px] bg-border my-6" />

                {/* Colour Variant Selector */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span className="text-foreground">Colour: <strong className="text-primary font-semibold">{selectedVariant.colorName}</strong></span>
                    {!selectedVariant.inStock && (
                      <span className="text-destructive font-semibold uppercase text-xs tracking-wider">Out of Stock</span>
                    )}
                  </div>
                  <div className="flex gap-4">
                    {variants.map((v) => {
                      const isSelected = selectedVariant.id === v.id;
                      return (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          style={{ backgroundColor: v.colorHex }}
                          className={`w-9 h-9 rounded-full relative transition-all-custom hover:scale-105 border focus:ring-2 focus:ring-ring focus:outline-none ${
                            isSelected 
                              ? 'ring-2 ring-offset-2 ring-primary border-primary' 
                              : 'border-border ring-offset-1 hover:ring-1 hover:ring-border'
                          }`}
                          aria-label={`Select color ${v.colorName} ${!v.inStock ? '(Out of stock)' : ''}`}
                        >
                          {!v.inStock && (
                            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-destructive select-none" style={{ textShadow: '1px 1px 0px white, -1px -1px 0px white' }}>
                              ×
                            </span>
                          )}
                          <span className="sr-only">{v.colorName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stepper + Add to Cart Row */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  {/* Stepper Container */}
                  <div className="flex items-center justify-between border border-border rounded-md bg-card p-1 sm:w-32">
                    <button
                      onClick={decrementQty}
                      disabled={!selectedVariant.inStock}
                      className="p-2 hover:bg-muted text-muted-foreground hover:text-foreground rounded transition-all-custom disabled:opacity-35 focus:ring-1 focus:ring-ring focus:outline-none"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-center font-medium text-foreground select-none w-8" aria-label={`Quantity: ${quantity}`}>
                      {quantity}
                    </span>
                    <button
                      onClick={incrementQty}
                      disabled={!selectedVariant.inStock}
                      className="p-2 hover:bg-muted text-muted-foreground hover:text-foreground rounded transition-all-custom disabled:opacity-35 focus:ring-1 focus:ring-ring focus:outline-none"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={!selectedVariant.inStock}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-serif text-lg py-3 px-8 rounded-md transition-all-custom shadow-sm font-semibold disabled:bg-muted disabled:text-muted-foreground disabled:border-border disabled:cursor-not-allowed focus:ring-2 focus:ring-ring focus:outline-none"
                  >
                    {selectedVariant.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* BOTTOM: Specs & Trust Badges Section */}
        <div className="mt-20 pt-16 border-t border-border">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Specs Table Column */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                Technical Specifications
              </h2>
              
              {isLoading ? (
                <div className="space-y-4 animate-pulse">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <div key={idx} className="h-8 bg-muted/60 rounded" />
                  ))}
                </div>
              ) : (
                <div className="border border-border rounded-md overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <tbody>
                      <tr className="border-b border-border bg-card">
                        <td className="px-6 py-4 font-semibold text-foreground w-1/3">Capacity</td>
                        <td className="px-6 py-4 text-muted-foreground">1.0 Litre (Max Boil)</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="px-6 py-4 font-semibold text-foreground">Material</td>
                        <td className="px-6 py-4 text-muted-foreground">304 Stainless Steel, crafted brass/copper details</td>
                      </tr>
                      <tr className="border-b border-border bg-card">
                        <td className="px-6 py-4 font-semibold text-foreground">Spout Style</td>
                        <td className="px-6 py-4 text-muted-foreground">Precision counterbalanced gooseneck spout</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="px-6 py-4 font-semibold text-foreground">Power / Speed</td>
                        <td className="px-6 py-4 text-muted-foreground">1200W rapid heating element (Boil in under 4 minutes)</td>
                      </tr>
                      <tr className="bg-card">
                        <td className="px-6 py-4 font-semibold text-foreground">Dimensions</td>
                        <td className="px-6 py-4 text-muted-foreground">292mm × 171mm × 203mm</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Trust Badges Column */}
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                Our Guarantee
              </h2>
              
              {isLoading ? (
                <div className="space-y-6 animate-pulse">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <div key={idx} className="h-16 bg-muted/60 rounded" />
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Badge 1: Free Returns */}
                  <div className="flex gap-4 p-4 border border-border rounded-lg bg-card shadow-sm hover:shadow transition-all-custom">
                    <div className="p-3 bg-secondary/10 rounded-full text-secondary h-fit">
                      <RotateCcw className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-foreground">Free Returns</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">Shop with confidence. 30-day hassle-free returns policy.</p>
                    </div>
                  </div>

                  {/* Badge 2: 2-Year Warranty */}
                  <div className="flex gap-4 p-4 border border-border rounded-lg bg-card shadow-sm hover:shadow transition-all-custom">
                    <div className="p-3 bg-secondary/10 rounded-full text-secondary h-fit">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-foreground">2-Year Warranty</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">Built to last. Lifetime protection against defects.</p>
                    </div>
                  </div>

                  {/* Badge 3: Ships 24h */}
                  <div className="flex gap-4 p-4 border border-border rounded-lg bg-card shadow-sm hover:shadow transition-all-custom">
                    <div className="p-3 bg-secondary/10 rounded-full text-secondary h-fit">
                      <Truck className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-foreground">Ships 24h</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">Rapid dispatch. Tracked shipping with carbon neutral delivery.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      {/* Cart Sidebar Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Overlay */}
          <div 
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md bg-background border-l border-border flex flex-col shadow-2xl relative">
              
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-border flex items-center justify-between">
                <h2 className="text-2xl font-serif font-bold text-foreground flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-secondary" />
                  Your Shopping Bag
                </h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-muted text-muted-foreground hover:text-foreground rounded-full transition-all-custom focus:ring-2 focus:ring-ring focus:outline-none"
                  aria-label="Close cart drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar">
                {cartItems.length === 0 ? (
                  /* Empty State inside cart drawer */
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <ShoppingBag className="h-16 w-16 text-muted-foreground/45 mb-4 stroke-1" />
                    <h3 className="text-xl font-serif font-bold text-foreground mb-2">Your Bag is Empty</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Explore our handcrafted collection of pour-over kettles to get started.
                    </p>
                  </div>
                ) : (
                  /* Cart Items List */
                  <div className="space-y-6">
                    {cartItems.map((item, idx) => (
                      <div key={idx} className="flex gap-4 border-b border-border/60 pb-4">
                        <div className="w-16 h-16 bg-card border border-border rounded overflow-hidden">
                          <img 
                            src={
                              item.variant === 'Copper' 
                                ? '/copper.png' 
                                : item.variant === 'Matte Black' 
                                ? '/matte-black.png' 
                                : '/cream.png'
                            } 
                            alt={item.variant} 
                            className="w-full h-full object-cover" 
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-bold text-foreground truncate">Aurora Pour-Over Kettle</h4>
                          <p className="text-xs text-muted-foreground mt-0.5">Colour: {item.variant}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm text-muted-foreground">Qty: {item.qty}</span>
                            <span className="font-semibold text-foreground">£{item.price * item.qty}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setCartItems(prev => prev.filter((_, i) => i !== idx))}
                          className="text-muted-foreground hover:text-destructive p-1 rounded transition-colors self-start focus:ring-1 focus:ring-destructive focus:outline-none"
                          aria-label={`Remove ${item.variant} variant from cart`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {cartItems.length > 0 && (
                <div className="border-t border-border px-6 py-6 bg-card space-y-4">
                  <div className="flex justify-between text-base font-medium text-foreground">
                    <span>Subtotal</span>
                    <span className="font-semibold text-xl">
                      £{cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0)}.00
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
                  
                  <button
                    onClick={() => alert("Checkout demo completed!")}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/95 text-center font-serif text-lg py-3 rounded-md transition-all-custom font-semibold shadow-sm focus:ring-2 focus:ring-ring focus:outline-none"
                  >
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={() => setCartItems([])}
                    className="w-full text-center text-xs text-muted-foreground hover:text-destructive transition-colors py-1 focus:outline-none"
                  >
                    Clear All Bag Items
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {toast?.show && (
        <div 
          className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-primary text-primary-foreground border border-border shadow-2xl rounded-lg pointer-events-auto flex items-center p-4 transition-all duration-300 animate-slide-in"
          role="status"
          id="success-toast"
        >
          <CheckCircle2 className="h-6 w-6 text-secondary shrink-0 mr-3" />
          <div className="flex-1 text-sm font-medium">
            {toast.message}
          </div>
          <button 
            onClick={() => setToast(null)}
            className="p-1 hover:bg-muted/15 rounded-full text-primary-foreground transition-colors ml-4 focus:outline-none"
            aria-label="Dismiss toast notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Floating Demo Control panel */}
      {renderDemoControls(isLoading, isError, toggleLoading, toggleError, setIsCartOpen)}
    </div>
  );
}

// Separate helper for cleaner floating control panel layout
function renderDemoControls(
  isLoading: boolean, 
  isError: boolean, 
  toggleLoading: () => void, 
  toggleError: () => void,
  setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>
) {
  return (
    <div className="fixed bottom-6 left-6 z-50 bg-primary/90 text-primary-foreground px-4 py-3 rounded-lg border border-border shadow-2xl backdrop-blur max-w-xs space-y-2">
      <div className="text-xs uppercase tracking-wider text-secondary font-bold border-b border-border/30 pb-1">
        Demo State Controls
      </div>
      <div className="flex flex-col gap-1.5 pt-1">
        <button 
          onClick={toggleLoading}
          className={`text-left text-xs px-2.5 py-1.5 rounded transition-colors focus:outline-none ${
            isLoading 
              ? 'bg-secondary text-secondary-foreground font-semibold' 
              : 'hover:bg-primary-foreground/10'
          }`}
        >
          {isLoading ? '✓ Showing Loading Skeleton' : 'Show Loading Skeleton'}
        </button>
        <button 
          onClick={toggleError}
          className={`text-left text-xs px-2.5 py-1.5 rounded transition-colors focus:outline-none ${
            isError 
              ? 'bg-secondary text-secondary-foreground font-semibold' 
              : 'hover:bg-primary-foreground/10'
          }`}
        >
          {isError ? '✓ Showing Error State' : 'Show Connection Error'}
        </button>
        <button 
          onClick={() => setIsCartOpen(prev => !prev)}
          className="text-left text-xs px-2.5 py-1.5 rounded hover:bg-primary-foreground/10 transition-colors focus:outline-none"
        >
          Toggle Shopping Bag Drawer
        </button>
      </div>
    </div>
  );
}
