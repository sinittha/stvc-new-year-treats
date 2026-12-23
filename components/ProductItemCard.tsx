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
    <div className="flex items-center justify-between bg-white p-3 rounded-2xl shadow-sm border border-red-100">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-2xl border border-amber-100 shrink-0">
          {product.emoji}
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-sm">{product.name}</h3>
          <p className="text-red-700 font-bold text-sm">฿ {product.price}.-</p>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-red-50 px-2 py-1.5 rounded-full border border-red-100">
        <button
          type="button"
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          aria-label={`ลดจำนวน ${product.name}`}
          className="w-7 h-7 rounded-full bg-white text-red-700 font-bold flex items-center justify-center shadow-sm active:scale-95 transition"
        >
          -
        </button>
        <input
          type="number"
          value={quantity}
          onChange={(e) => onUpdateQuantity(product.id, Number(e.target.value))}
          className="w-8 text-center font-bold text-gray-800 bg-transparent text-sm focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button
          type="button"
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          aria-label={`เพิ่มจำนวน ${product.name}`}
          className="w-7 h-7 rounded-full bg-white text-red-700 font-bold flex items-center justify-center shadow-sm active:scale-95 transition"
        >
          +
        </button>
      </div>
    </div>
  );
}
