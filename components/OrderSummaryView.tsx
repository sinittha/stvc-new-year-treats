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
    <div className="p-4 space-y-4">
      <div className="bg-red-800 text-white py-2.5 px-4 rounded-xl flex items-center justify-between shadow-sm">
        <button
          type="button"
          onClick={onBack}
          className="text-xs bg-red-900/80 px-2.5 py-1 rounded-lg hover:bg-red-950"
        >
          ← แก้ไข
        </button>
        <span className="font-bold text-sm">📋 สรุปยอดคำสั่งซื้อ</span>
        <span className="w-10"></span>
      </div>

      <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100 space-y-2.5">
        {selectedItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">{item.emoji}</span>
              <span className="text-gray-700 font-medium">{item.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-xs">จำนวน {quantities[item.id]} ชิ้น</span>
              <span className="font-bold text-gray-800 w-16 text-right">
                {item.price * quantities[item.id]} บาท
              </span>
            </div>
          </div>
        ))}

        {deliveryMethod === 'delivery' && (
          <div className="flex justify-between text-xs text-gray-600 pt-2 border-t border-dashed">
            <span>🚚 ค่าจัดส่ง</span>
            <span className="font-semibold">+50 บาท</span>
          </div>
        )}

        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
          <span className="font-bold text-gray-800 text-sm">ยอดรวมสินค้า</span>
          <span className="font-extrabold text-red-700 text-lg">{subtotal} บาท</span>
        </div>
      </div>

      <div className="bg-red-50/90 rounded-2xl p-3.5 border border-red-100 space-y-2">
        <div className="font-bold text-red-900 text-sm flex items-center gap-1.5">
          <span>🎁</span> เงื่อนไขส่วนลด
        </div>

        <div className={`flex justify-between text-xs ${hasQtyDiscount ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>
          <span>{hasQtyDiscount ? '✅' : '⬜'} สั่งครบ 3 ชิ้น ลด 10%</span>
          <span className={hasQtyDiscount ? 'text-red-600 font-bold' : ''}>
            {hasQtyDiscount ? `-${qtyDiscount} บาท` : '0 บาท'}
          </span>
        </div>

        <div className={`flex justify-between text-xs ${hasAmountDiscount ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>
          <span>{hasAmountDiscount ? '✅' : '⬜'} ยอดสั่งซื้อเกิน 300 บาท ลดเพิ่ม 50 บาท</span>
          <span className={hasAmountDiscount ? 'text-red-600 font-bold' : ''}>
            {hasAmountDiscount ? `-${amountDiscount} บาท` : '0 บาท'}
          </span>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-red-200/70 text-sm font-bold">
          <span className="text-gray-800">รวมส่วนลดทั้งหมด</span>
          <span className="text-red-700">-{totalDiscount} บาท</span>
        </div>
      </div>

      <div className="bg-amber-100/90 border border-amber-200 rounded-2xl p-3.5 text-center shadow-sm">
        <p className="text-xs font-bold text-amber-900">🪙 ยอดสุทธิหลังหักส่วนลด</p>
        <p className="text-3xl font-extrabold text-red-700 mt-0.5">{netTotal} บาท</p>
      </div>

      <div className="space-y-2">
        <div className="bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 flex justify-between items-center text-xs">
          <span className="text-gray-700 font-medium">💳 ยอดมัดจำ (ชำระทันที 50%)</span>
          <span className="font-bold text-gray-900 text-sm">{depositAmount} บาท</span>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 flex justify-between items-center text-xs">
          <span className="text-red-900 font-medium flex items-center gap-1.5">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-red-700 text-white text-[10px]">
              ✓
            </span>
            ยอดคงเหลือ (ชำระวันรับสินค้า)
          </span>
          <span className="font-bold text-red-700 text-sm">{remainingAmount} บาท</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onConfirm}
        className="w-full bg-red-800 hover:bg-red-900 text-white font-bold py-3.5 rounded-full shadow-md active:scale-98 transition text-sm"
      >
        💳 ยืนยันคำสั่งซื้อ &gt;
      </button>
    </div>
  );
}
