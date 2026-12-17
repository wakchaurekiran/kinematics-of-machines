export interface NotebookEntry {
  id: string;
  number: number;
  title: string;
  unit: string;
  filename: string;
  description: string;
  codePreview: string;
}

export const COMPUTATIONAL_NOTEBOOKS: NotebookEntry[] = [
  {
    id: 'nb-01',
    number: 1,
    title: 'Degrees of Freedom (Grübler & Kutzbach)',
    unit: 'Unit I (L3)',
    filename: '01_dof_mobility.ipynb',
    description: 'Calculate planar & spatial mechanism mobility across 4-bar, 6-bar, cam, and 6R robots.',
    codePreview: 'planar_dof(4, 4) -> 1 DOF; spatial_dof(7, 6) -> 6 DOF',
  },
  {
    id: 'nb-02',
    number: 2,
    title: 'Four-Bar Position Loop-Closure Solver',
    unit: 'Unit II (L10)',
    filename: '02_fourbar_position.ipynb',
    description: 'Solve open & crossed Freudenstein closure quadratic roots across 360° crank motion.',
    codePreview: 'th4 = 2 * np.arctan2(-B - sqrt(B**2 - 4*A*C), 2*A)',
  },
  {
    id: 'nb-03',
    number: 3,
    title: 'Slider-Crank Piston Velocity Sweep',
    unit: 'Unit II (L12)',
    filename: '03_slider_crank_velocity.ipynb',
    description: 'Evaluate exact connecting-rod obliquity velocity & crank angle at peak speed.',
    codePreview: 'v_p = -r*w*(np.sin(th) + np.cos(th)*np.tan(beta))',
  },
  {
    id: 'nb-04',
    number: 4,
    title: 'Acceleration & Coriolis Component Check',
    unit: 'Unit II (L16)',
    filename: '04_acceleration_analysis.ipynb',
    description: 'Verify tangential, normal, and Coriolis 2ω v_rel vector terms analytically.',
    codePreview: 'a_coriolis = 2 * omega_guide * v_rel',
  },
  {
    id: 'nb-05',
    number: 5,
    title: 'Freudenstein 3-Point Matrix Solver',
    unit: 'Unit III (L23)',
    filename: '05_freudenstein_equation.ipynb',
    description: 'Solve linear K₁, K₂, K₃ synthesis system via NumPy linalg.solve.',
    codePreview: 'K1, K2, K3 = np.linalg.solve(M, np.cos(th - ph))',
  },
  {
    id: 'nb-06',
    number: 6,
    title: 'Chebyshev Precision Spacing Nodes',
    unit: 'Unit III (L24)',
    filename: '06_mechanism_synthesis.ipynb',
    description: 'Generate Chebyshev cosine nodes reducing peak structural error.',
    codePreview: 'nodes = 0.5*(a+b) - 0.5*(b-a)*np.cos((2*k-1)*pi/(2*n))',
  },
  {
    id: 'nb-07',
    number: 7,
    title: 'Cam SVAJ & Cycloidal Maxima Analyzer',
    unit: 'Unit IV (L31)',
    filename: '07_cam_svaj_diagram.ipynb',
    description: 'Verify cycloidal peak velocity, acceleration, and pressure angle bounds.',
    codePreview: 'a_cyc = 2 * np.pi * h * (w / beta)**2',
  },
  {
    id: 'nb-08',
    number: 8,
    title: 'Involute Gear Contact Ratio & Z_min',
    unit: 'Unit V (L39–40)',
    filename: '08_involute_gear_generation.ipynb',
    description: 'Compute path of approach, recess, contact ratio m_c, and rack interference limits.',
    codePreview: 'mc = (za + zr) / (np.pi * m * np.cos(phi))',
  },
  {
    id: 'nb-09',
    number: 9,
    title: 'Epicyclic Planetary Gear Train Solver',
    unit: 'Unit V (L42)',
    filename: '09_planetary_gear_train.ipynb',
    description: 'Calculate coaxial planet teeth Z_P and carrier speeds across Ring/Sun fixed modes.',
    codePreview: 'wC_ring_fixed = w_in * Zs / (Zs + Zr)',
  },
  {
    id: 'nb-10',
    number: 10,
    title: "Hooke's Joint Fluctuation & Double CV",
    unit: 'Unit V (L44)',
    filename: '10_hookes_joint.ipynb',
    description: 'Sweep 0°–360° driven speed fluctuation K and verify double-joint cancelation.',
    codePreview: 'w2 = w1 * cos(a) / (1 - sin(a)**2 * cos(th)**2)',
  },
];
