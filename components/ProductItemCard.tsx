import React from 'react';
import { Product } from '@/types/order';

interface ProductItemCardProps {
  product: Product;
  quantity: number;
  onUpdateQuantity: (id: string, newQty: number) => void;
}

const PRODUCT_META: Record<string, { desc: string; bg: string }> = {
  'milk-cake': { desc: 'เนื้อนุ่มละมุน หอมนมสดแท้', bg: '#fef3c7' },
  'jam-cake': { desc: 'สอดไส้แยมสตรอว์เบอร์รี', bg: '#ffe4e6' },
  'cream-cake': { desc: 'วิปครีมสดเนียนนุ่มพิเศษ', bg: '#fef9c3' },
  'cornflake-cookie': { desc: 'เนยสดกรุบกรอบผสมคอนเฟลก', bg: '#ffedd5' },
  'grains': { desc: 'ธัญพืชอบกรอบ 8 ชนิด', bg: '#dcfce7' },
};

export default function ProductItemCard({
  product,
  quantity,
  onUpdateQuantity,
}: ProductItemCardProps) {
  const meta = PRODUCT_META[product.id] || { desc: 'เบเกอรี่โฮมเมด', bg: '#fffbeb' };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        padding: '10px 12px',
        borderRadius: '16px',
        boxShadow: '0 2px 6px rgba(153, 27, 27, 0.06)',
        border: quantity > 0 ? '1.5px solid #b91c1c' : '1px solid #fee2e2',
        gap: '8px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: meta.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '26px',
            flexShrink: 0,
          }}
        >
          {product.emoji}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, color: '#111827', fontSize: '14px' }}>
            {product.name}
          </div>
          <div style={{ fontSize: '10px', color: '#6b7280', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {meta.desc}
          </div>
          <div style={{ color: '#b91c1c', fontWeight: 800, fontSize: '13px', marginTop: '1px' }}>
            ฿ {product.price}.-
          </div>
        </div>
      </div>

      {/* ช่องกรอกจำนวนและปุ่ม +/- */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          backgroundColor: '#fef2f2',
          padding: '4px 6px',
          borderRadius: '999px',
          border: '1px solid #fecaca',
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            color: '#b91c1c',
            fontWeight: 800,
            border: 'none',
            cursor: 'pointer',
          }}
        >
          -
        </button>
        <input
          type="number"
          value={quantity}
          onChange={(e) => onUpdateQuantity(product.id, Number(e.target.value))}
          style={{
            width: '28px',
            textAlign: 'center',
            fontWeight: 700,
            fontSize: '13px',
            border: 'none',
            background: 'transparent',
            color: '#111827',
          }}
        />
        <button
          type="button"
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            color: '#b91c1c',
            fontWeight: 800,
            border: 'none',
            cursor: 'pointer',
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}
