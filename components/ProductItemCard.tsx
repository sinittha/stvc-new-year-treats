import React from 'react';
import { Product } from '@/types/order';

interface ProductItemCardProps {
  product: Product;
  quantity: number;
  onUpdateQuantity: (id: string, newQty: number) => void;
}

export default function ProductItemCard({
  product,
  quantity,
  onUpdateQuantity,
}: ProductItemCardProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        padding: '10px 14px',
        borderRadius: '18px',
        boxShadow: '0 2px 8px rgba(153, 27, 27, 0.08)',
        border: '1px solid #fee2e2',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '14px',
            backgroundColor: '#fffbeb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            border: '1px solid #fef3c7',
            flexShrink: 0,
          }}
        >
          {product.emoji}
        </div>
        <div>
          <h3 style={{ fontWeight: 700, color: '#1f2937', fontSize: '15px', margin: 0 }}>
            {product.name}
          </h3>
          <p style={{ color: '#b91c1c', fontWeight: 700, fontSize: '14px', margin: '2px 0 0' }}>
            ฿ {product.price}.-
          </p>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: '#fef2f2',
          padding: '5px 10px',
          borderRadius: '999px',
          border: '1px solid #fecaca',
        }}
      >
        <button
          type="button"
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          style={{
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            color: '#b91c1c',
            fontWeight: 800,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          -
        </button>
        <span
          style={{
            minWidth: '22px',
            textAlign: 'center',
            fontWeight: 700,
            color: '#1f2937',
            fontSize: '15px',
          }}
        >
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          style={{
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            color: '#b91c1c',
            fontWeight: 800,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}
