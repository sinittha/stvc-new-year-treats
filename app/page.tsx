'use client';

import React, { useState } from 'react';
import { Product, DeliveryMethod } from '@/types/order';
import ProductItemCard from '@/components/ProductItemCard';
import OrderSummaryView from '@/components/OrderSummaryView';

const PRODUCTS: Product[] = [
  { id: 'milk-cake', name: 'เค้กนมสด', price: 129, emoji: '🍰' },
  { id: 'jam-cake', name: 'เค้กแยม', price: 139, emoji: '🍓' },
  { id: 'cream-cake', name: 'เค้กหน้าครีม', price: 149, emoji: '🎂' },
  { id: 'cornflake-cookie', name: 'คุกกี้ คอนเฟลก', price: 59, emoji: '🍪' },
  { id: 'grains', name: 'ธัญพืช', price: 49, emoji: '🥜' },
];

export default function HomePage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'milk-cake': 1,
    'jam-cake': 0,
    'cream-cake': 0,
    'cornflake-cookie': 0,
    'grains': 0,
  });
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [orderCode, setOrderCode] = useState<string>('NYT-202512-001');

  const totalItems = Object.values(quantities).reduce((sum, q) => sum + q, 0);
  const liveSubtotal = PRODUCTS.reduce(
    (sum, p) => sum + p.price * (quantities[p.id] || 0),
    0
  );

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (isNaN(newQty) || newQty < 0) {
      setErrorMsg('⚠️ จำนวนสินค้าไม่สามารถติดลบได้ ระบบปรับเป็น 0 อัตโนมัติ');
      setQuantities((prev) => ({ ...prev, [id]: 0 }));
      return;
    }
    setErrorMsg('');
    setQuantities((prev) => ({ ...prev, [id]: Math.floor(newQty) }));
  };

  const handleGoToSummary = () => {
    if (totalItems <= 0) {
      setErrorMsg('⚠️ กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้น (จำนวนต้องมากกว่า 0)');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleConfirmOrder = () => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    setOrderCode(`NYT-202512-${randomNum}`);
    setStep(3);
  };

  const handleReset = () => {
    setQuantities({
      'milk-cake': 0,
      'jam-cake': 0,
      'cream-cake': 0,
      'cornflake-cookie': 0,
      'grains': 0,
    });
    setDeliveryMethod('pickup');
    setErrorMsg('');
    setMenuOpen(false);
    setStep(1);
  };

  return (
    <main className="min-h-screen bg-stone-200 flex justify-center overflow-x-hidden">
      <div className="w-full max-w-[390px] min-h-screen bg-amber-50/60 shadow-2xl flex flex-col justify-between overflow-x-hidden">
        <div>
          <header className="bg-gradient-to-b from-red-700 to-red-800 text-white px-4 pt-5 pb-4 rounded-b-3xl shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    aria-label="ย้อนกลับ"
                    className="text-white text-lg font-bold pr-1"
                  >
                    &lt;
                  </button>
                )}
                <span className="text-3xl bg-white/15 p-1.5 rounded-2xl">🎂</span>
                <div>
                  <h1 className="font-extrabold text-lg leading-tight tracking-tight">
                    STVC <span className="text-amber-300">New Year Treats</span>
                  </h1>
                  <p className="text-[11px] text-amber-100">✨ ส่งความสุข ต้อนรับปีใหม่ ✨</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="เปิดเมนู"
                className="text-white text-xl font-bold px-2 py-1 rounded-lg hover:bg-white/10"
              >
                ☰
              </button>
            </div>

            {menuOpen && (
              <nav className="mt-3 pt-3 border-t border-red-600/70 flex flex-col gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setMenuOpen(false);
                  }}
                  className="text-left px-3 py-2 rounded-xl bg-red-900/60 hover:bg-red-900 font-semibold"
                >
                  🛒 หน้าเลือกสินค้า (Order Form)
                </button>
                <div className="px-3 py-2 rounded-xl bg-amber-400/20 text-amber-100">
                  🎁 โปรโมชัน: สั่งครบ 3 ชิ้น ลด 10% | เกิน 300.- ลดเพิ่ม 50.-
                </div>
              </nav>
            )}
          </header>

          {step === 1 && (
            <div className="p-4 space-y-4">
              <div className="bg-gradient-to-r from-red-800 to-red-600 text-white p-3.5 rounded-2xl flex items-center justify-between shadow-sm">
                <div>
                  <span className="bg-amber-400 text-red-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    NEW YEAR SPECIAL
                  </span>
                  <h2 className="font-bold text-base mt-1 leading-snug">
                    เบเกอรี่สุดพิเศษ
                    <br />
                    ต้อนรับปีใหม่ 🎁
                  </h2>
                </div>
                <span className="text-4xl">🍰</span>
              </div>

              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-red-900 text-sm flex items-center gap-1.5">
                    <span>🛒</span> เลือกสินค้า
                  </h2>
                  <span className="text-xs font-semibold text-gray-600">
                    รวม {totalItems} ชิ้น ({liveSubtotal} บาท)
                  </span>
                </div>

                <div className="space-y-2.5">
                  {PRODUCTS.map((product) => (
                    <ProductItemCard
                      key={product.id}
                      product={product}
                      quantity={quantities[product.id] || 0}
                      onUpdateQuantity={handleUpdateQuantity}
                    />
                  ))}
                </div>
              </section>

              <section className="bg-white p-3.5 rounded-2xl border border-red-100 space-y-2.5 shadow-sm">
                <h3 className="font-bold text-red-900 text-sm flex items-center gap-1.5">
                  <span>🚚</span> วิธีรับสินค้า
                </h3>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <label
                    className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition ${
                      deliveryMethod === 'pickup'
                        ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'pickup'}
                      onChange={() => setDeliveryMethod('pickup')}
                      className="accent-red-700"
                    />
                    <span>🏪 รับที่จุดจำหน่าย (ฟรี)</span>
                  </label>

                  <label
                    className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition ${
                      deliveryMethod === 'delivery'
                        ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'delivery'}
                      onChange={() => setDeliveryMethod('delivery')}
                      className="accent-red-700"
                    />
                    <span>🛵 จัดส่ง (+50 บาท)</span>
                  </label>
                </div>
              </section>

              {errorMsg && (
                <div className="bg-red-100 border border-red-400 text-red-800 px-3 py-2.5 rounded-xl text-xs font-semibold text-center">
                  {errorMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoToSummary}
                className="w-full bg-red-800 hover:bg-red-900 text-white font-bold py-3.5 rounded-full shadow-md active:scale-98 transition text-sm"
              >
                ไปยังหน้าสรุปยอด &gt;
              </button>
            </div>
          )}

          {step === 2 && (
            <OrderSummaryView
              products={PRODUCTS}
              quantities={quantities}
              deliveryMethod={deliveryMethod}
              onBack={() => setStep(1)}
              onConfirm={handleConfirmOrder}
            />
          )}

          {step === 3 && (
            <div className="p-5 text-center space-y-5 mt-2">
              <div className="relative flex justify-center items-center">
                <div className="w-20 h-20 bg-green-600 text-white rounded-full flex items-center justify-center text-4xl shadow-lg">
                  ✓
                </div>
                <span className="text-4xl absolute right-4 top-2">⛄</span>
              </div>

              <div className="bg-red-800 text-white py-2 px-6 rounded-full inline-block font-extrabold text-base shadow">
                ★ สั่งซื้อสำเร็จแล้ว! ★
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
                <p className="text-xs font-bold text-gray-500">🎟️ รหัสคำสั่งซื้อ</p>
                <p className="text-2xl font-extrabold text-red-700 tracking-wider">
                </p>

                <div className="bg-green-50 border border-green-200 rounded-xl py-3 px-4">
                  <p className="text-xs text-green-800 font-semibold">✅ สถานะคำสั่งซื้อ</p>
                  <p className="text-base font-extrabold text-green-700 mt-0.5">
                    รอการยืนยัน
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-gray-800 text-sm">ขอบคุณที่สั่งซื้อกับเรา ❤️</p>
                <p className="font-extrabold text-red-700 text-base">STVC New Year Treats</p>
                <p className="text-xs text-gray-500">
                  เราจะรีบดำเนินการและแจ้งให้ทราบโดยเร็วค่ะ
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="w-full bg-red-800 hover:bg-red-900 text-white font-bold py-3.5 rounded-full shadow-md active:scale-98 transition text-sm"
              >
                🏠 กลับสู่หน้าหลัก
              </button>
            </div>
          )}
        </div>

        <footer className="text-center py-3 text-xs text-gray-400">
          🎄🎁 STVC New Year Festival 🎁🎄
        </footer>
      </div>
    </main>
  );
}
