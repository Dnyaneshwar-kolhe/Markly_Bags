import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { CURATED_BAGS } from '../data/marklyData';

export function CartDrawer({
  open,
  onClose,
  items,
  onAdd,
  onUpdateQty,
  onRemove,
}) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-[430px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/8 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#111111]" />
                <h2 className="font-display text-[16px] font-semibold tracking-tight text-[#111111]">
                  Your Markly Bag
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close bag"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="py-8">
                  <p className="text-[13.5px] text-[#666666]">
                    Your shopping bag is currently empty. Select a signature
                    piece below:
                  </p>
                  <div className="mt-6 space-y-4">
                    {CURATED_BAGS.map((bag) => (
                      <div
                        key={bag.id}
                        className="flex items-center gap-4 border border-black/8 p-3 transition-colors hover:border-black/20"
                      >
                        <img
                          src={bag.image}
                          alt={bag.name}
                          className="h-16 w-16 bg-[#f6f6f6] object-contain p-1.5"
                        />
                        <div className="flex-1">
                          <h3 className="font-display text-[13px] font-semibold text-[#111111]">
                            {bag.name}
                          </h3>
                          <p className="text-[12px] text-[#777777]">
                            {bag.colorName} • ${bag.price}
                          </p>
                        </div>
                        <button
                          onClick={() => onAdd(bag)}
                          className="cursor-pointer bg-[#111111] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#50210d]"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <motion.div
                      layout
                      key={item.product.id}
                      className="flex items-center gap-4 border-b border-black/8 pb-5"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-20 w-20 bg-[#f6f6f6] object-contain p-2"
                      />
                      <div className="flex-1">
                        <h3 className="font-display text-[13.5px] font-semibold text-[#111111]">
                          {item.product.name}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#777777]">
                          {item.product.colorName}
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center border border-black/15">
                            <button
                              onClick={() => onUpdateQty(item.product.id, -1)}
                              aria-label="Decrease quantity"
                              className="cursor-pointer p-1.5 hover:bg-black/5"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-[12px] font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(item.product.id, 1)}
                              aria-label="Increase quantity"
                              className="cursor-pointer p-1.5 hover:bg-black/5"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemove(item.product.id)}
                            aria-label="Remove item"
                            className="cursor-pointer text-[#888888] hover:text-[#111111]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <span className="font-display text-[13.5px] font-semibold text-[#111111]">
                        ${item.product.price * item.quantity}
                      </span>
                    </motion.div>
                  ))}

                  <div className="pt-2">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777777]">
                      Pair with another edition
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {CURATED_BAGS.filter(
                        (b) => !items.some((i) => i.product.id === b.id)
                      )
                        .slice(0, 2)
                        .map((bag) => (
                          <button
                            key={bag.id}
                            onClick={() => onAdd(bag)}
                            className="flex cursor-pointer items-center gap-2 border border-black/10 p-2 text-left hover:border-black/30"
                          >
                            <img
                              src={bag.image}
                              alt={bag.name}
                              className="h-10 w-10 bg-[#f6f6f6] object-contain p-1"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[11px] font-semibold text-[#111111]">
                                {bag.colorName}
                              </p>
                              <p className="text-[10.5px] text-[#777777]">
                                + ${bag.price}
                              </p>
                            </div>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-black/10 bg-[#fafafa] px-6 py-5">
                <div className="flex items-center justify-between text-[13.5px]">
                  <span className="text-[#666666]">Subtotal</span>
                  <span className="font-display text-[16px] font-semibold text-[#111111]">
                    ${subtotal}
                  </span>
                </div>
                <p className="mt-1 text-[11.5px] text-[#777777]">
                  Complimentary plastic-free express shipping included.
                </p>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="mt-4 w-full cursor-pointer bg-[#111111] py-3.5 text-[12.5px] font-semibold tracking-[0.04em] text-white transition-colors hover:bg-[#50210d]"
                >
                  Proceed to Checkout
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

