import { describe, expect, it } from 'vitest';
import { classifyFourBarGrashof, computePlanarMobility } from '../solvers/mobility';

describe('Planar Mobility Solver (Gruebler / Kutzbach Criterion)', () => {
  it('computes M = 1 for a standard four-bar linkage (n=4, j1=4, j2=0)', () => {
    const res = computePlanarMobility({ links: 4, lowerPairs: 4, higherPairs: 0 });
    expect(res.valid).toBe(true);
    expect(res.mobility).toBe(1);
    expect(res.classification).toBe('Single-DOF Mechanism (Constrained)');
  });

  it('computes M = 1 for Watt/Stephenson six-bar chain (n=6, j1=7, j2=0)', () => {
    const res = computePlanarMobility({ links: 6, lowerPairs: 7, higherPairs: 0 });
    expect(res.valid).toBe(true);
    expect(res.mobility).toBe(1);
  });

  it('computes M = 0 for a triangular truss structure (n=3, j1=3, j2=0)', () => {
    const res = computePlanarMobility({ links: 3, lowerPairs: 3, higherPairs: 0 });
    expect(res.valid).toBe(true);
    expect(res.mobility).toBe(0);
    expect(res.classification).toBe('Locked Structure (Truss)');
  });

  it('accounts for higher pairs and redundant roller DOF (cam-roller follower: n=4, j1=3, j2=1, Fr=1)', () => {
    const res = computePlanarMobility({ links: 4, lowerPairs: 3, higherPairs: 1, redundantDof: 1 });
    expect(res.valid).toBe(true);
    expect(res.mobility).toBe(1);
    expect(res.warnings.length).toBeGreaterThan(0);
  });

  it('flags invalid negative or insufficient links', () => {
    const res = computePlanarMobility({ links: 1, lowerPairs: 1, higherPairs: 0 });
    expect(res.valid).toBe(false);
    expect(res.classification).toBe('Invalid Input');
  });
});

describe('Four-Bar Grashof Classifier', () => {
  it('classifies Crank-Rocker when shortest link is adjacent to ground and s+l < p+q', () => {
    // [ground=100, crank=40, coupler=90, rocker=80] -> s=40, l=100, s+l=140 < 170
    const res = classifyFourBarGrashof([100, 40, 90, 80], 0);
    expect(res.valid).toBe(true);
    expect(res.isGrashof).toBe(true);
    expect(res.isChangePoint).toBe(false);
    expect(res.mechanismType).toBe('Crank-Rocker');
  });

  it('classifies Double-Crank (Drag-Link) when shortest link is fixed as ground', () => {
    const res = classifyFourBarGrashof([40, 100, 90, 80], 0);
    expect(res.valid).toBe(true);
    expect(res.mechanismType).toBe('Double-Crank (Drag-Link)');
  });

  it('classifies Grashof Double-Rocker when shortest link is coupler opposite ground', () => {
    const res = classifyFourBarGrashof([100, 80, 40, 90], 0);
    expect(res.valid).toBe(true);
    expect(res.mechanismType).toBe('Grashof Double-Rocker (Full-Rotating Coupler)');
  });

  it('detects Change-Point parallelogram configuration (s+l = p+q)', () => {
    const res = classifyFourBarGrashof([100, 50, 100, 50], 0);
    expect(res.valid).toBe(true);
    expect(res.isGrashof).toBe(true);
    expect(res.isChangePoint).toBe(true);
    expect(res.warnings.some((w) => w.includes('Change-point'))).toBe(true);
  });

  it('detects Non-Grashof Triple-Rocker when s+l > p+q', () => {
    // s=50, l=110 (sum 160) vs p=60, q=70 (sum 130)
    const res = classifyFourBarGrashof([110, 50, 60, 70], 0);
    expect(res.valid).toBe(true);
    expect(res.isGrashof).toBe(false);
    expect(res.mechanismType).toBe('Triple-Rocker');
  });

  it('warns and rejects impossible loop closure where longest >= sum of remaining links', () => {
    const res = classifyFourBarGrashof([250, 40, 60, 80], 0);
    expect(res.valid).toBe(false);
    expect(res.warnings.some((w) => w.includes('Assembly impossible'))).toBe(true);
  });
});
