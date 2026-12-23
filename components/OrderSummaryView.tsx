import React from 'react';
import { Product, DeliveryMethod } from '@/types/order';

interface OrderSummaryViewProps {
  products: Product[];
  quantities: Record<string, number>;
  deliveryMethod: DeliveryMethod;
  customerName: string;
  customerPhone: string;
  errorMsg: string;
  onUpdateQuantity: (id: string, newQty: number) => void;
  onChangeName: (name: string) => void;
  onChangePhone: (phone: string) => void;
  onBack: () => void;
  onConfirm: () => void;
}

export default function OrderSummaryView({
  products,
  quantities,
  deliveryMethod,
  customerName,
  customerPhone,
  errorMsg,
  onUpdateQuantity,
  onChangeName,
  onChangePhone,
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
    <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div
        style={{
          backgroundColor: '#991b1b',
          color: '#ffffff',
          padding: '9px 12px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontWeight: 700,
          fontSize: '13px',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            backgroundColor: 'rgba(0,0,0,0.25)',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '4px 8px',
            fontSize: '11px',
            cursor: 'pointer',
          }}
        >
          ← แก้ไขเมนู
        </button>
        <span>📋 สรุปยอด & เงื่อนไขส่วนลด</span>
        <span style={{ color: '#fcd34d', fontSize: '11px' }}>{totalItems} ชิ้น</span>
      </div>

      {/* รายการและจำนวนที่สั่งซื้อ */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '12px',
          border: '1px solid #fee2e2',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 700, color: '#7f1d1d' }}>
          🛍️ จำนวนรายการที่กดสั่งซื้อ
        </div>

        {selectedItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '12px', fontSize: '12px', color: '#9ca3af' }}>
            ยังไม่มีสินค้าที่เลือก กรุณากลับไปเลือกสินค้าในหน้าแรก
          </div>
        ) : (
          selectedItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '13px',
                borderBottom: '1px dashed #f3f4f6',
                paddingBottom: '6px',
              }}
            >
              <div>
                <span style={{ fontWeight: 600, color: '#1f2937' }}>
                  {item.emoji} {item.name}
                </span>
                <div style={{ fontSize: '11px', color: '#6b7280' }}>
                  ฿{item.price} × {quantities[item.id]} ชิ้น
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#fef2f2', padding: '2px 6px', borderRadius: '999px' }}>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, quantities[item.id] - 1)}
                    style={{ border: 'none', background: '#fff', borderRadius: '50%', width: '20px', height: '20px', color: '#b91c1c', fontWeight: 800, cursor: 'pointer' }}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: 700, fontSize: '12px', minWidth: '16px', textAlign: 'center' }}>
                    {quantities[item.id]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, quantities[item.id] + 1)}
                    style={{ border: 'none', background: '#fff', borderRadius: '50%', width: '20px', height: '20px', color: '#b91c1c', fontWeight: 800, cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>
                <span style={{ fontWeight: 700, color: '#111827', minWidth: '52px', textAlign: 'right' }}>
                  {item.price * quantities[item.id]} บ.
                </span>
              </div>
            </div>
          ))
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#4b5563' }}>
          <span>🚚 วิธีรับ: {deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่งถึงที่'}</span>
          <span style={{ fontWeight: 700 }}>{shippingFee > 0 ? `+${shippingFee} บาท` : 'ฟรี'}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '4px' }}>
          <span style={{ fontWeight: 700, fontSize: '13px', color: '#1f2937' }}>ยอดรวมสินค้า</span>
          <span style={{ fontWeight: 800, fontSize: '17px', color: '#b91c1c' }}>{subtotal} บาท</span>
        </div>
      </div>

      {/* เงื่อนไขส่วนลด */}
      <div
        style={{
          backgroundColor: '#fef2f2',
          borderRadius: '16px',
          padding: '12px',
          border: '1px solid #fecaca',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '12px',
        }}
      >
        <div style={{ fontWeight: 700, color: '#7f1d1d' }}>🎁 เงื่อนไขส่วนลด</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: hasQtyDiscount ? '#1f2937' : '#9ca3af' }}>
          <span>{hasQtyDiscount ? '✅' : '⬜'} สั่งครบ 3 ชิ้น ลด 10%</span>
          <span style={{ fontWeight: 700, color: hasQtyDiscount ? '#b91c1c' : '#9ca3af' }}>
            {hasQtyDiscount ? `-${qtyDiscount} บาท` : '0 บาท'}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: hasAmountDiscount ? '#1f2937' : '#9ca3af' }}>
          <span>{hasAmountDiscount ? '✅' : '⬜'} ยอดเกิน 300 บาท ลดเพิ่ม 50 บาท</span>
          <span style={{ fontWeight: 700, color: hasAmountDiscount ? '#b91c1c' : '#9ca3af' }}>
            {hasAmountDiscount ? `-${amountDiscount} บาท` : '0 บาท'}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #fecaca', paddingTop: '6px', fontWeight: 700 }}>
          <span>รวมส่วนลดทั้งหมด</span>
          <span style={{ color: '#b91c1c' }}>-{totalDiscount} บาท</span>
        </div>
      </div>

      {/* ยอดสุทธิ และ ยอดมัดจำ/ยอดคงเหลือ */}
      <div
        style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          border: '1px solid #fcd34d',
          borderRadius: '16px',
          padding: '10px 12px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#78350f' }}>🪙 ยอดสุทธิหลังหักส่วนลด</span>
          <span style={{ fontSize: '22px', fontWeight: 800, color: '#b91c1c' }}>{netTotal} บาท</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '8px', fontSize: '11px' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '6px 8px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: '#4b5563' }}>💳 มัดจำ (50%)</div>
            <div style={{ fontWeight: 800, color: '#111827', fontSize: '13px' }}>{depositAmount} บาท</div>
          </div>
          <div style={{ backgroundColor: '#fef2f2', padding: '6px 8px', borderRadius: '10px', textAlign: 'center', border: '1px solid #fca5a5' }}>
            <div style={{ color: '#7f1d1d' }}>✅ คงเหลือวันรับ</div>
            <div style={{ fontWeight: 800, color: '#b91c1c', fontSize: '13px' }}>{remainingAmount} บาท</div>
          </div>
        </div>
      </div>

      {/* ข้อมูลติดต่อผู้สั่ง */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        <input
          type="text"
          placeholder="ชื่อผู้สั่งซื้อ (ไม่บังคับ)"
          value={customerName}
          onChange={(e) => onChangeName(e.target.value)}
          style={{ padding: '8px 10px', borderRadius: '10px', border: '1px solid #d1d5db', fontSize: '12px', width: '100%', boxSizing: 'border-box' }}
        />
        <input
          type="tel"
          placeholder="เบอร์โทรศัพท์"
          value={customerPhone}
          onChange={(e) => onChangePhone(e.target.value)}
          style={{ padding: '8px 10px', borderRadius: '10px', border: '1px solid #d1d5db', fontSize: '12px', width: '100%', boxSizing: 'border-box' }}
        />
      </div>

      {errorMsg && (
        <div style={{ backgroundColor: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: '8px', borderRadius: '10px', fontSize: '11px', fontWeight: 600, textAlign: 'center' }}>
          {errorMsg}
        </div>
      )}

      <button
        type="button"
        onClick={onConfirm}
        style={{
          width: '100%',
          background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)',
          color: '#ffffff',
          fontWeight: 700,
          padding: '13px',
          borderRadius: '999px',
          border: 'none',
          fontSize: '14px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(153, 27, 27, 0.3)',
        }}
      >
        💳 ยืนยันคำสั่งซื้อ &gt;
      </button>
    </div>
  );
}
