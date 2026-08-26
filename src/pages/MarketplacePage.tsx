import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AgriculturalBatch } from '../services/demoData';
import { TransparentPricingModal } from '../components/TransparentPricingModal';
import { Search, Filter, ShoppingBag, ShieldCheck, QrCode, DollarSign, Calendar, MapPin, Sparkles } from 'lucide-react';

interface MarketplacePageProps {
  setCurrentTab: (tab: string) => void;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({ setCurrentTab }) => {
  const { batches, placeOrder, setSelectedBatchForQR } = useApp();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [inspectingPricingBatch, setInspectingPricingBatch] = useState<AgriculturalBatch | null>(null);
  const [orderingBatch, setOrderingBatch] = useState<AgriculturalBatch | null>(null);
  
  const [orderQtyKg, setOrderQtyKg] = useState<number>(5);
  const [deliveryOption, setDeliveryOption] = useState<'Home Delivery' | 'City Hub Pickup'>('Home Delivery');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('Salt Lake Sector 5, Kolkata');

  const filteredBatches = batches.filter(b => {
    const matchesSearch = b.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.batchCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesCity = selectedCity === 'All' || b.targetCity.includes(selectedCity);
    return matchesSearch && matchesCategory && matchesCity;
  });

  const handleConfirmOrder = async () => {
    if (!orderingBatch) return;
    try {
      await placeOrder(orderingBatch.id, orderQtyKg, deliveryOption, deliveryAddress);
      setOrderingBatch(null);
      setCurrentTab('customer');
    } catch (err: any) {
      alert(`Order error: ${err.message}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/40 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            Verified Farmer Marketplace
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-mono">
              DIRECT CONSUMER LINK
            </span>
          </h1>
          <p className="text-sm text-slate-300">
            Buy fresh agricultural produce directly from verified farmers with transparent price breakdown and ZK provenance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentTab('customer')}
            className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold text-xs px-4 py-2 rounded-xl hover:bg-emerald-500/20 transition"
          >
            <ShoppingBag className="w-4 h-4" />
            View Active Orders
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl flex flex-col md:flex-row items-center gap-4">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search crop, farmer name, or batch ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-emerald-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="All">All Categories</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Grains">Grains</option>
            <option value="Spices">Spices</option>
          </select>

          {/* Target City */}
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="All">All City Hubs</option>
            <option value="Kolkata">Kolkata Metro</option>
            <option value="Mumbai">Mumbai Metro</option>
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBatches.map(batch => {
          const farmerRealization = Math.round(batch.customerPricePerKg * 0.85);

          return (
            <div
              key={batch.id}
              className="bg-farm-card border border-emerald-900/60 hover:border-emerald-500/40 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between transition group"
            >
              {/* Product Image & Badges */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={batch.imageUrl}
                  alt={batch.productName}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono text-emerald-400 border border-emerald-500/30">
                  {batch.batchCode}
                </div>
                <div className="absolute top-3 right-3 bg-emerald-500 text-black px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {batch.verificationState}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4 flex-1">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition">
                    {batch.productName}
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {batch.farmerName} • {batch.originRegion}
                  </p>
                </div>

                {/* Batch Metrics Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-900/80 p-2 rounded-xl border border-emerald-900/40">
                    <span className="text-slate-400 text-[10px] block">HARVESTED</span>
                    <span className="font-semibold text-slate-200 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      {batch.harvestDate}
                    </span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded-xl border border-emerald-900/40">
                    <span className="text-slate-400 text-[10px] block">AVAILABILITY</span>
                    <span className="font-semibold text-emerald-300">
                      {batch.availableQuantityKg} kg remaining
                    </span>
                  </div>
                </div>

                {/* Transparent Price Card */}
                <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">TRANSPARENT PRICING</span>
                    <span className="text-lg font-extrabold font-mono text-emerald-400">
                      ₹{batch.customerPricePerKg}<span className="text-xs font-normal text-slate-400">/kg</span>
                    </span>
                    <p className="text-[10px] text-emerald-300 font-mono">Farmer receives: ₹{farmerRealization}/kg (85%)</p>
                  </div>
                  <button
                    onClick={() => setInspectingPricingBatch(batch)}
                    className="text-[10px] text-sky-400 hover:underline flex items-center gap-1 font-mono"
                  >
                    <DollarSign className="w-3 h-3" />
                    Breakdown
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSelectedBatchForQR(batch)}
                  className="flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-emerald-900/60 py-2 rounded-xl text-xs font-semibold transition"
                >
                  <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                  QR Provenance
                </button>

                <button
                  onClick={() => setOrderingBatch(batch)}
                  disabled={batch.availableQuantityKg === 0}
                  className="flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black py-2 rounded-xl text-xs font-extrabold transition shadow-lg shadow-emerald-500/20"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Order Fresh
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Transparent Pricing Modal */}
      {inspectingPricingBatch && (
        <TransparentPricingModal
          productName={inspectingPricingBatch.productName}
          customerPricePerKg={inspectingPricingBatch.customerPricePerKg}
          onClose={() => setInspectingPricingBatch(null)}
        />
      )}

      {/* Place Order Modal */}
      {orderingBatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-farm-card border border-emerald-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              Order Produce: {orderingBatch.productName}
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Select Order Quantity (kg):</label>
                <input
                  type="number"
                  min="1"
                  max={orderingBatch.availableQuantityKg}
                  value={orderQtyKg}
                  onChange={(e) => setOrderQtyKg(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Delivery Option:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Home Delivery', 'City Hub Pickup'] as const).map(opt => (
                    <button
                      key={opt}
                      onClick={() => setDeliveryOption(opt)}
                      className={`py-2 rounded-xl border text-xs font-semibold transition ${
                        deliveryOption === opt
                          ? 'bg-emerald-500 text-black border-emerald-400'
                          : 'bg-slate-900 border-emerald-900/60 text-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Delivery Address:</label>
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/30 space-y-1 font-mono text-slate-200">
                <div className="flex justify-between">
                  <span>Unit Price:</span>
                  <span>₹{orderingBatch.customerPricePerKg}/kg</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-400 text-sm pt-1 border-t border-emerald-900/60">
                  <span>Total Escrow Lock:</span>
                  <span>₹{orderingBatch.customerPricePerKg * orderQtyKg}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setOrderingBatch(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2 rounded-xl text-center transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmOrder}
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-2 rounded-xl text-center transition shadow-lg shadow-emerald-500/20"
              >
                Lock Escrow & Pay
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
