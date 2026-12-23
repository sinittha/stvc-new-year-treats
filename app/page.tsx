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
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#e7e5e4',
        display: 'flex',
        justifyContent: 'center',
        overflowX: 'hidden',
      }}
    >
      {/* กรอบหน้าจอมือถือ 390px */}
      <div
        style={{
          width: '100%',
          maxWidth: '390px',
          minHeight: '100vh',
          backgroundColor: '#fffbeb',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflowX: 'hidden',
        }}
      >
        <div>
          {/* Header สีแดงเข้ม */}
          <header
            style={{
              background: 'linear-gradient(180deg, #b91c1c 0%, #991b1b 100%)',
              color: '#ffffff',
              padding: '18px 16px 16px',
              borderBottomLeftRadius: '26px',
              borderBottomRightRadius: '26px',
              boxShadow: '0 4px 12px rgba(153, 27, 27, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#fff',
                      fontSize: '20px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      padding: '0 4px',
                    }}
                  >
                    &lt;
                  </button>
                )}
                <div
                  style={{
                    fontSize: '30px',
                    backgroundColor: 'rgba(255,255,255,0.18)',
                    padding: '6px',
                    borderRadius: '14px',
                  }}
                >
                  🎂
                </div>
                <div>
                  <h1 style={{ fontWeight: 800, fontSize: '18px', margin: 0, lineHeight: 1.2 }}>
                    STVC <span style={{ color: '#fcd34d' }}>New Year Treats</span>
                  </h1>
                  <p style={{ fontSize: '11px', color: '#fef3c7', margin: '2px 0 0' }}>
                    ✨ ส่งความสุข ต้อนรับปีใหม่ ✨
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '22px',
                  cursor: 'pointer',
                  padding: '4px 8px',
                }}
              >
                ☰
              </button>
            </div>

            {menuOpen && (
              <div
                style={{
                  marginTop: '12px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255,255,255,0.2)',
                  fontSize: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setMenuOpen(false);
                  }}
                  style={{
                    textAlign: 'left',
                    backgroundColor: 'rgba(0,0,0,0.25)',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                  }}
                >
                  🛒 หน้าเลือกสินค้า (Order Form)
                </button>
                <div
                  style={{
                    backgroundColor: 'rgba(252, 211, 77, 0.2)',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    color: '#fef3c7',
                  }}
                >
                  🎁 โปรโมชัน: ครบ 3 ชิ้น ลด 10% | เกิน 300.- ลดเพิ่ม 50.-
                </div>
              </div>
            )}
          </header>

          {/* หน้า 1: เลือกสินค้า */}
          {step === 1 && (
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* แบนเนอร์เบเกอรี่สุดพิเศษ */}
              <div
                style={{
                  background: 'linear-gradient(120deg, #991b1b 0%, #dc2626 65%, #f59e0b 100%)',
                  color: '#ffffff',
                  padding: '16px',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 12px rgba(185, 28, 28, 0.2)',
                }}
              >
                <div>
                  <span
                    style={{
                      backgroundColor: '#fbbf24',
                      color: '#7f1d1d',
                      fontSize: '10px',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '999px',
                    }}
                  >
                    NEW YEAR SPECIAL
                  </span>
                  <h2 style={{ fontWeight: 800, fontSize: '17px', margin: '6px 0 0', lineHeight: 1.3 }}>
                    เบเกอรี่สุดพิเศษ
                    <br />
                    ต้อนรับปีใหม่ 🎁
                  </h2>
                </div>
                <span style={{ fontSize: '46px' }}>🍰</span>
              </div>

              {/* รายการสินค้า */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}
                >
                  <span style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '15px' }}>
                    🛒 เลือกสินค้า
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#4b5563' }}>
                    รวม {totalItems} ชิ้น ({liveSubtotal} บาท)
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {PRODUCTS.map((product) => (
                    <ProductItemCard
                      key={product.id}
                      product={product}
                      quantity={quantities[product.id] || 0}
                      onUpdateQuantity={handleUpdateQuantity}
                    />
                  ))}
                </div>
              </div>

              {/* วิธีรับสินค้า */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  padding: '14px',
                  borderRadius: '18px',
                  border: '1px solid #fee2e2',
                }}
              >
                <div style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '14px', marginBottom: '10px' }}>
                  🚚 วิธีรับสินค้า
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
                                   <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px',
                      borderRadius: '12px',
                      border: deliveryMethod === 'pickup' ? '2px solid #b91c1c' : '1px solid #e5e7eb',
                      backgroundColor: deliveryMethod === 'pickup' ? '#fef2f2' : '#ffffff',
                      fontWeight: deliveryMethod === 'pickup' ? 700 : 500,
                      color: deliveryMethod === 'pickup' ? '#7f1d1d' : '#4b5563',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'pickup'}
                      onChange={() => setDeliveryMethod('pickup')}
                    />
                    <span>🏪 รับที่จุดจำหน่าย (ฟรี)</span>
                  </label>

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px',
                      borderRadius: '12px',
                      border: deliveryMethod === 'delivery' ? '2px solid #b91c1c' : '1px solid #e5e7eb',
                      backgroundColor: deliveryMethod === 'delivery' ? '#fef2f2' : '#ffffff',
                      fontWeight: deliveryMethod === 'delivery' ? 700 : 500,
                      color: deliveryMethod === 'delivery' ? '#7f1d1d' : '#4b5563',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'delivery'}
                      onChange={() => setDeliveryMethod('delivery')}
                    />
                    <span>🛵 จัดส่ง (+50 บาท)</span>
                  </label>
                </div>
              </div>

              {errorMsg && (
                <div
                  style={{
                    backgroundColor: '#fee2e2',
                    border: '1px solid #f87171',
                    color: '#991b1b',
                    padding: '10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoToSummary}
                style={{
                  width: '100%',
                  background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)',
                  color: '#ffffff',
                  fontWeight: 700,
                  padding: '14px',
                  borderRadius: '999px',
                  border: 'none',
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(153, 27, 27, 0.3)',
                }}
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
            <div style={{ padding: '20px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '28px' }}>🎉</span>
                <div
                  style={{
                    width: '76px',
                    height: '76px',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '38px',
                    fontWeight: 800,
                    boxShadow: '0 6px 16px rgba(22, 163, 74, 0.3)',
                  }}
                >
                  ✓
                </div>
                <span style={{ fontSize: '36px' }}>⛄</span>
              </div>

              <div>
                <span
                  style={{
                    backgroundColor: '#991b1b',
                    color: '#ffffff',
                    padding: '8px 24px',
                    borderRadius: '999px',
                    fontWeight: 800,
                    fontSize: '16px',
                    display: 'inline-block',
                    boxShadow: '0 4px 10px rgba(153, 27, 27, 0.25)',
                  }}
                >
                  ★ สั่งซื้อสำเร็จแล้ว! ★
                </span>
              </div>

              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '18px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
                  border: '1px solid #f3f4f6',
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#6b7280' }}>
                  🎟️ รหัสคำสั่งซื้อ
                </div>
                <div
                  style={{
                    fontSize: '24px',
                    fontWeight: 800,
                    color: '#b91c1c',
                    letterSpacing: '1px',
                    margin: '6px 0 14px',
                  }}
                >
                  {orderCode}
                </div>

                <div
                  style={{
                    backgroundColor: '#dcfce7',
                    border: '1px solid #86efac',
                    borderRadius: '14px',
                    padding: '10px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#166534', fontWeight: 600 }}>
                    ✅ สถานะคำสั่งซื้อ
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: 800, color: '#15803d', marginTop: '2px' }}>
                    รอการยืนยัน
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '14px', color: '#374151', lineHeight: 1.5 }}>
                <div style={{ fontWeight: 700 }}>ขอบคุณที่สั่งซื้อกับเรา ❤️</div>
                <div style={{ fontWeight: 800, color: '#b91c1c', fontSize: '16px' }}>STVC New Year Treats</div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>เราจะรีบดำเนินการและแจ้งให้ทราบโดยเร็วค่ะ</div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                style={{
                  width: '100%',
                  background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)',
                  color: '#ffffff',
                  fontWeight: 700,
                  padding: '14px',
                  borderRadius: '999px',
                  border: 'none',
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(153, 27, 27, 0.3)',
                }}
              >
                🏠 กลับสู่หน้าหลัก
              </button>
            </div>
          )}
        </div>

        <footer style={{ textAlign: 'center', padding: '12px', fontSize: '14px' }}>
          🎄🎁❄️⛄🎁🎄
        </footer>
      </div>
    </main>
  );
}
