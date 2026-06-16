import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

const PaymentQR = ({ amountVND, orderId }) => {
  const BANK_ID = "MB";
  const ACCOUNT_NO = "0822125956";
  const ACCOUNT_NAME = "Dang Tuan Minh";

  const description = `THANHTOAN DH${orderId}`;
  const qrUrl = `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact2.png?amount=${amountVND}&addInfo=${description}&accountName=${encodeURIComponent(
    ACCOUNT_NAME
  )}`;

  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(ACCOUNT_NO);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 max-w-sm mx-auto text-center">
      <h3 className="text-lg font-bold text-gray-800 mb-2">
        Quét mã để thanh toán
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        Mở App Ngân hàng hoặc Ví điện tử
      </p>

      <div className="bg-white p-2 rounded-lg border border-gray-200 inline-block mb-4 relative group">
        <img
          src={qrUrl}
          alt="VietQR Payment"
          className="w-48 h-48 object-contain mix-blend-multiply"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50 -z-10">
          <span className="text-xs text-gray-400">Loading QR...</span>
        </div>
      </div>

      <div className="space-y-3 text-left bg-gray-50 p-4 rounded-lg">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Ngân hàng:</span>
          <span className="font-bold text-blue-700">{BANK_ID}</span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Số tài khoản:</span>
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-800">{ACCOUNT_NO}</span>
            <button
              onClick={handleCopy}
              className="text-gray-400 hover:text-green-600 transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Số tiền:</span>
          <span className="font-bold text-red-600 text-lg">
            {amountVND.toLocaleString("vi-VN")} đ
          </span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Nội dung:</span>
          <span className="font-mono bg-yellow-100 px-2 py-0.5 rounded text-yellow-800 font-bold text-xs">
            {description}
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-4 italic">
        *Thông tin chuyển khoản đã được tích hợp sẵn trong mã QR.
      </p>
    </div>
  );
};

export default PaymentQR;
