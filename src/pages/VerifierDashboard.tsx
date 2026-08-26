import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ZKProver, ZKProofResult } from '../midnight/zkProver';
import { ShieldCheck, Award, CheckCircle2, XCircle, Sparkles, Lock } from 'lucide-react';

export const VerifierDashboard: React.FC = () => {
  const { batches, verifyFarmerAndBatch } = useApp();

  const [claimType, setClaimType] = useState<string>('GlobalGAP Certified Organic');
  const [certNumber, setCertNumber] = useState<string>('ORG-2026-9921');
  const [verifierNote, setVerifierNote] = useState<string>('Soil inspection & residue testing passed zero-chemical threshold.');
  const [generatedProof, setGeneratedProof] = useState<ZKProofResult | null>(null);

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const proof = await ZKProver.generateCertificateZKProof(claimType, certNumber, 'GlobalGAP Accreditation Body');
      setGeneratedProof(proof);
      await verifyFarmerAndBatch('BATCH-101', verifierNote);
    } catch (err: any) {
      alert(`Verification error: ${err.message}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/40 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            Verification Authority Center
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-mono">
              ZK CERTIFICATE ISSUER
            </span>
          </h1>
          <p className="text-sm text-slate-300">
            Issue privacy-preserving zero-knowledge agricultural certificates without revealing private document numbers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Issue Certificate Form */}
        <div className="lg:col-span-6 bg-farm-card border border-emerald-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-emerald-900/60 pb-3">
            <Award className="w-5 h-5 text-emerald-400" />
            Issue ZK Organic / Quality Certificate
          </h3>

          <form onSubmit={handleIssueCertificate} className="space-y-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Select Claim Type:</label>
              <select
                value={claimType}
                onChange={(e) => setClaimType(e.target.value)}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
              >
                <option value="GlobalGAP Certified Organic">GlobalGAP Certified Organic</option>
                <option value="GI Tagged Geographical Origin">GI Tagged Geographical Origin</option>
                <option value="Pesticide Residue Free">Pesticide Residue Free</option>
                <option value="Soil Health Grade A">Soil Health Grade A</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Private Certificate Registration No. (Shielded):</label>
              <input
                type="text"
                required
                value={certNumber}
                onChange={(e) => setCertNumber(e.target.value)}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Verifier Assessment Rationale:</label>
              <textarea
                rows={2}
                value={verifierNote}
                onChange={(e) => setVerifierNote(e.target.value)}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/30 text-xs text-slate-300">
              🛡️ <strong>Midnight Selective Disclosure:</strong> The certificate registration number will be hashed into a zero-knowledge witness commitment. Consumers see <strong className="text-emerald-300">"Certification Verified ✓"</strong> without seeing the private cert number.
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-2.5 rounded-xl text-center transition shadow-lg shadow-emerald-500/20"
            >
              Mint ZK Certificate Commitment
            </button>
          </form>
        </div>

        {/* Issued Proof Result Display */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-farm-card border border-emerald-900/60 p-6 rounded-2xl shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base">Active Verification Claims</h3>

            {generatedProof ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-4 rounded-xl space-y-2 text-xs font-mono">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  ZK Proof Commitment Minted Successfully!
                </div>
                <p className="text-slate-300">Claim Type: {generatedProof.publicInputs.claimType}</p>
                <p className="text-slate-300">Issuer: {generatedProof.publicInputs.issuer}</p>
                <div className="bg-slate-950 p-2 rounded border border-emerald-900 text-[10px] text-slate-400 break-all">
                  Proof Hash: {generatedProof.proofHash}
                </div>
                <div className="bg-slate-950 p-2 rounded border border-emerald-900 text-[10px] text-slate-400 break-all">
                  Commitment: {generatedProof.commitment}
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/80 p-6 rounded-xl text-center border border-emerald-900/40 space-y-2">
                <Lock className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-xs text-slate-400">Mint a new ZK proof to view cryptographic commitment parameters.</p>
              </div>
            )}

            <div className="pt-2 text-xs space-y-2">
              <span className="text-slate-400 block font-mono text-[10px]">PENDING BATCH VERIFICATION QUEUE</span>
              {batches.map(b => (
                <div key={b.id} className="bg-slate-900 p-3 rounded-xl border border-emerald-900/40 flex items-center justify-between">
                  <div>
                    <span className="font-mono font-bold text-emerald-400">{b.batchCode}</span>
                    <p className="text-white font-bold">{b.productName}</p>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full text-[10px]">
                    {b.verificationState}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
