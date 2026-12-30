const np = 'https://nptel.ac.in/courses/'
const oc = (id) => `https://onlinecourses.nptel.ac.in/${id}/preview`
const ocw = 'https://ocw.mit.edu/'
const find = (q) => [`MIT OCW: search “${q}”`, `${ocw}search/?q=${encodeURIComponent(q)}`, 'Pick a course with lecture notes or assignments.']
const doit = ['DoITPoMS', 'https://www.doitpoms.ac.uk/', 'Microstructures and interactive demonstrations.']
const nptel = ['NPTEL course catalogue', np, 'Search the topic name for Indian lecture courses.']
const rows = [
['fundamentals','Fundamentals of Materials Science','fundamental','The common starting point for every other area.','School physics, chemistry and calculus',
'Atomic structure and bonding|Crystal structures and defects|Diffusion|Thermodynamics and kinetics|Mechanical properties',
['Bonding and unit cells','Defects, diffusion and stress–strain curves','Free energy, kinetics and structure–property links'],
[['MIT 3.091 Solid-State Chemistry',ocw+'courses/3-091-introduction-to-solid-state-chemistry-fall-2018/','Bonding and crystals from the basics.'],['MIT 3.012 Fundamentals of Materials Science',ocw+'courses/3-012-fundamentals-of-materials-science-fall-2005/','Thermodynamics and structure.'],doit],
'Build unit cell models and compare their packing fractions.',['Why is FCC more densely packed than BCC?','How does temperature change diffusion rate?']],
['physical-metallurgy','Physical Metallurgy','physical','How processing changes the structure and properties of alloys.','Fundamentals',
'Phase diagrams|Iron–carbon system|Heat treatment|Solidification|Alloy design',
['Read binary phase diagrams','Iron–carbon system and heat treatment','Transformation kinetics and alloy design'],
[['NPTEL: Physical Metallurgy of Engineering Alloys',np+'mm_2620','Structured lectures on alloys.'],find('physical metallurgy'),doit],
'Heat treat steel samples and compare hardness.',['What does the lever rule tell you?','Why does quenched steel become hard?']],
['characterization','Materials Characterization and Testing','characterization','Seeing and measuring what a material is made of.','Fundamentals',
'Optical microscopy|SEM and TEM|XRD and spectroscopy|Tensile and hardness testing|Fractography',
['Sample preparation, optical microscopy, hardness','XRD, SEM and tensile testing','TEM, spectroscopy and fractography'],
[['NPTEL: Techniques of Materials Characterization',oc('noc23_mm26'),'Overview of the main techniques.'],find('materials characterization'),doit],
'Measure grain size from a micrograph using Fiji.',['What does an XRD peak position tell you?','How do ductile and brittle fracture surfaces differ?']],
['manufacturing','Manufacturing and Processing','manufacturing','Turning materials into useful parts.','Fundamentals and phase diagrams',
'Casting and solidification|Forging and rolling|Welding|Powder metallurgy|Additive manufacturing',
['Main processes and when to use them','Defects, solidification and welding metallurgy','Process modelling and additive manufacturing'],
[nptel,find('materials processing'),find('welding')],
'Cast a small part and trace the cause of its defects.',['How does cooling rate affect grain size?','What is the heat-affected zone?']],
['ceramics-polymers-composites','Ceramics, Polymers and Composites','ceramics','Non-metallic and combined materials, including biomaterials.','Fundamentals',
'Ceramic materials|Polymer science|Composite materials|Biomaterials|Functional materials',
['Classes of materials and their bonding','Sintering, polymerisation and rule of mixtures','Fracture, biomaterials and functional behaviour'],
[['NPTEL: Phase Diagrams in Ceramic Systems',np+'113106001','For the ceramics topics.'],find('polymers'),find('composite materials')],
'Make and bend-test a fibre-reinforced polymer strip.',['Why are ceramics brittle?','How do thermoplastics and thermosets differ?']],
['computational','Computational Materials Science','computational','Predicting material behaviour with code.','Fundamentals, basic Python and linear algebra',
'Python for materials science|Computational thermodynamics|Molecular dynamics|Density Functional Theory (DFT)|Materials informatics and machine learning',
['Python, plotting and materials databases','CALPHAD and molecular dynamics','DFT and machine learning'],
[['MIT 3.320 Atomistic Computer Modeling',ocw+'courses/3-320-atomistic-computer-modeling-of-materials-sma-5107-spring-2005/','Graduate course: DFT and molecular dynamics.'],['Materials Project','https://materialsproject.org/','Real property and structure data.'],find('Python computation')],
'Predict a property from Materials Project data with Python.',['What does DFT calculate?','Why does a simulation need a convergence test?']],
['software','Software and Simulation Toolkit','simulation','Pick the tool your topic needs. You do not need to learn them all.','Basics of the topic you want to simulate',
'Finite element analysis|Numerical computing|Thermodynamic modelling|Atomistic simulation|Image analysis',
['Fiji and MATLAB basics','ANSYS and Thermo-Calc','LAMMPS and Quantum ESPRESSO'],
[find('finite element'),find('molecular dynamics'),nptel],
'Analyse one micrograph in Fiji and record every step.',['Which tool suits stress analysis of a part?','Which tool suits electronic structure?']],
['research-careers','Research, Projects and Career Paths','materials','Papers, projects, internships, higher studies and jobs.','Fundamentals and interest in one area',
'How to read research papers|Mini-project ideas|Research internships|Higher studies|Industry applications and career paths',
['Read abstract, figures and conclusion first; try a mini project','Read full papers and ask a professor about an internship','Plan higher studies or an industry role'],
[['Google Scholar','https://scholar.google.com/','Start with review articles.'],find('materials selection'),nptel],
'Summarise one review paper on a single page.',['What question does the paper answer?','Which figure supports the main claim?']],
]
export const cats = rows.map(([slug,title,img,intro,pre,topics,path,res,project,quiz]) => ({slug,title,img,intro,pre,topics:topics.split('|'),path,res,project,quiz}))
export const tools = [
['ANSYS','Finite element simulation','Free student version','https://www.ansys.com/academic/students'],
['MATLAB','Computing and plotting','Paid; check for a campus licence','https://www.mathworks.com/downloads'],
['Thermo-Calc','Phase diagrams and CALPHAD','Free educational version','https://thermocalc.com/academia/students/'],
['LAMMPS','Molecular dynamics','Free, open source','https://www.lammps.org/download.html'],
['Quantum ESPRESSO','DFT calculations','Free, open source','https://www.quantum-espresso.org/download-page/'],
['ImageJ / Fiji','Microscopy image analysis','Free, open source','https://imagej.net/software/fiji/downloads'],
['OVITO','Viewing atomistic simulations','Free Basic and paid Pro','https://www.ovito.org/'],
]
