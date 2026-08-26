import { describe, it, expect } from 'vitest';
import { CompactContractBindings } from '../src/midnight/compactBindings';
import { ZKProver } from '../src/midnight/zkProver';

describe('FarmTrace Compact Contracts & ZK Prover', () => {
  const bindings = CompactContractBindings.getInstance();

  it('should generate valid ZK identity proof for farmer', async () => {
    const proof = await ZKProver.generateFarmerIdentityProof('Rajesh Kumar', 'ID-99281-W');
    expect(proof.proofHash).toBeDefined();
    expect(proof.commitment).toBeDefined();
    expect(proof.publicInputs.isVerified).toBe(true);

    const isValid = await ZKProver.verifyZKProof(proof);
    expect(isValid).toBe(true);
  });

  it('should create agricultural batch record on ledger bindings', async () => {
    const record = await bindings.createBatchOnLedger(
      'FT-2026-TEST-01',
      '0x9921_farmer_hash',
      'Organic Tomatoes',
      'Vegetables',
      500,
      '2026-08-24',
      'Nadia, West Bengal'
    );

    expect(record.batchId).toBe('FT-2026-TEST-01');
    expect(record.state).toBe('REGISTERED');
    expect(record.quantityKg).toBe(500);
  });

  it('should transition batch state monotonically', async () => {
    const record = await bindings.transitionBatchState('FT-2026-TEST-01', 'VERIFIED');
    expect(record.state).toBe('VERIFIED');
  });

  it('should detect weight discrepancy during custody transfer', async () => {
    const custody = await bindings.recordCustodyTransfer(
      'FT-2026-TEST-01',
      'City Hub',
      500,
      470,
      'Kolkata Hub'
    );

    expect(custody.hasDiscrepancy).toBe(true);
    expect(custody.expectedQtyKg).toBe(500);
    expect(custody.actualReceivedQtyKg).toBe(470);
  });

  it('should verify zero discrepancy when weights match exactly', async () => {
    const custody = await bindings.recordCustodyTransfer(
      'FT-2026-TEST-02',
      'Collection Hub',
      350,
      350,
      'Ratnagiri Hub'
    );

    expect(custody.hasDiscrepancy).toBe(false);
    expect(custody.actualReceivedQtyKg).toBe(350);
  });
});
