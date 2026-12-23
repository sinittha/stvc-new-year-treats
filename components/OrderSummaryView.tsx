import React from 'react';
import { Product, DeliveryMethod } from '@/types/order';

interface OrderSummaryViewProps {
  products: Product[];
  quantities: Record<string, number>;
  deliveryMethod: DeliveryMethod;
  onBack: () => void;
  onConfirm: () => void;
}

export default function OrderSummaryView({
  products,
  quantities,
  deliveryMethod,
  onBack,
  onConfirm,
}: OrderSummaryViewProps) {
  const selectedItems = products.filter((p) => (quantities[p.id] || 0) > 0);
  const totalItems = selectedItems.reduce((sum, p) => sum + quantities[p.id], 0);
  const subtotal = selectedItems.reduce((sum, p) => sum + p.price * quantities[p.id], 0);

  const hasQtyDiscount = totalItems >= 3;
  const qtyDiscount = hasQtyDiscount ? Math.round(subtotal * 0.1) : 0;

  const hasAmountDiscount = subtotal > 300;
  const amountDiscount = hasAmountDiscount ? 50 : 0;

  const totalDiscount = qtyDiscount + amountDiscount;
  const shippingFee = deliveryMethod === 'delivery' ? 50 : 0;
  const netTotal = Math.max(0, subtotal - totalDiscount + shippingFee);

  const depositAmount = Math.round(netTotal * 0.5);
  const remainingAmount = netTotal - depositAmount;

  return (
    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* แถบหัวข้อสรุปยอด */}
      <div
        style={{
          backgroundColor: '#991b1b',
          color: '#ffffff',
          padding: '10px 16px',
          borderRadius: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontWeight: 700,
          fontSize: '15px',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            backgroundColor: 'rgba(0,0,0,0.2)',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '4px 10px',
            fontSize: '12px',
            cursor: 'pointer',
          }}
        >
          ← แก้ไข
        </button>
        <span>📋 สรุปยอดคำสั่งซื้อ</span>
        <span style={{ width: '45px' }}></span>
      </div>

      {/* รายการสินค้า */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '18px',
          padding: '14px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {selectedItems.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>{item.emoji}</span>
              <span style={{ fontWeight: 600, color: '#374151' }}>{item.name}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ color: '#6b7280', fontSize: '12px' }}>
                จำนวน {quantities[item.id]} ชิ้น
              </span>
              <span style={{ fontWeight: 700, color: '#111827', minWidth: '58px', textAlign: 'right' }}>
                {item.price * quantities[item.id]} บาท
              </span>
            </div>
          </div>
        ))}

        {deliveryMethod === 'delivery' && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '13px',
              color: '#4b5563',
              paddingTop: '8px',
              borderTop: '1px dashed #e5e7eb',
            }}
          >
            <span>🚚 ค่าจัดส่ง</span>
            <span style={{ fontWeight: 600 }}>+50 บาท</span>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '10px',
            borderTop: '1px solid #f3f4f6',
          }}
        >
          <span style={{ fontWeight: 700, color: '#1f2937', fontSize: '14px' }}>ยอดรวมสินค้า</span>
          <span style={{ fontWeight: 800, color: '#b91c1c', fontSize: '20px' }}>{subtotal} บาท</span>
        </div>
      </div>

      {/* กล่องเงื่อนไขส่วนลด */}
      <div
        style={{
          backgroundColor: '#fef2f2',
          borderRadius: '18px',
          padding: '14px',
          border: '1px solid #fecaca',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '14px' }}>
          🎁 เงื่อนไขส่วนลด
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '13px',
            color: hasQtyDiscount ? '#1f2937' : '#9ca3af',
          }}
        >
          <span>{hasQtyDiscount ? '🔴' : '⚪'} สั่งครบ 3 ชิ้น ลด 10%</span>
          <span style={{ fontWeight: 700, color: hasQtyDiscount ? '#b91c1c' : '#9ca3af' }}>
            {hasQtyDiscount ? `-${qtyDiscount} บาท` : '0 บาท'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '13px',
            color: hasAmountDiscount ? '#1f2937' : '#9ca3af',
          }}
        >
          <span>{hasAmountDiscount ? '🔴' : '⚪'} ยอดสั่งซื้อเกิน 300 บาท ลดเพิ่ม 50 บาท</span>
          <span style={{ fontWeight: 700, color: hasAmountDiscount ? '#b91c1c' : '#9ca3af' }}>
            {hasAmountDiscount ? `-${amountDiscount} บาท` : '0 บาท'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: '8px',
            borderTop: '1px solid #fecaca',
            fontWeight: 700,
            fontSize: '14px',
          }}
        >
          <span style={{ color: '#1f2937' }}>รวมส่วนลดทั้งหมด</span>
          <span style={{ color: '#b91c1c' }}>-{totalDiscount} บาท</span>
        </div>
      </div>

      {/* ยอดสุทธิหลังหักส่วนลด */}
      <div
        style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          border: '1px solid #fcd34d',
          borderRadius: '18px',
          padding: '12px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#78350f' }}>
          🪙 ยอดสุทธิหลังหักส่วนลด
        </div>
        <div style={{ fontSize: '30px', fontWeight: 800, color: '#b91c1c', marginTop: '2px' }}>
          {netTotal} บาท ✨
        </div>
      </div>

      {/* มัดจำและยอดคงเหลือ */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '14px',
            padding: '10px 14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '13px',
          }}
        >
          <span style={{ color: '#374151', fontWeight: 600 }}>💳 ยอดมัดจำ (ชำระทันที 50%)</span>
          <span style={{ fontWeight: 700, color: '#111827', fontSize: '14px' }}>
            {depositAmount} บาท
          </span>
        </div>

        <div
          style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fca5a5',
            borderRadius: '14px',
            padding: '10px 14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '13px',
          }}
        >
          <span style={{ color: '#7f1d1d', fontWeight: 600 }}>
            ✅ ยอดคงเหลือ (ชำระวันรับสินค้า)
          </span>
          <span style={{ fontWeight: 700, color: '#b91c1c', fontSize: '14px' }}>
            {remainingAmount} บาท
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onConfirm}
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
        💳 ยืนยันคำสั่งซื้อ &gt;
      </button>
    </div>
  );
}
