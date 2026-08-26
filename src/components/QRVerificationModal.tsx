import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { AgriculturalBatch } from '../services/demoData';
import { X, ShieldCheck, QrCode, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';

interface QRVerificationModalProps {
  batch: AgriculturalBatch;
  onClose: () => void;
}

export const QRVerificationModal: React.FC<QRVerificationModalProps> = ({ batch, onClose }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    const payload = JSON.stringify({
      protocol: 'FarmTrace-Midnight-v1',
      batchCode: batch.batchCode,
      product: batch.productName,
      harvest: batch.harvestDate,
      origin: batch.originRegion,
      zkProof: batch.zkProofHash
    });

    QRCode.toDataURL(payload, { width: 220, margin: 1, color: { dark: '#059669', light: '#0B130E' } })
      .then(url => setQrDataUrl(url))
      .catch(err => console.error('QR generation error:', err));
  }, [batch]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-farm-card border border-emerald-500/50 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 p-1.5 rounded-lg transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b border-emerald-900/60 pb-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              FarmTrace Provenance Verification
            </h3>
            <p className="text-xs font-mono text-emerald-400">Batch Code: {batch.batchCode}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center mb-5">
          {/* QR Code Container */}
          <div className="flex flex-col items-center justify-center bg-farm-dark p-3 rounded-xl border border-emerald-900/60">
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="Batch QR Code" className="w-44 h-44 rounded-lg shadow-md" />
            ) : (
              <div className="w-44 h-44 flex items-center justify-center text-xs text-slate-400">Generating QR...</div>
            )}
            <span className="text-[10px] font-mono text-slate-400 mt-2">Scan to verify on Midnight</span>
          </div>

          {/* Batch Details */}
          <div className="space-y-2 text-xs">
            <div className="bg-slate-900/80 p-2.5 rounded-xl border border-emerald-900/40">
              <span className="text-slate-400 block text-[10px]">PRODUCT & ORIGIN</span>
              <p className="font-bold text-slate-100">{batch.productName}</p>
              <p className="text-slate-300">{batch.originRegion}</p>
            </div>

            <div className="bg-slate-900/80 p-2.5 rounded-xl border border-emerald-900/40">
              <span className="text-slate-400 block text-[10px]">HARVEST & FRESHNESS</span>
              <p className="font-bold text-emerald-300">{batch.harvestDate}</p>
              <p className="text-slate-300">{batch.freshnessStatus}</p>
            </div>

            <div className="bg-slate-900/80 p-2.5 rounded-xl border border-emerald-900/40">
              <span className="text-slate-400 block text-[10px]">LOGISTICS CUSTODY STATE</span>
              <p className="font-bold text-sky-400 flex items-center gap-1">
                {batch.lifecycleState}
                {batch.hasDiscrepancy && <AlertTriangle className="w-3.5 h-3.5 text-red-400" />}
              </p>
            </div>
          </div>
        </div>

        {/* ZK Selective Disclosure Banner */}
        <div className="bg-emerald-950/60 border border-emerald-500/40 p-3 rounded-xl mb-4 text-xs">
          <div className="flex items-center gap-2 mb-1 text-emerald-400 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Zero-Knowledge Proof Status: VERIFIED ✓</span>
          </div>
          <p className="text-[11px] text-slate-300">
            Verified without revealing unnecessary private farmer phone, exact identity, or private contact info.
          </p>
          <div className="mt-2 font-mono text-[10px] text-slate-400 truncate bg-slate-950 p-1.5 rounded border border-emerald-950">
            ZK Commitment: {batch.zkProofHash}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2 rounded-xl text-center transition"
        >
          Close Inspector
        </button>

      </div>
    </div>
  );
};
