// overviews follow the order of each category's topics; then books; then extra projects
export const extra = {
'fundamentals':{
about:['How electrons bond atoms (ionic, covalent, metallic), which sets stiffness and melting point.','How atoms stack in crystals, and the vacancies, dislocations and boundaries that change behaviour.','How atoms move through solids, faster when hot; the basis of heat treatment.','Thermodynamics says which state is stable; kinetics says how fast you get there.','How materials stretch, yield, harden and break under load.'],
books:['Callister and Rethwisch, Materials Science and Engineering: An Introduction','V. Raghavan, Materials Science and Engineering'],
projects:['Plot stress–strain curves from tensile data and compare three metals','Grow salt or alum crystals and study how cooling speed changes their size']},
'physical-metallurgy':{
about:['Maps of which phases are stable at each temperature and composition.','The system behind steels and cast irons: ferrite, austenite, cementite and pearlite.','Controlled heating and cooling (annealing, quenching, tempering) to tune properties.','How liquid metal becomes solid through nucleation and growth of grains.','Choosing elements and processing to reach target properties at acceptable cost.'],
books:['Porter and Easterling, Phase Transformations in Metals and Alloys','Abbaschian and Reed-Hill, Physical Metallurgy Principles'],
projects:['Run a Jominy end-quench test and plot hardness against distance','Compare microstructures of annealed, normalised and quenched steel']},
'characterization':{
about:['Uses visible light to reveal grains and phases on a polished, etched surface.','Electron beams show surfaces (SEM) and internal structure down to atoms (TEM).','XRD identifies crystal phases; spectroscopy identifies elements and bonds.','Measures strength, ductility and resistance to indentation.','Reads a broken surface to work out why a part failed.'],
books:['Cullity and Stock, Elements of X-ray Diffraction','Leng, Materials Characterization'],
projects:['Identify an unknown powder from its XRD pattern','Examine a failed everyday part and report the likely cause']},
'manufacturing':{
about:['Pouring molten metal into a mould; cooling controls grain size and defects.','Shaping solid metal by compression to improve shape and strength.','Joining parts, usually by local melting; the nearby metal changes too.','Pressing powders and heating them until the particles bond.','Building parts layer by layer from a digital model.'],
books:['Kalpakjian and Schmid, Manufacturing Engineering and Technology','Ghosh and Mallik, Manufacturing Science'],
projects:['Compare hardness across a welded joint','3D print test bars in different orientations and compare strength']},
'ceramics-polymers-composites':{
about:['Hard, heat-resistant but brittle compounds such as alumina and zirconia.','Long chain molecules whose structure decides if they are soft, rigid or elastic.','Two or more materials combined, such as carbon fibre in resin.','Materials that work safely with the body, as in implants.','Materials with useful electrical, magnetic or optical responses.'],
books:['Barsoum, Fundamentals of Ceramics','Chawla, Composite Materials'],
projects:['Make a starch-based bioplastic and test its strength','Study how fibre content changes composite stiffness']},
'computational':{
about:['Code for analysing data, plotting and automating calculations.','Computing phase equilibria from databases (the CALPHAD method).','Simulating how atoms move over time using interatomic forces.','A quantum method for predicting energies and electronic structure.','Learning patterns from materials data to predict new candidates.'],
books:['LeSar, Introduction to Computational Materials Science','Sholl and Steckel, Density Functional Theory: A Practical Introduction'],
projects:['Calculate the lattice constant of silicon with Quantum ESPRESSO','Train a model to predict band gaps from Materials Project data']},
'software':{
about:['Splits a part into small elements to estimate stress and heat flow (ANSYS).','Matrix calculations, data fitting and plots (MATLAB).','Phase diagrams and solidification paths (Thermo-Calc).','Atom-level simulation (LAMMPS, Quantum ESPRESSO) and viewing (OVITO).','Measuring grain size, porosity and phase fraction (ImageJ / Fiji).'],
books:['Gilat, MATLAB: An Introduction with Applications'],
projects:['Simulate stress around a hole in a plate with ANSYS','Visualise melting of copper in LAMMPS and OVITO']},
'research-careers':{
about:['Skim the abstract and figures, then read methods and check the claims.','Small builds or studies that show what you can do.','Summer work with a faculty member or lab; apply months ahead.','M.Tech, MS or PhD, in India or abroad.','Metals, energy, electronics, aerospace, biomedical, consulting and data roles.'],
books:['Ashby, Materials Selection in Mechanical Design'],
projects:[]},
}
export const papers = [
['Yeh et al. (2004), Nanostructured high-entropy alloys with multiple principal elements','The start of high-entropy alloy research.'],
['Cantor et al. (2004), Microstructural development in equiatomic multicomponent alloys','The other founding high-entropy alloy paper.'],
['Ritchie (2011), The conflicts between strength and toughness','A readable view of a central design problem.'],
['Herzog et al. (2016), Additive manufacturing of metals','Review linking processing, structure and properties.'],
['Novoselov et al. (2004), Electric field effect in atomically thin carbon films','The well-known graphene paper.'],
['Butler et al. (2018), Machine learning for molecular and materials science','Entry point to materials informatics.'],
]
export const capstone = ['Design a lightweight alloy: screen with Thermo-Calc, make it, then characterise it','Combine DFT or machine learning with experiment to shortlist a battery or catalyst material','Optimise 3D-printing settings using microstructure and mechanical tests','Do a full failure analysis of a real industrial component']
export const careers = [
['MIT DMSE: career paths','https://dmse.mit.edu/about-us/career-paths','Overview of industry, research, data and academic roles.'],
['University of Sheffield: materials careers','https://sheffield.ac.uk/materials/undergraduate/careers','Where materials graduates go.'],
['IIT Bhubaneswar: internship list','https://smmme.iitbbs.ac.in/index.php/internships/','Research internships in India and abroad.'],
['SURGE, IIT Kanpur','https://surge.iitk.ac.in/','Summer undergraduate research programme.'],
]
