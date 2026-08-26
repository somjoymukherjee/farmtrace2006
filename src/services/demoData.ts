// FarmTrace Demo Data Repository
// Pre-populated with realistic agricultural batches, farmers, logistics events, and ZK verifications

export interface FarmerProfile {
  id: string;
  name: string;
  location: string;
  farmSizeAcres: number;
  reputationScore: number;
  verificationStatus: 'Unverified' | 'Identity Verified' | 'Farm Verified' | 'Certification Verified';
  certifications: string[];
  totalBatchesCreated: number;
  totalVolumeSoldKg: number;
  grossEarningsINR: number;
}

export interface AgriculturalBatch {
  id: string;
  batchCode: string; // e.g. FT-2026-00124
  farmerId: string;
  farmerName: string;
  productName: string;
  category: 'Vegetables' | 'Fruits' | 'Grains' | 'Spices';
  harvestDate: string;
  totalQuantityKg: number;
  availableQuantityKg: number;
  customerPricePerKg: number;
  originRegion: string;
  targetCity: string;
  freshnessStatus: 'Ultra Fresh' | 'Optimal' | 'High Spoilage Risk';
  verificationState: 'Registered' | 'Origin Verified' | 'Quality Verified' | 'Supply Chain Verified';
  lifecycleState: 'REGISTERED' | 'VERIFIED' | 'LISTED' | 'ORDERED' | 'COLLECTED' | 'IN_TRANSIT' | 'CITY_HUB' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'COMPLETED';
  imageUrl: string;
  zkProofHash: string;
  qrHash: string;
  hasDiscrepancy: boolean;
  discrepancyDetails?: {
    expectedKg: number;
    receivedKg: number;
    location: string;
  };
}

export interface CustomerOrder {
  id: string;
  orderCode: string;
  batchId: string;
  productName: string;
  farmerName: string;
  quantityKg: number;
  unitPriceINR: number;
  totalPaidINR: number;
  farmerEarningsINR: number;
  logisticsFeeINR: number;
  protocolFeeINR: number;
  deliveryOption: 'City Hub Pickup' | 'Home Delivery';
  deliveryAddress: string;
  orderDate: string;
  status: 'ORDERED' | 'IN_TRANSIT' | 'CITY_HUB' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'DISPUTED';
  trackingTimeline: {
    stage: string;
    timestamp: string;
    completed: boolean;
    location: string;
  }[];
}

export const INITIAL_FARMERS: FarmerProfile[] = [
  {
    id: 'FARMER-001',
    name: 'Rajesh Kumar',
    location: 'Nadia, West Bengal',
    farmSizeAcres: 4.5,
    reputationScore: 98,
    verificationStatus: 'Certification Verified',
    certifications: ['GlobalGAP Certified Organic', 'Soil Association Standard'],
    totalBatchesCreated: 24,
    totalVolumeSoldKg: 8400,
    grossEarningsINR: 285600
  },
  {
    id: 'FARMER-002',
    name: 'Ananya Das',
    location: 'Hooghly, West Bengal',
    farmSizeAcres: 6.2,
    reputationScore: 95,
    verificationStatus: 'Farm Verified',
    certifications: ['State Agricultural Board Verified'],
    totalBatchesCreated: 18,
    totalVolumeSoldKg: 6200,
    grossEarningsINR: 223200
  },
  {
    id: 'FARMER-003',
    name: 'Suman Mondal',
    location: 'Ratnagiri, Maharashtra',
    farmSizeAcres: 8.0,
    reputationScore: 99,
    verificationStatus: 'Certification Verified',
    certifications: ['GI Tagged Alphonso Mango Producer', 'Export Grade Certified'],
    totalBatchesCreated: 31,
    totalVolumeSoldKg: 12500,
    grossEarningsINR: 1125000
  },
  {
    id: 'FARMER-004',
    name: 'Priya Roy',
    location: 'Burdwan, West Bengal',
    farmSizeAcres: 5.0,
    reputationScore: 94,
    verificationStatus: 'Identity Verified',
    certifications: ['Natural Farming Protocol'],
    totalBatchesCreated: 12,
    totalVolumeSoldKg: 4100,
    grossEarningsINR: 143500
  }
];

export const INITIAL_BATCHES: AgriculturalBatch[] = [
  {
    id: 'BATCH-101',
    batchCode: 'FT-2026-00124',
    farmerId: 'FARMER-001',
    farmerName: 'Rajesh Kumar',
    productName: 'Fresh Vine Tomatoes',
    category: 'Vegetables',
    harvestDate: '2026-08-24',
    totalQuantityKg: 500,
    availableQuantityKg: 320,
    customerPricePerKg: 40,
    originRegion: 'Nadia, West Bengal',
    targetCity: 'Kolkata Metro',
    freshnessStatus: 'Optimal',
    verificationState: 'Supply Chain Verified',
    lifecycleState: 'IN_TRANSIT',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
    zkProofHash: '0x8f2a91b4e3c79901ad4481bc20199e71a003f92e88a01129bca',
    qrHash: '0x9921a8f_FT-2026-00124',
    hasDiscrepancy: true,
    discrepancyDetails: {
      expectedKg: 500,
      receivedKg: 470,
      location: 'Kolkata City Distribution Hub'
    }
  },
  {
    id: 'BATCH-102',
    batchCode: 'FT-2026-00125',
    farmerId: 'FARMER-003',
    farmerName: 'Suman Mondal',
    productName: 'Organic Alphonso Mangoes',
    category: 'Fruits',
    harvestDate: '2026-08-25',
    totalQuantityKg: 350,
    availableQuantityKg: 280,
    customerPricePerKg: 180,
    originRegion: 'Ratnagiri, Maharashtra',
    targetCity: 'Mumbai & Kolkata Metro',
    freshnessStatus: 'Ultra Fresh',
    verificationState: 'Quality Verified',
    lifecycleState: 'LISTED',
    imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&auto=format&fit=crop&q=80',
    zkProofHash: '0x33108ab4f901bc33ef92810a902199e71a003f92e88a01129bca',
    qrHash: '0x8891c2d_FT-2026-00125',
    hasDiscrepancy: false
  },
  {
    id: 'BATCH-103',
    batchCode: 'FT-2026-00126',
    farmerId: 'FARMER-002',
    farmerName: 'Ananya Das',
    productName: 'Aromatic Gobindobhog Rice',
    category: 'Grains',
    harvestDate: '2026-08-20',
    totalQuantityKg: 1200,
    availableQuantityKg: 950,
    customerPricePerKg: 95,
    originRegion: 'Hooghly, West Bengal',
    targetCity: 'Kolkata Metro',
    freshnessStatus: 'Optimal',
    verificationState: 'Supply Chain Verified',
    lifecycleState: 'LISTED',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=80',
    zkProofHash: '0x1177bba4f901bc33ef92810a902199e71a003f92e88a01129bca',
    qrHash: '0x7761d4a_FT-2026-00126',
    hasDiscrepancy: false
  },
  {
    id: 'BATCH-104',
    batchCode: 'FT-2026-00127',
    farmerId: 'FARMER-004',
    farmerName: 'Priya Roy',
    productName: 'Fresh Baby Potatoes',
    category: 'Vegetables',
    harvestDate: '2026-08-22',
    totalQuantityKg: 800,
    availableQuantityKg: 150,
    customerPricePerKg: 32,
    originRegion: 'Burdwan, West Bengal',
    targetCity: 'Kolkata Metro',
    freshnessStatus: 'High Spoilage Risk',
    verificationState: 'Origin Verified',
    lifecycleState: 'LISTED',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&auto=format&fit=crop&q=80',
    zkProofHash: '0x4499cca4f901bc33ef92810a902199e71a003f92e88a01129bca',
    qrHash: '0x1192e44_FT-2026-00127',
    hasDiscrepancy: false
  },
  {
    id: 'BATCH-105',
    batchCode: 'FT-2026-00128',
    farmerId: 'FARMER-001',
    farmerName: 'Rajesh Kumar',
    productName: 'First Flush Darjeeling Green Tea',
    category: 'Spices',
    harvestDate: '2026-08-23',
    totalQuantityKg: 150,
    availableQuantityKg: 120,
    customerPricePerKg: 450,
    originRegion: 'Darjeeling, West Bengal',
    targetCity: 'Kolkata & Mumbai Metro',
    freshnessStatus: 'Ultra Fresh',
    verificationState: 'Quality Verified',
    lifecycleState: 'LISTED',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80',
    zkProofHash: '0x5500dda4f901bc33ef92810a902199e71a003f92e88a01129bca',
    qrHash: '0x3381a11_FT-2026-00128',
    hasDiscrepancy: false
  }
];

export const INITIAL_ORDERS: CustomerOrder[] = [
  {
    id: 'ORD-9001',
    orderCode: 'FT-ORD-9001',
    batchId: 'BATCH-101',
    productName: 'Fresh Vine Tomatoes',
    farmerName: 'Rajesh Kumar',
    quantityKg: 5,
    unitPriceINR: 40,
    totalPaidINR: 200,
    farmerEarningsINR: 170, // 85%
    logisticsFeeINR: 20,    // 10%
    protocolFeeINR: 10,     // 5%
    deliveryOption: 'Home Delivery',
    deliveryAddress: 'Salt Lake Sector 5, Kolkata',
    orderDate: '2026-08-26 14:30',
    status: 'IN_TRANSIT',
    trackingTimeline: [
      { stage: 'Order Confirmed & Escrow Locked', timestamp: '14:30', completed: true, location: 'Midnight Ledger Escrow' },
      { stage: 'Harvest & Batch Dispatch', timestamp: '15:15', completed: true, location: 'Nadia Collection Hub' },
      { stage: 'City Hub Custody Received', timestamp: '18:00', completed: true, location: 'Kolkata Hub (Discrepancy Logged)' },
      { stage: 'Out for Local Delivery', timestamp: 'Pending', completed: false, location: 'Salt Lake Metro Route' },
      { stage: 'Customer Delivered & Provenance Verified', timestamp: 'Pending', completed: false, location: 'Destination' }
    ]
  }
];
