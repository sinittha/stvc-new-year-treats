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
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'milk-cake': 1,
    'jam-cake': 0,
    'cream-cake': 0,
    'cornflake-cookie': 0,
    'grains': 0,
  });
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [orderCode, setOrderCode] = useState<string>('NYT-202512-001');
  const [orderTime, setOrderTime] = useState<string>('');
  const [isOrdered, setIsOrdered] = useState<boolean>(false);

  const totalItems = Object.values(quantities).reduce((sum, q) => sum + q, 0);
  const orderedItems = PRODUCTS.filter((p) => (quantities[p.id] || 0) > 0);
  const subtotal = orderedItems.reduce((sum, p) => sum + p.price * quantities[p.id], 0);
  const totalDiscount =
    (totalItems >= 3 ? Math.round(subtotal * 0.1) : 0) + (subtotal > 300 ? 50 : 0);
  const netTotal = Math.max(0, subtotal - totalDiscount + (deliveryMethod === 'delivery' ? 50 : 0));

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (isNaN(newQty) || newQty < 0) {
      setErrorMsg('⚠️ จำนวนสินค้าไม่สามารถติดลบได้ ระบบปรับเป็น 0 อัตโนมัติ');
      setQuantities((prev) => ({ ...prev, [id]: 0 }));
      return;
    }
    setErrorMsg('');
    setQuantities((prev) => ({ ...prev, [id]: Math.floor(newQty) }));
  };

  const handleGoToStep2 = () => {
    if (totalItems <= 0) {
      setErrorMsg('⚠️ กรุณากรอกจำนวนสินค้าอย่างน้อย 1 ชิ้น (จำนวนต้องมากกว่า 0)');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleConfirmOrder = () => {
    if (totalItems <= 0) {
      setErrorMsg('⚠️ กรุณาระบุจำนวนสินค้าอย่างน้อย 1 ชิ้น');
      return;
    }
    const randomNum = Math.floor(100 + Math.random() * 900);
    const now = new Date();
    setOrderTime(now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }));
    setOrderCode(`NYT-202512-${randomNum}`);
    setIsOrdered(true);
    setErrorMsg('');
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
    setCustomerName('');
    setCustomerPhone('');
    setIsOrdered(false);
    setErrorMsg('');
    setStep(1);
  };

  return (
    <main className="min-h-screen bg-stone-300 flex justify-center items-center py-3 overflow-x-hidden">
      {/* เฟรมมือถือสมจริง 390x844 px */}
      <div
        style={{ width: '390px', maxWidth: '100vw', height: '844px', backgroundColor: '#fffbeb', borderRadius: '44px', border: '10px solid #1c1917' }}
        className="shadow-2xl flex flex-col justify-between overflow-hidden relative"
      >
        {/* Header + แถบเมนู 3 หน้า */}
        <header
          style={{ background: 'linear-gradient(180deg, #b91c1c 0%, #991b1b 100%)', color: '#fff', padding: '10px 14px 12px', borderBottomLeftRadius: '22px', borderBottomRightRadius: '22px' }}
          className="shrink-0"
        >
          <div className="flex justify-between items-center text-[11px] font-bold mb-2 px-1.5">
            <span>9:41</span>
            <div style={{ width: '90px', height: '16px', backgroundColor: '#1c1917', borderRadius: '999px' }} />
            <span>📶 🔋</span>
          </div>

          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="text-2xl bg-white/20 p-1.5 rounded-xl">🎂</div>
            <div>
              <h1 className="font-extrabold text-[17px] leading-tight m-0">
                STVC <span style={{ color: '#fcd34d' }}>New Year Treats</span>
              </h1>
              <p className="text-[10px] text-amber-100 m-0">✨ ส่งความสุข ต้อนรับปีใหม่ ✨</p>
            </div>
          </div>

          <nav style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', backgroundColor: 'rgba(0,0,0,0.25)', padding: '4px', borderRadius: '12px' }}>
            {[
              { id: 1, label: '1. เลือกสินค้า' },
              { id: 2, label: `2. สรุปยอด (${totalItems})` },
              { id: 3, label: '3. ยืนยันสำเร็จ' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStep(tab.id as 1 | 2 | 3)}
                style={{
                  backgroundColor: step === tab.id ? '#ffffff' : 'transparent',
                  color: step === tab.id ? '#991b1b' : '#fef3c7',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 2px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        {/* พื้นที่เนื้อหาเลื่อนขึ้นลงได้ */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {/* หน้า 1: เลือกสินค้าและกรอกจำนวน */}
          {step === 1 && (
            <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ background: 'linear-gradient(120deg, #991b1b 0%, #dc2626 65%, #f59e0b 100%)', color: '#fff', padding: '12px 14px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ backgroundColor: '#fbbf24', color: '#7f1d1d', fontSize: '9px', fontWeight: 800, padding: '2px 7px', borderRadius: '999px' }}>
                    NEW YEAR SPECIAL
                  </span>
                  <div style={{ fontWeight: 800, fontSize: '15px', marginTop: '4px' }}>
                    เบเกอรี่สุดพิเศษ ต้อนรับปีใหม่ 🎁
                  </div>
                </div>
                <span style={{ fontSize: '36px' }}>🍰</span>
              </div>

              <div className="flex justify-between items-center">
                <span style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '13px' }}>🛒 เลือกสินค้าและกรอกจำนวน</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#b91c1c' }}>รวม {totalItems} ชิ้น ({subtotal} บ.)</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {PRODUCTS.map((product) => (
                  <ProductItemCard
                    key={product.id}
                    product={product}
                    quantity={quantities[product.id] || 0}
                    onUpdateQuantity={handleUpdateQuantity}
                  />
                ))}
              </div>

              <div style={{ backgroundColor: '#fff', padding: '10px 12px', borderRadius: '14px', border: '1px solid #fee2e2' }}>
                <div style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '12px', marginBottom: '6px' }}>🚚 วิธีรับสินค้า</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px' }}>
                  {[
                    { value: 'pickup', label: '🏪 รับที่จุดจำหน่าย (ฟรี)' },
                    { value: 'delivery', label: '🛵 จัดส่ง (+50 บ.)' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '8px',
                        borderRadius: '10px',
                        border: deliveryMethod === opt.value ? '2px solid #b91c1c' : '1px solid #e5e7eb',
                        backgroundColor: deliveryMethod === opt.value ? '#fef2f2' : '#ffffff',
                        fontWeight: deliveryMethod === opt.value ? 700 : 500,
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        checked={deliveryMethod === opt.value}
                        onChange={() => setDeliveryMethod(opt.value as DeliveryMethod)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <div style={{ backgroundColor: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: '8px', borderRadius: '10px', fontSize: '11px', fontWeight: 600, textAlign: 'center' }}>
                  {errorMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoToStep2}
                style={{ width: '100%', background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)', color: '#fff', fontWeight: 700, padding: '13px', borderRadius: '999px', border: 'none', fontSize: '14px', cursor: 'pointer' }}
              >
                ไปยังหน้าสรุปยอด &gt;
              </button>
            </div>
          )}

          {/* หน้า 2: สรุปยอดและเงื่อนไขส่วนลด */}
                  {step === 2 && (
            <OrderSummaryView
              products={PRODUCTS}
              quantities={quantities}
              deliveryMethod={deliveryMethod}
              customerName={customerName}
              customerPhone={customerPhone}
              errorMsg={errorMsg}
              onUpdateQuantity={handleUpdateQuantity}
              onChangeName={setCustomerName}
              onChangePhone={setCustomerPhone}
              onBack={() => setStep(1)}
              onConfirm={handleConfirmOrder}
            />
          )}

          {/* หน้า 3: ยืนยันคำสั่งซื้อ */}
          {step === 3 && (
            <div style={{ padding: '16px 14px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {isOrdered && orderedItems.length > 0 ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '24px' }}>🎉</span>
                    <div style={{ width: '60px', height: '60px', backgroundColor: '#16a34a', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', fontWeight: 800 }}>
                      ✓
                    </div>
                    <span style={{ fontSize: '30px' }}>⛄</span>
                  </div>

                  <div>
                    <span style={{ backgroundColor: '#991b1b', color: '#fff', padding: '6px 20px', borderRadius: '999px', fontWeight: 800, fontSize: '14px', display: 'inline-block' }}>
                      ★ สั่งซื้อสำเร็จแล้ว! ★
                    </span>
                  </div>

                  <div style={{ backgroundColor: '#fff', borderRadius: '18px', padding: '14px', border: '1px solid #f3f4f6', textAlign: 'left' }}>
                    <div style={{ textAlign: 'center', borderBottom: '1px dashed #e5e7eb', paddingBottom: '8px', marginBottom: '8px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: '#6b7280' }}>🎟️ รหัสคำสั่งซื้อ (เวลา {orderTime} น.)</div>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: '#b91c1c' }}>{orderCode}</div>
                      <span style={{ display: 'inline-block', marginTop: '4px', backgroundColor: '#dcfce7', color: '#15803d', fontSize: '11px', fontWeight: 700, padding: '2px 10px', borderRadius: '999px' }}>
                        ✅ สถานะ: รอการยืนยัน ({deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง'})
                      </span>
                    </div>

                    {(customerName || customerPhone) && (
                      <div style={{ backgroundColor: '#f9fafb', padding: '6px 10px', borderRadius: '8px', fontSize: '11px', color: '#374151', marginBottom: '8px' }}>
                        👤 ผู้สั่ง: <b>{customerName || '-'}</b> | 📞 <b>{customerPhone || '-'}</b>
                      </div>
                    )}

                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#7f1d1d', marginBottom: '6px' }}>
                      📦 รายการสินค้าที่คุณสั่งซื้อ ({totalItems} ชิ้น):
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12px' }}>
                      {orderedItems.map((item) => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#374151' }}>
                          <span>{item.emoji} {item.name} <b>x {quantities[item.id]}</b></span>
                          <span style={{ fontWeight: 700 }}>{item.price * quantities[item.id]} บาท</span>
                        </div>
                      ))}
                    </div>

                    {totalDiscount > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#16a34a', fontWeight: 700, marginTop: '6px' }}>
                        <span>🎁 ส่วนลดโปรโมชัน</span>
                        <span>-{totalDiscount} บาท</span>
                      </div>
                    )}

                    <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '15px', color: '#b91c1c' }}>
                      <span>ยอดชำระสุทธิ</span>
                      <span>{netTotal} บาท</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    style={{ width: '100%', background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)', color: '#fff', fontWeight: 700, padding: '13px', borderRadius: '999px', border: 'none', fontSize: '14px', cursor: 'pointer' }}
                  >
                    🏠 กลับสู่หน้าหลัก
                  </button>
                </>
              ) : (
                <div style={{ backgroundColor: '#fff', borderRadius: '18px', padding: '24px 16px', border: '1px solid #fee2e2' }}>
                  <div style={{ fontSize: '36px', marginBottom: '6px' }}>🧾</div>
                  <div style={{ fontWeight: 700, color: '#374151', fontSize: '14px' }}>ยังไม่มีรายการยืนยันสั่งซื้อ</div>
                  <p style={{ fontSize: '11px', color: '#6b7280', margin: '6px 0 14px' }}>เลือกสินค้าและกดยืนยันคำสั่งซื้อในหน้าสรุปยอดก่อนครับ</p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{ backgroundColor: '#b91c1c', color: '#fff', border: 'none', borderRadius: '999px', padding: '9px 18px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}
                  >
                    ไปหน้าเลือกสินค้า
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer style={{ padding: '6px 0 8px', textAlign: 'center', backgroundColor: '#fffbeb' }} className="shrink-0">
          <div style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '4px' }}>🎄🎁 STVC New Year Festival 🎁🎄</div>
          <div style={{ width: '120px', height: '4px', backgroundColor: '#1c1917', borderRadius: '999px', margin: '0 auto', opacity: 0.8 }} />
        </footer>
      </div>
    </main>
  );
}
