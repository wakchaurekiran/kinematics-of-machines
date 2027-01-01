# SIMULATION_VALIDATION.md — Deterministic Kinematic Solver Verification Log

**Policy:** All mathematical solvers reside in `src/solvers/` (pure TypeScript, independent of React/Canvas UI) and must pass automated Vitest verification against closed-form analytical solutions before moving from `PLANNED` to `VERIFIED`.

## Phase 1 Foundation Solver Benchmarks
| Solver Module | Function / Model | Analytical Benchmark | Status |
|---|---|---|---|
| `src/solvers/mobility.ts` | `computePlanarMobility`, `classifyGrashof` | Standard 4-bar ($n=4, j_1=4 \Rightarrow M=1$), Watt/Stephenson 6-bar ($n=6, j_1=7 \Rightarrow M=1$), truss ($n=3, j_1=3 \Rightarrow M=0$), coincident joint validation, Grashof $s+l \le p+q$ cases | **PHASE 1 ACTIVE** |

## Phase 2 Unit I Solver Benchmarks (Active & Verified)
| Solver Module | Function / Model | Analytical Benchmark | Status |
|---|---|---|---|
| `src/solvers/unit1Solvers.ts` | `computeSpatialMobility`, `solveFourBarKinematics`, `solveSliderCrank`, `solveQuickReturn`, `solveScotchYoke`, `solvePantograph`, `solveToggleMechanism`, `solveRoboticArm`, `checkTriangleAssemblyFeasibility`, `solveOffsetSliderCrankGrashof`, `solveWhitworthQuickReturn`, `solveEllipticalTrammel`, `solveOldhamCoupling`, `solveGenevaMechanism`, `solveAckermannSteering`, `solvePlanarParallelRobot` | Spatial 6R/SCARA DOF; right-triangle 4-bar loop closure; slider-crank TDC/BDC/90° velocity; Sadhu Singh Ex. 1.16 ($Q=2.0$) & Whitworth Slide 78 ($Q=2.735$); Scotch Yoke $r\omega$; Pantograph collinearity; Toggle $\text{MA}=1/(2\tan\alpha)$; 2R $\det(J)$; Elliptical Trammel $(x/a)^2+(y/b)^2=1$; Oldham 1:1 Thales orbit; 6-slot Geneva dwell 66.7%; Ackermann $\cot\delta_o-\cot\delta_i=W/L$; 3-RRR Type I/II singularities | **VERIFIED (Vitest 18/18 Unit I, 50/50 Total)** |

## Phase 3 Unit II Solver Benchmarks (Active & Verified)
| Solver Module | Function / Model | Analytical Benchmark | Status |
|---|---|---|---|
| `src/solvers/unit2Solvers.ts` | `solveFourBarFullKinematics`, `solveFourBarInstantCentres`, `solveCoriolisSystem`, `solveKleinsConstruction` | Loop acceleration closure residual $< 10^{-6}\text{ mm/s}^2$; finite-difference $\alpha_3,\alpha_4$ agreement; Kennedy $I_{24}$ vs vector-loop $\omega_4$; Coriolis $2v_{\text{rel}}\omega$; Klein's Construction $a_B,\alpha_{AB}$ vs analytical Sadhu Singh Ex. 3.14 ($< 10^{-4}$) | **VERIFIED (Vitest 27/27)** |

## Phase 4 Unit III Synthesis Solver Benchmarks (Active & Verified)
| Solver Module | Function / Model | Analytical Benchmark | Status |
|---|---|---|---|
| `src/solvers/unit3Solvers.ts` | `computeChebyshevNodes`, `solveFreudenstein3Point`, `solveTwoPositionBodyGuidance`, `solveThreePositionBodyGuidance`, `synthesizeQuickReturnFromRatio`, `optimizeFourBarPath` | Exact symmetric Chebyshev $[0,10]$ nodes; Freudenstein matrix residuals $<10^{-10}$; 2-position equidistance & 3-position circumcentre radii exact agreement; Quick-return $Q=2.0$ ratio; Constrained optimizer RMSE improvement with $\gamma_{\min} \ge 35^\circ$ | **VERIFIED (Vitest 33/33)** |

## Phase 5 Unit IV Cam & Follower Solver Benchmarks (Active & Verified)
| Solver Module | Function / Model | Analytical Benchmark | Status |
|---|---|---|---|
| `src/solvers/unit4Solvers.ts` | `evalMotionLawNormalized`, `generateSvajProgram`, `generateCamProfile`, `evaluateFollowerAtAngle` | UV/SHM/UAD/Cycloidal closed-form displacements, boundary zero velocity & Table 9.5 peak factors; Cycloidal $a(0)=a(\beta)=0$ C² continuity; radial SHM midpoint $\tan\phi = (\pi h / 2\beta)/(R_p + h/2)$; flat-face $\rho < 0$ & roller $\rho_{\text{pitch}} \le R_r$ undercutting warnings | **VERIFIED (Vitest 38/38)** |

## Phase 6 Unit V Gear, Epicyclic & Hooke Joint Solver Benchmarks (Active & Verified)
| Solver Module | Function / Model | Analytical Benchmark | Status |
|---|---|---|---|
| `src/solvers/unit5Solvers.ts` | `generateInvoluteToothProfile`, `solveSpurGearPair`, `solveSimpleOrCompoundTrain`, `solveRevertedGearTrain`, `solvePlanetaryGearTrain`, `solveAutomotiveDifferential`, `solveHookesJoint`, `solveVehicleTransmissionCaseStudy` | Involute $R_p, R_b$ & root-under-base flag; 20° rack $Z_{\min}=17.10$, contact ratio & $T_1, T_2$ interference check; compound 6.25:1 & reverted $Z_4=56$; Sun-Ring-Carrier Willis ratio 4:1 & spacing check; differential $N_L+N_R=2N_C$; Single Hooke $\sec\alpha/\cos\alpha$ & Double Hooke CV $\omega_3 \equiv \omega_1$ across 0°/37°/90° | **VERIFIED (Vitest 43/43)** |

## Real-World Mechanisms Module Benchmarks (Active & Verified)
| Solver Module | Mechanism / Function | Analytical & Constraint Benchmark | Status |
|---|---|---|---|
| `src/solvers/realWorldMechanismsSolvers.ts` | `solveBonnetMechanism`, `solveDoorDamperMechanism`, `solveFrontLoaderMechanism`, `solveSlidingArmDoorMechanism`, `solveEllipticalMachineMechanism`, `solveAdaptiveMotionTrainer` | Loop-closure & rigid-link residuals $< 10^{-5}\text{ mm}$ across full sweeps; Door Damper overlap gain $|\omega_4/\omega_2|$ surge $> 2.5\times$ near shut; 9-link Front Loader $M=2$ with shared pin $K_{678}$ & 5-stage loading cycle; Sliding-Arm Door $s(\theta_4)$ on-track residual $< 10^{-5}\text{ mm}$; Elliptical EFX constant roller normal offset $R_w=18\text{ mm}$; 7-link AMT $M=2$ across Stepping / Walking / Running | **VERIFIED (Vitest 7/7; Total 57/57)** |
