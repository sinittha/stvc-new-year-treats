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

  // คำนวณยอดรวมเรียลไทม์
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
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#e7e5e4',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        overflowX: 'hidden',
        width: '100%',
      }}
    >
      {/* เฟรมมือถือขนาดมาตรฐาน 390 x 844 px ไม่มีขอบล้น */}
      <div
        style={{
          width: '100%',
          maxWidth: '390px',
          minHeight: '844px',
          backgroundColor: '#fffbeb',
          boxShadow: '0 10px 30px rgba(0,0,0,0.18)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflowX: 'hidden',
        }}
      >
        <div>
          {/* Header + แถบเมนูนำทาง 3 หน้า */}
          <header
            style={{
              background: 'linear-gradient(180deg, #b91c1c 0%, #991b1b 100%)',
              color: '#ffffff',
              padding: '16px 16px 14px',
              borderBottomLeftRadius: '24px',
              borderBottomRightRadius: '24px',
              boxShadow: '0 4px 12px rgba(153, 27, 27, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div
                style={{
                  fontSize: '26px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  padding: '6px 8px',
                  borderRadius: '14px',
                  lineHeight: 1,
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

            {/* ปุ่มเมนูสลับหน้า กดง่ายบนมือถือ */}
            <nav
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '6px',
                backgroundColor: 'rgba(0,0,0,0.25)',
                padding: '4px',
                borderRadius: '14px',
              }}
            >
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
                    borderRadius: '10px',
                    padding: '9px 4px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </header>

          {/* หน้า 1: เลือกสินค้าและกรอกจำนวน (Order Form) */}
          {step === 1 && (
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div
                style={{
                  background: 'linear-gradient(120deg, #991b1b 0%, #dc2626 65%, #f59e0b 100%)',
                  color: '#ffffff',
                  padding: '14px 16px',
                  borderRadius: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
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
                  <div style={{ fontWeight: 800, fontSize: '16px', marginTop: '6px' }}>
                    เบเกอรี่สุดพิเศษ ต้อนรับปีใหม่ 🎁
                  </div>
                </div>
                <span style={{ fontSize: '38px' }}>🍰</span>
              </div>

              {/* แถบหัวข้อ + ยอดรวมเรียลไทม์ (แยกซ้ายขวาชัดเจนไม่ติดกัน) */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '14px' }}>
                  🛒 เลือกสินค้า
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#b91c1c',
                    backgroundColor: '#fee2e2',
                    padding: '4px 10px',
                    borderRadius: '999px',
                  }}
                >
                  รวม {totalItems} ชิ้น ({subtotal} บ.)
                </span>
              </div>

              {/* รายการสินค้าทั้ง 5 เมนู */}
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

              {/* ตัวเลือกวิธีรับสินค้า */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  padding: '14px',
                  borderRadius: '16px',
                  border: '1px solid #fee2e2',
                }}
              >
                <div style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '13px', marginBottom: '8px' }}>
                  🚚 วิธีรับสินค้า
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
                  {[
                    { value: 'pickup', label: '🏪 รับที่จุดจำหน่าย (ฟรี)' },
                    { value: 'delivery', label: '🛵 จัดส่ง (+50 บ.)' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '10px 8px',
                        borderRadius: '12px',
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
                onClick={handleGoToStep2}
                style={{
                  width: '100%',
                  background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)',
                  color: '#ffffff',
                  fontWeight: 700,
                  padding: '15px',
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

          {step === 3 && (
            <div style={{ padding: '18px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {isOrdered && orderedItems.length > 0 ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '26px' }}>🎉</span>
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        backgroundColor: '#16a34a',
                        color: '#ffffff',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '32px',
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </div>
                    <span style={{ fontSize: '32px' }}>⛄</span>
                  </div>

                  <div>
                    <span
                      style={{
                        backgroundColor: '#991b1b',
                        color: '#ffffff',
                        padding: '7px 22px',
                        borderRadius: '999px',
                        fontWeight: 800,
                        fontSize: '15px',
                        display: 'inline-block',
                      }}
                    >
                      ★ สั่งซื้อสำเร็จแล้ว! ★
                    </span>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '18px',
                      padding: '16px',
                      border: '1px solid #f3f4f6',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ textAlign: 'center', borderBottom: '1px dashed #e5e7eb', paddingBottom: '10px', marginBottom: '10px' }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#6b7280' }}>
                        🎟️ รหัสคำสั่งซื้อ (เวลา {orderTime} น.)
                      </div>
                      <div style={{ fontSize: '22px', fontWeight: 800, color: '#b91c1c' }}>{orderCode}</div>
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: '4px',
                          backgroundColor: '#dcfce7',
                          color: '#15803d',
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '3px 12px',
                          borderRadius: '999px',
                        }}
                      >
                        ✅ สถานะ: รอการยืนยัน ({deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง'})
                      </span>
                    </div>

                    {(customerName || customerPhone) && (
                      <div style={{ backgroundColor: '#f9fafb', padding: '8px 10px', borderRadius: '10px', fontSize: '12px', color: '#374151', marginBottom: '10px' }}>
                        👤 ผู้สั่ง: <b>{customerName || '-'}</b> | 📞 <b>{customerPhone || '-'}</b>
                      </div>
                    )}

                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#7f1d1d', marginBottom: '8px' }}>
                      📦 รายการสินค้าที่คุณสั่งซื้อ ({totalItems} ชิ้น):
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                      {orderedItems.map((item) => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#374151' }}>
                          <span>{item.emoji} {item.name} <b>x {quantities[item.id]}</b></span>
                          <span style={{ fontWeight: 700 }}>{item.price * quantities[item.id]} บาท</span>
                        </div>
                      ))}
                    </div>

                    {totalDiscount > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#16a34a', fontWeight: 700, marginTop: '8px' }}>
                        <span>🎁 ส่วนลดโปรโมชัน</span>
                        <span>-{totalDiscount} บาท</span>
                      </div>
                    )}

                    <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '16px', color: '#b91c1c' }}>
                      <span>ยอดชำระสุทธิ</span>
                      <span>{netTotal} บาท</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)',
                      color: '#ffffff',
                      fontWeight: 700,
                      padding: '15px',
                      borderRadius: '999px',
                      border: 'none',
                      fontSize: '15px',
                      cursor: 'pointer',
                    }}
                  >
                    🏠 กลับสู่หน้าหลัก
                  </button>
                </>
              ) : (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px 16px', border: '1px solid #fee2e2' }}>
                  <div style={{ fontSize: '38px', marginBottom: '8px' }}>🧾</div>
                  <div style={{ fontWeight: 700, color: '#374151', fontSize: '15px' }}>ยังไม่มีรายการยืนยันสั่งซื้อ</div>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: '6px 0 16px' }}>เลือกสินค้าและกดยืนยันคำสั่งซื้อในหน้าสรุปยอดก่อนครับ</p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{ backgroundColor: '#b91c1c', color: '#ffffff', border: 'none', borderRadius: '999px', padding: '10px 20px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
                  >
                    ไปหน้าเลือกสินค้า
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <footer style={{ padding: '12px', textAlign: 'center', fontSize: '12px', color: '#9ca3af' }}>
          🎄🎁 STVC New Year Festival 🎁🎄
        </footer>
      </div>
    </main>
  );
}
