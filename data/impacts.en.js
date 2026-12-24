/*
 * impacts.en.js —— English text for data/impacts.js (chain + auto/storage/upstream perspectives), keyed by dossier id.
 * Lists follow the same order as impacts.js. Missing entries fall back to Chinese.
 */
window.IMPACTS_EN = {
 "batteries": {
  "chain": "Upstream footprint, recycled-content and due-diligence data → battery makers compile carbon-footprint declarations, passports and due-diligence reports → carmakers and storage integrators source accordingly and place products on the EU market",
  "auto": {
   "levelNote": "Traction batteries in vehicles must comply; carmakers are directly involved in passports, removal and recycling",
   "compliance": [
    "From 18 Feb 2027 traction batteries in EVs placed on the EU market need a battery passport and QR code; carmakers must connect data with battery suppliers",
    "When importing or placing traction batteries on the market, carmakers may carry EPR registration and take-back duties in some countries"
   ],
   "access": [
    "Without a carbon-footprint declaration, passport or due-diligence proof, the vehicle cannot be placed on the EU market",
    "Once classes and caps apply, carmakers will make carbon footprint a hard criterion for nominating battery suppliers"
   ],
   "support": [
    "One EU rulebook lets carmakers use a single battery-compliance approach across the EU"
   ],
   "actions": [
    "Allocate carbon-footprint, passport-data and due-diligence duties in battery supply contracts",
    "Build a vehicle–battery passport data interface"
   ],
   "segments": [
    "Vehicle exports",
    "EU vehicle production",
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Industrial batteries >2 kWh and stationary storage systems are directly regulated",
   "compliance": [
    "Stationary storage must meet the Article 12 safety requirements with test documentation; industrial batteries >2 kWh must state performance and durability parameters",
    "From 18 Feb 2027 industrial batteries >2 kWh need a battery passport; carbon-footprint declarations phase in with the delegated acts",
    "Integrators selling under their own brand are producers and bear EPR registration and take-back duties"
   ],
   "access": [
    "Storage products failing safety, passport or EPR requirements cannot be sold in the EU"
   ],
   "support": [
    "Public procurement must consider battery sustainability criteria, favouring low-carbon storage"
   ],
   "actions": [
    "Check Article 12 safety testing and labelling for storage products",
    "Agree passport and footprint data responsibilities with cell suppliers"
   ],
   "segments": [
    "Energy storage systems",
    "Residential / C&I storage",
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "Footprint, recycled-content and due-diligence requirements flow straight to mining and materials companies",
   "compliance": [
    "Provide primary carbon-footprint data (energy use, power source, process emissions) to battery makers",
    "Cobalt, natural graphite, lithium, nickel and compounds are in due-diligence scope: trace to the mine and accept third-party audits"
   ],
   "access": [
    "High-footprint materials (e.g. coal-powered cathode or graphite) may be replaced by battery makers",
    "Minimum recycled content from 2031 creates demand for traceable recycled cobalt, lithium and nickel"
   ],
   "support": [
    "Recycled and low-carbon materials gain a price premium"
   ],
   "actions": [
    "Build product carbon-footprint and traceability data",
    "Develop recycled-material capacity or partner with recyclers"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials",
    "Precursors",
    "Recycling & recycled materials"
   ]
  }
 },
 "batteries-dd-omnibus": {
  "chain": "Due diligence delayed by two years → battery makers and upstream get more time to build traceability → carmakers' supplier audits adjust",
  "auto": {
   "levelNote": "Indirect, through battery suppliers",
   "compliance": [],
   "access": [
    "After 18 Aug 2027, batteries from suppliers without a verified due-diligence system cannot be used in vehicles placed on the EU market"
   ],
   "support": [],
   "actions": [
    "Track battery suppliers' due-diligence readiness in supplier audits"
   ],
   "segments": [
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Indirect, through battery suppliers",
   "compliance": [],
   "access": [
    "After 18 Aug 2027, storage products using cells from suppliers without a verified system cannot be placed on the EU market"
   ],
   "support": [],
   "actions": [
    "Check cell suppliers' due-diligence readiness"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Upstream is the main object of due diligence; the delay buys time",
   "compliance": [
    "From 18 Aug 2027 support battery makers' traceability and third-party audits"
   ],
   "access": [],
   "support": [
    "Two more years to complete mine traceability and certification"
   ],
   "actions": [
    "Use the buffer to complete mine-to-material traceability and audits"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials",
    "Precursors"
   ]
  }
 },
 "bat-cfb": {
  "chain": "Emissions from upstream materials and electricity → counted into the battery footprint under the CFB method → carmakers choose suppliers by footprint class",
  "auto": {
   "levelNote": "Determines the footprint and future class of purchased traction batteries",
   "compliance": [],
   "access": [
    "Once in force, footprint declarations and classes will guide supplier choice; high-footprint batteries risk being phased out"
   ],
   "support": [],
   "actions": [
    "Ask battery suppliers for footprint estimates using the draft method"
   ],
   "segments": [
    "Supply-chain sourcing",
    "Model & powertrain planning"
   ]
  },
  "storage": {
   "levelNote": "The EV method does not apply directly, but the industrial-battery method will follow it",
   "compliance": [],
   "access": [
    "The footprint method for industrial (incl. storage) batteries is expected to follow the CFB rules; electricity modelling is equally decisive"
   ],
   "support": [],
   "actions": [
    "Track the industrial-battery footprint delegated act"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Materials usually make up the largest share of the battery footprint",
   "compliance": [
    "Provide primary data on materials production as the method requires"
   ],
   "access": [
    "If only grid-average factors count, cathode and anode materials made on coal-heavy grids look worse and may be replaced"
   ],
   "support": [
    "Green power and recycled materials cut the footprint significantly"
   ],
   "actions": [
    "Calculate key products' footprints with the draft method",
    "Assess green power or low-carbon processes"
   ],
   "segments": [
    "Cathode & anode materials",
    "Precursors",
    "Mining & refining",
    "Recycling & recycled materials"
   ]
  }
 },
 "bat-recycled": {
  "chain": "Recyclers produce recycled cobalt, lithium and nickel → battery makers calculate recycled content by mass balance → from 2031 non-compliant batteries cannot be placed on the market",
  "auto": {
   "levelNote": "Indirect, through battery suppliers",
   "compliance": [],
   "access": [
    "From 2031 traction batteries must meet minimum recycled content; carmakers must check suppliers can comply"
   ],
   "support": [],
   "actions": [
    "Include recycled-content requirements in long-term supply agreements"
   ],
   "segments": [
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Industrial batteries are covered too",
   "compliance": [],
   "access": [
    "From 2031 industrial batteries >2 kWh must meet minimum recycled content"
   ],
   "support": [],
   "actions": [
    "Check cell suppliers' recycled-material sources"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Decides how recycled material is counted and what it is worth",
   "compliance": [
    "Recycled-material suppliers must provide verifiable sourcing and mass-balance data"
   ],
   "access": [
    "If EU-recycled material gets a 1.3 factor (reported, to verify), recycled material from outside the EU becomes less competitive"
   ],
   "support": [
    "Recycling and producing recycled material in the EU gains an edge"
   ],
   "actions": [
    "Assess EU recycling or recycled-material capacity",
    "Keep recycled-material traceability and mass-balance records"
   ],
   "segments": [
    "Recycling & recycled materials",
    "Cathode & anode materials",
    "Precursors"
   ]
  }
 },
 "bat-recycling-eff": {
  "chain": "Recyclers calculate efficiency with one method → compliant recycling capacity underpins battery makers' EPR duties",
  "auto": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Affects recycling partners for end-of-life storage batteries",
   "compliance": [],
   "access": [
    "End-of-life storage batteries must go to compliant recyclers"
   ],
   "support": [],
   "actions": [
    "Check recycling partners' efficiency data"
   ],
   "segments": [
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "Directly binds recyclers",
   "compliance": [
    "Facilities must calculate and report recycling efficiency and material recovery with Regulation (EU) 2025/606"
   ],
   "access": [
    "Recyclers missing targets such as 65% lithium-battery efficiency by 2025 will lose business"
   ],
   "support": [],
   "actions": [
    "Re-check efficiency and recovery rates with the new method"
   ],
   "segments": [
    "Recycling & recycled materials"
   ]
  }
 },
 "bat-dd-guidelines": {
  "chain": "Commission guidelines specify due-diligence practice → battery makers design their systems → upstream provides traceability and audits",
  "auto": {
   "levelNote": "Indirect, through battery suppliers",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Update supplier due-diligence audits in line with the guidelines"
   ],
   "segments": [
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Indirect, through cell suppliers",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Update supplier due-diligence audits in line with the guidelines"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Upstream is the focus of due-diligence checks",
   "compliance": [
    "The guidelines will specify the risk information and audits upstream must provide"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Track publication and prepare traceability and audit materials"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials",
    "Precursors"
   ]
  }
 },
 "crma": {
  "chain": "EU benchmarks for extraction, processing, recycling and single-source reliance → upstream projects gain strategic status while import patterns are scrutinised → battery and carmaker sourcing adjusts",
  "auto": {
   "levelNote": "Indirect, through the battery supply chain",
   "compliance": [
    "Large carmakers producing strategic technologies must also assess strategic raw-material supply risks regularly"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Assess country concentration of traction-battery materials"
   ],
   "segments": [
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Indirect, through the battery supply chain",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Watch source concentration for LFP, graphite and other materials"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Lithium, nickel, cobalt, graphite and manganese are strategic raw materials — aimed squarely at upstream",
   "compliance": [
    "Large companies must assess strategic raw-material supply risks every three years"
   ],
   "access": [
    "The 65% single-third-country benchmark colours how supply chains are judged in subsidies, procurement and approvals; chains reliant on Chinese graphite and precursors come under pressure"
   ],
   "support": [
    "Extraction, processing and recycling projects can apply for strategic status: faster permitting (15 months for processing/recycling) and financing support",
    "Third-country projects can also apply, giving overseas mining and materials projects a route into EU supply chains"
   ],
   "actions": [
    "Assess strategic-project applications for EU or overseas projects",
    "Follow the EU raw-materials joint purchasing platform"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials",
    "Precursors",
    "Recycling & recycled materials"
   ]
  },
  "solar": {
   "levelNote": "Silicon metal is a critical and strategic raw material, and the EU has 2030 targets for domestic extraction, processing and recycling and a cap on single-country dependence",
   "segments": [
    "Polysilicon and wafers"
   ],
   "compliance": [],
   "access": [
    "Large companies must assess risks in strategic raw material supply chains, and customers may ask for diversified sourcing"
   ],
   "support": [
    "Silicon metal and polysilicon projects in the EU can apply for strategic project status with faster permitting and financing support"
   ],
   "actions": [
    "Review silicon metal sourcing and prepare supply-chain risk information"
   ]
  }
 },
 "crma-strategic": {
  "chain": "Commission selects strategic projects → selected materials and recycling projects move faster → they become priority sources for European battery supply chains",
  "auto": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "Aimed directly at upstream projects",
   "compliance": [],
   "access": [
    "Material from non-strategic sources may score worse in European sourcing"
   ],
   "support": [
    "Selected projects get faster permitting, financing support and priority handling; third-country projects can apply too"
   ],
   "actions": [
    "Assess applying in the next selection round"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials",
    "Precursors",
    "Recycling & recycled materials"
   ]
  }
 },
 "cea": {
  "chain": "EU harmonises rules for secondary raw materials and black mass → recycled material circulates freely in the EU → battery makers and carmakers can source recycled content more easily",
  "auto": {
   "levelNote": "May affect indirectly via a WEEE revision and the recycled-material market",
   "compliance": [],
   "access": [],
   "support": [
    "A single market for secondary raw materials helps carmakers meet recycled-content requirements"
   ],
   "actions": [
    "Track the Commission proposal"
   ],
   "segments": [
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "A WEEE revision may be included, affecting take-back for storage equipment",
   "compliance": [
    "If the WEEE revision is included, producer responsibility for storage systems may change"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Track the WEEE part of the proposal"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Will reshape rules for recycling and recycled materials",
   "compliance": [],
   "access": [
    "Harmonised definitions and customs codes for black mass and recycled materials will decide whether they can circulate in the EU and be exported"
   ],
   "support": [
    "A single market for secondary raw materials favours EU recycling and recycled-material businesses"
   ],
   "actions": [
    "Track provisions on black mass and end-of-waste criteria",
    "Assess a recycling footprint in the EU"
   ],
   "segments": [
    "Recycling & recycled materials",
    "Cathode & anode materials",
    "Precursors"
   ]
  }
 },
 "wsr": {
  "chain": "Cross-border shipments of waste batteries and black mass restricted → recycling closes the loop inside the EU → recycled supply concentrates in EU recyclers and hydrometallurgy",
  "auto": {
   "levelNote": "Affects where end-of-life traction batteries go",
   "compliance": [
    "Cross-border shipments of end-of-life traction batteries require electronic prior notification and consent"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check cross-border logistics of end-of-life batteries with recycling partners"
   ],
   "segments": [
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Affects end-of-life storage batteries and production scrap",
   "compliance": [
    "Cross-border shipments of end-of-life storage batteries require electronic filing and prior consent"
   ],
   "access": [
    "End-of-life batteries cannot be exported to non-OECD countries for treatment"
   ],
   "support": [],
   "actions": [
    "Plan EU recycling channels for end-of-life storage batteries"
   ],
   "segments": [
    "Storage asset operation",
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Decides whether black mass and waste batteries can leave the EU",
   "compliance": [
    "From 21 May 2026 waste shipments within the EU must be filed electronically"
   ],
   "access": [
    "Once managed as hazardous waste, black mass cannot be exported to China or other non-OECD countries — shipping EU-recovered black mass home for refining is essentially closed"
   ],
   "support": [
    "Demand rises for EU hydrometallurgy and recycled-material capacity"
   ],
   "actions": [
    "Assess building or partnering on EU hydrometallurgy"
   ],
   "segments": [
    "Recycling & recycled materials"
   ]
  }
 },
 "black-mass": {
  "chain": "Black mass classified as hazardous → no exports to non-OECD countries → EU refining capacity becomes both bottleneck and opportunity",
  "auto": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Affects treatment of production scrap and end-of-life storage batteries",
   "compliance": [
    "Lithium-battery production waste must be classified and treated under hazardous-waste codes"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Adjust waste-treatment contracts"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Directly decides where black mass goes and what it is worth",
   "compliance": [
    "Recyclers must operate and ship under hazardous-waste rules"
   ],
   "access": [
    "Black mass can no longer be exported to China or other non-OECD countries for refining"
   ],
   "support": [
    "Demand rises for European hydrometallurgy and recycled material"
   ],
   "actions": [
    "Adjust black-mass sales and shipping before December 2026",
    "Assess EU refining capacity"
   ],
   "segments": [
    "Recycling & recycled materials"
   ]
  }
 },
 "ppwr": {
  "chain": "Packaging recyclability and reuse requirements → transport packaging and logistics for batteries, storage and vehicle parts must change",
  "auto": {
   "levelNote": "Affects transport packaging for parts and batteries",
   "compliance": [
    "From 2030 a share of pallets and crates used within the EU must be reusable"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Push suppliers towards reusable packaging"
   ],
   "segments": [
    "Supply-chain sourcing",
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Storage product packaging and logistics must adapt",
   "compliance": [
    "From 12 Aug 2026 packaging must meet essential requirements; importers must fulfil packaging EPR"
   ],
   "access": [
    "Packaging failing recyclability or labelling rules cannot be placed on the market"
   ],
   "support": [],
   "actions": [
    "Redesign storage product packaging for PPWR"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Affects transport packaging for materials",
   "compliance": [
    "Packaging for materials delivered to the EU must comply"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check export packaging for materials"
   ],
   "segments": [
    "Cathode & anode materials",
    "Electrolyte / separators"
   ]
  }
 },
 "weee": {
  "chain": "Producer responsibility for electrical equipment → storage systems, inverters and chargers must register and fund take-back",
  "auto": {
   "levelNote": "Mainly concerns electrical products such as chargers",
   "compliance": [
    "Chargers sold by carmakers (e.g. home wallboxes) need WEEE registration"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check WEEE registration for chargers"
   ],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Electronics in storage systems and inverters fall under WEEE",
   "compliance": [
    "Register as a WEEE producer in each country of sale and fund take-back; battery parts follow the Batteries Regulation's EPR separately"
   ],
   "access": [
    "Equipment without WEEE registration cannot be sold in most member states"
   ],
   "support": [],
   "actions": [
    "Separate storage-system parts under WEEE from those under the Batteries Regulation"
   ],
   "segments": [
    "Energy storage systems",
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "solar": {
   "levelNote": "PV panels are within the WEEE scope; on 15 December 2026 the Commission proposed replacing the directive with a regulation, which would harmonise and tighten producer responsibility and registration",
   "segments": [
    "Cells and modules"
   ],
   "compliance": [
    "Register as a producer (or appoint an authorised representative) in each member state where panels are sold, and finance collection and treatment"
   ],
   "access": [
    "Online platforms and importers share liability for products of unregistered producers, making unregistered panels harder to sell"
   ],
   "support": [],
   "actions": [
    "Check producer registration and compliance-scheme membership in each sales country",
    "Track how the new regulation changes PV recycling targets and registration"
   ]
  }
 },
 "weee-2024": {
  "chain": "Revised take-back cost rules for PV modules → clearer recycling costs for PV-plus-storage products",
  "auto": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Concerns PV modules in PV-plus-storage products",
   "compliance": [
    "PV modules bear take-back costs under the amended rules"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "elv": {
  "chain": "Carmakers must build to circular-design rules and remove batteries from end-of-life vehicles → battery makers support removable designs → upstream gets steady end-of-life battery feedstock",
  "auto": {
   "levelNote": "Directly regulates vehicle design and end-of-life management",
   "compliance": [
    "Vehicles must meet circular-design requirements; traction batteries and motors must be removable and batteries taken out before treatment",
    "New vehicles must meet minimum recycled plastic and provide dismantling information"
   ],
   "access": [
    "Models failing circular-design and recycled-plastic requirements cannot obtain type approval"
   ],
   "support": [],
   "actions": [
    "Assess platform removability and recycled-plastic sources",
    "Agree dismantling plans with battery suppliers"
   ],
   "segments": [
    "Model & powertrain planning",
    "EU vehicle production",
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "Centralised removal of end-of-life traction batteries steadies recycling feedstock",
   "compliance": [],
   "access": [],
   "support": [
    "Centralised removal provides steady feedstock for recycling and second life"
   ],
   "actions": [
    "Build recycling partnerships with dismantlers"
   ],
   "segments": [
    "Recycling & recycled materials"
   ]
  }
 },
 "nzia": {
  "chain": "EU sets a 40% manufacturing target and non-price auction criteria → storage and battery projects get fast permitting but face resilience scoring in auctions → demand for localised upstream materials rises",
  "auto": {
   "levelNote": "Vehicles are not net-zero technologies; affected indirectly through the battery supply chain",
   "compliance": [],
   "access": [],
   "support": [
    "European battery capacity growth helps carmakers source locally"
   ],
   "actions": [],
   "segments": [
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Storage is a net-zero technology; non-price criteria apply in auctions and procurement",
   "compliance": [
    "Bids in auctions and procurement must document sustainability, cybersecurity and resilience"
   ],
   "access": [
    "Products from a single third country with over 50% supply share lose points; Chinese storage becomes less competitive"
   ],
   "support": [
    "EU storage manufacturing projects can apply for net-zero strategic status with fast permitting"
   ],
   "actions": [
    "Study resilience scoring in key countries' auctions",
    "Assess EU assembly of storage systems"
   ],
   "segments": [
    "Energy storage systems",
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "Materials are not net-zero technologies themselves, but localisation targets drive demand",
   "compliance": [],
   "access": [],
   "support": [
    "Growing EU battery and storage capacity drives local materials demand; EU materials projects can use fast permitting"
   ],
   "actions": [
    "Assess EU materials capacity"
   ],
   "segments": [
    "Cathode & anode materials",
    "Electrolyte / separators"
   ]
  },
  "solar": {
   "levelNote": "PV modules, cells, wafers, polysilicon and inverters are all net-zero technologies under the NZIA; the resilience score in auctions and public procurement targets dependence on a single supplier country",
   "segments": [
    "Polysilicon and wafers",
    "Cells and modules",
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [
    "Renewable-energy auction bids must meet non-price criteria on sustainability, cybersecurity and responsible business conduct"
   ],
   "access": [
    "Components where one third country supplies over 50% of EU demand lose points in auctions; PV modules and inverters depend heavily on China, putting Chinese products at a disadvantage"
   ],
   "support": [
    "Solar manufacturing projects in the EU can apply for net-zero strategic project status, with faster permitting and priority support"
   ],
   "actions": [
    "Study how target countries' auctions calculate and weight the resilience score",
    "Assess EU module or inverter assembly and supply partnerships with European companies"
   ]
  }
 },
 "iaa": {
  "chain": "Carmakers need European-made batteries to qualify for purchase incentives → battery makers must produce cells and BMS in Europe → upstream must supply cathode materials and other parts in Europe",
  "auto": {
   "levelNote": "Purchase incentives and public procurement will favour ‘Made in Europe’ vehicles and batteries",
   "compliance": [
    "Models applying for incentives or procurement must prove EU origin of the vehicle and battery components"
   ],
   "access": [
    "Imported vehicles or models using imported batteries may lose incentive eligibility; the Franco-German deal proposes EU-made cell shares of 10% → 20% → 70% (under negotiation)",
    "Large FDI in strategic sectors (including EU car plants) may face joint-venture, technology-transfer and local-staff conditions"
   ],
   "support": [
    "Models built in the EU with European batteries gain incentive and procurement advantages"
   ],
   "actions": [
    "Quantify key models' gaps under different ‘Made in Europe’ shares",
    "Plan EU production and local battery sourcing"
   ],
   "segments": [
    "Vehicle exports",
    "EU vehicle production",
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Public procurement and subsidies for storage require EU origin",
   "compliance": [
    "Storage systems in public procurement or subsidy schemes must be of EU origin; systems above 1 MWh must use an EU-made BMS (proposal)"
   ],
   "access": [
    "Imported storage systems lose eligibility for public projects and subsidies"
   ],
   "support": [
    "Companies assembling storage in the EU with local BMS benefit"
   ],
   "actions": [
    "Assess European localisation of storage systems and BMS"
   ],
   "segments": [
    "Energy storage systems",
    "Storage asset operation",
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "The second phase requires cathode materials and other parts to be made in the EU",
   "compliance": [
    "Battery-component origin rules extend in phases to cathode materials and more, with proof of origin required"
   ],
   "access": [
    "Imported cathode material may no longer count as ‘Made in Europe’ in the second phase"
   ],
   "support": [
    "EU materials capacity becomes key for battery makers to comply; demand rises"
   ],
   "actions": [
    "Assess building cathode and precursor capacity in the EU",
    "Track the final origin rules"
   ],
   "segments": [
    "Cathode & anode materials",
    "Precursors",
    "Electrolyte / separators"
   ]
  },
  "solar": {
   "levelNote": "The Industrial Accelerator Act proposal brings 'made in the EU' and low-carbon preferences into public procurement and public support, including solar, and attaches conditions to foreign direct investment above EUR 100 million in sectors such as solar",
   "segments": [
    "Cells and modules",
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [
    "Solar investments above EUR 100 million in the EU may face joint-venture, technology-transfer or local-employment conditions"
   ],
   "access": [
    "Non-EU modules and inverters may lose eligibility or points in public procurement and subsidised projects; details depend on the final text"
   ],
   "support": [],
   "actions": [
    "Track the product scope and 'made in the EU' definition in trilogues"
   ]
  }
 },
 "nzia-nonprice": {
  "chain": "Renewable auctions apply resilience criteria → storage and inverters relying on one third country lose points → European-made systems and components win more easily",
  "auto": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Directly affects storage competitiveness in auction projects",
   "compliance": [
    "Bids must document cybersecurity, data security and responsible business conduct"
   ],
   "access": [
    "At least 30% of auction volume applies resilience criteria; products from countries with over 50% dependence (such as China) are disadvantaged"
   ],
   "support": [
    "European-made storage systems score better"
   ],
   "actions": [
    "Study key countries' scoring and assess localising key components"
   ],
   "segments": [
    "Energy storage systems",
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "Indirect, through system integrators",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Cathode & anode materials"
   ]
  },
  "solar": {
   "levelNote": "Non-price auction criteria apply from 30 December 2025, and solar auctions are a main use case",
   "segments": [
    "Cells and modules",
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [
    "Developers must declare the origin of modules, inverters and other main components for the resilience score"
   ],
   "access": [
    "At least 30% of auctioned capacity a year (or 6 GW) uses non-price criteria, where Chinese modules and inverters become less competitive"
   ],
   "support": [],
   "actions": [
    "Track auction rules in Germany, France, Spain, Italy and other main markets",
    "Work with developers to provide origin and cybersecurity evidence in advance"
   ]
  }
 },
 "fsr": {
  "chain": "Commission reviews foreign subsidies → Chinese acquisitions, plants and large bids in the EU are scrutinised → affects investment and tender wins of carmakers, battery and storage companies",
  "auto": {
   "levelNote": "Chinese carmakers' EU plants and acquisitions may be reviewed",
   "compliance": [
    "Mergers above thresholds must declare foreign financial contributions"
   ],
   "access": [
    "The Commission can review subsidies behind EU car plants ex officio and require commitments or conditions"
   ],
   "support": [],
   "actions": [
    "Compile the group's subsidies and financing into a filing library"
   ],
   "segments": [
    "EU vehicle production",
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Bids for large storage and grid procurement must declare foreign financial contributions",
   "compliance": [
    "Procurement bids worth ≥ €250 million must declare foreign financial contributions"
   ],
   "access": [
    "Bids can be excluded (bidders already withdrew from a Romanian solar tender)"
   ],
   "support": [],
   "actions": [
    "Check notification thresholds before bidding for large storage projects"
   ],
   "segments": [
    "Storage asset operation",
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Chinese materials investments in the EU may be reviewed",
   "compliance": [
    "EU acquisitions above thresholds must be notified"
   ],
   "access": [
    "Subsidies behind EU materials plants may be reviewed ex officio"
   ],
   "support": [],
   "actions": [
    "Map subsidy and financing sources of EU projects"
   ],
   "segments": [
    "Cathode & anode materials",
    "Precursors",
    "Recycling & recycled materials"
   ]
  },
  "solar": {
   "levelNote": "In 2024 the Commission opened in-depth investigations into Chinese bidders for a solar park tender in Romania, among the first in-depth FSR cases",
   "segments": [
    "Cells and modules",
    "Project development and EPC"
   ],
   "compliance": [
    "For public tenders worth an estimated EUR 250 million or more, foreign financial contributions over the past three years must be notified",
    "Acquisitions of EU targets with turnover of EUR 500 million or more must be notified in advance"
   ],
   "access": [
    "Contracts cannot be awarded during an investigation; in the Romanian case both Chinese bidders withdrew after in-depth investigations opened",
    "The Commission can also investigate projects below the thresholds on its own initiative"
   ],
   "support": [],
   "actions": [
    "Assess FSR notification and investigation risk before bidding for large European solar EPC contracts",
    "Keep records of grants, below-market loans and tax incentives so they can be fully declared"
   ]
  }
 },
 "forced-labour": {
  "chain": "Mine → materials → battery → vehicle or storage system: if forced labour is confirmed anywhere along the chain, the final product can be banned",
  "auto": {
   "levelNote": "Vehicles are the final product; a problem anywhere in the chain can trigger a sales ban",
   "compliance": [
    "Carmakers must be able to show the vehicle supply chain is free of forced labour and provide traceability in investigations"
   ],
   "access": [
    "Vehicles found to involve forced labour must be withdrawn and can return only after the parts are replaced"
   ],
   "support": [],
   "actions": [
    "Trace high-risk chains such as batteries, aluminium and steel"
   ],
   "segments": [
    "Vehicle exports",
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Storage systems are covered too",
   "compliance": [
    "Companies must show storage supply chains are free of forced labour"
   ],
   "access": [
    "Storage products found to involve forced labour must be withdrawn from the EU market"
   ],
   "support": [],
   "actions": [
    "Trace cell and material sources"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Graphite, lithium and polysilicon are focus areas",
   "compliance": [
    "Provide downstream customers with traceability to the mine"
   ],
   "access": [
    "Chains sourcing from high-risk regions risk being replaced by customers"
   ],
   "support": [],
   "actions": [
    "Trace raw materials to the mine and follow the Commission's risk database"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials",
    "Precursors"
   ]
  },
  "solar": {
   "levelNote": "Solar is among the sectors most scrutinised for forced-labour risk, polysilicon above all; from 14 December 2027 products found to involve forced labour are banned from the EU market and must be withdrawn",
   "segments": [
    "Polysilicon and wafers",
    "Cells and modules"
   ],
   "compliance": [
    "Trace the chain from polysilicon and wafers to cells and modules, proving polysilicon origin batch by batch",
    "Respond to authority investigations: supply-chain information must be provided within set deadlines when requested"
   ],
   "access": [
    "The Commission's database of high-risk areas and products will steer investigations towards the polysilicon sources it covers",
    "Once a ban is issued the product cannot be sold in any member state, and stock already in the EU must be withdrawn"
   ],
   "support": [],
   "actions": [
    "Map polysilicon origins and suppliers in each module type and keep auditable traceability records",
    "Use UFLPA experience to prepare evidence packs in advance"
   ]
  }
 },
 "csddd": {
  "chain": "Large companies must run value-chain due diligence → carmakers and energy companies pass requirements to battery and storage suppliers → and on to mining and materials",
  "auto": {
   "levelNote": "Large carmakers are primary addressees",
   "compliance": [
    "Carmakers above thresholds must run human-rights and environmental value-chain due diligence (from July 2029; thresholds raised by Omnibus I)"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Combine CSDDD and battery due diligence into one supplier audit"
   ],
   "segments": [
    "EU vehicle production",
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Mainly indirect through customer requirements",
   "compliance": [],
   "access": [
    "Energy-company customers will pass due-diligence requirements to storage suppliers"
   ],
   "support": [],
   "actions": [
    "Prepare answers to customer due-diligence questionnaires"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Upstream is the end point of due-diligence cascades",
   "compliance": [],
   "access": [
    "Downstream customers will ask for human-rights and environmental risk information"
   ],
   "support": [],
   "actions": [
    "Prepare due-diligence questionnaires and audit materials"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials"
   ]
  },
  "solar": {
   "levelNote": "Large EU customers must carry out human-rights and environmental due diligence and will pass forced-labour and traceability requirements on to solar suppliers",
   "segments": [
    "Polysilicon and wafers",
    "Cells and modules"
   ],
   "compliance": [
    "Support EU customers' due-diligence questionnaires, audits and contract clauses"
   ],
   "access": [],
   "support": [],
   "actions": []
  }
 },
 "omnibus-i": {
  "chain": "CSRD and CSDDD scope sharply narrowed → most mid-sized companies no longer need reporting or due diligence → only very large companies keep pushing requirements down the chain",
  "auto": {
   "levelNote": "Lighter reporting burden for EU subsidiaries",
   "compliance": [
    "Re-check under the new thresholds whether EU subsidiaries still need reporting and due diligence"
   ],
   "access": [],
   "support": [
    "Lower burden"
   ],
   "actions": [],
   "segments": [
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Lighter reporting burden for EU subsidiaries",
   "compliance": [
    "Re-check against the new thresholds"
   ],
   "access": [],
   "support": [
    "Lower burden"
   ],
   "actions": [],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Lighter reporting burden for EU subsidiaries",
   "compliance": [
    "Re-check against the new thresholds"
   ],
   "access": [],
   "support": [
    "Lower burden"
   ],
   "actions": [],
   "segments": [
    "Cathode & anode materials"
   ]
  }
 },
 "gpsr": {
  "chain": "Consumer products need an EU responsible person and safety and recall procedures → mainly affects portable power stations and power banks",
  "auto": {
   "levelNote": "Vehicles are not covered (type-approval rules apply)",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Consumer products such as portable and home storage are covered",
   "compliance": [
    "Consumer storage products need an EU responsible operator and labelling; safety incidents must be reported via the EU portal"
   ],
   "access": [
    "Marketplaces will require responsible-person and safety information or delist the product"
   ],
   "support": [],
   "actions": [
    "Check responsible persons and labels for consumer storage products"
   ],
   "segments": [
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "rohs": {
  "chain": "Hazardous-substance limits for electrical equipment → electronics in storage systems and chargers must comply",
  "auto": {
   "levelNote": "Mainly concerns electrical products such as chargers",
   "compliance": [
    "Home wallboxes and similar products must comply with RoHS"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Electronics in storage systems must comply",
   "compliance": [
    "Electronics in storage systems and inverters must meet substance limits and be in the technical file"
   ],
   "access": [
    "Non-compliant equipment cannot carry the CE mark"
   ],
   "support": [],
   "actions": [
    "Check suppliers' RoHS test reports"
   ],
   "segments": [
    "Energy storage systems",
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "Essentially no direct impact (battery materials are outside RoHS)",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "solar": {
   "levelNote": "PV panels installed by professionals for permanent use at a defined location are excluded from RoHS, but inverters are electrical and electronic equipment and must meet the substance limits",
   "segments": [
    "Inverters"
   ],
   "compliance": [
    "Inverters must meet the limits for ten restricted substances, including lead, mercury and cadmium, and carry CE marking"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check whether plug-in and other consumer-installed PV products fall within RoHS"
   ]
  }
 },
 "pfas": {
  "chain": "PFAS restriction → PVDF binders, fluorinated electrolyte additives and similar materials restricted → batteries must switch materials, and vehicles and storage products adjust",
  "auto": {
   "levelNote": "Vehicles use many fluorinated materials; the traction battery is only one of them",
   "compliance": [
    "If adopted, PFAS-containing parts (batteries, seals, refrigerants etc.) must be substituted within transition periods or used under derogations"
   ],
   "access": [
    "PFAS parts without derogations may be banned"
   ],
   "support": [],
   "actions": [
    "Inventory PFAS-containing vehicle parts and track derogations"
   ],
   "segments": [
    "Model & powertrain planning",
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Storage batteries also use PVDF and other fluorinated materials",
   "compliance": [
    "PFAS materials in batteries must be substituted or used under derogation"
   ],
   "access": [
    "Without a derogation, products may not be placed on the EU market"
   ],
   "support": [],
   "actions": [
    "Confirm substitution plans with cell suppliers"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "PVDF, fluorinated electrolyte additives and separator coatings are directly affected",
   "compliance": [
    "If adopted, restricted fluorinated materials must stop being supplied to the EU within the transition period, unless derogation conditions are met"
   ],
   "access": [
    "Fluorinated materials without derogations lose the EU market"
   ],
   "support": [
    "Demand rises for fluorine-free binders and other substitutes"
   ],
   "actions": [
    "Speed up fluorine-free binder and alternative additive R&D",
    "Engage in SEAC and Commission decisions through associations"
   ],
   "segments": [
    "Cathode & anode materials",
    "Electrolyte / separators"
   ]
  },
  "solar": {
   "levelNote": "The universal PFAS restriction proposal covers fluoropolymers; PV backsheets and some encapsulation materials use them, and exemptions and transition periods are not yet settled",
   "segments": [
    "Cells and modules"
   ],
   "compliance": [],
   "access": [
    "Without an exemption, modules with fluorinated backsheets may need fluorine-free alternatives"
   ],
   "support": [],
   "actions": [
    "Inventory fluorinated materials in modules and assess fluorine-free backsheets"
   ]
  }
 },
 "lithium-clp": {
  "chain": "Lithium salts classified as Repr. 1A → occupational-health costs rise upstream and at EU materials and cell plants",
  "auto": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "Directly affects production, transport and EU use of lithium salts",
   "compliance": [
    "Once in force, lithium salts must be labelled and packaged as Repr. 1A and EU plants must tighten exposure controls"
   ],
   "access": [
    "May become a candidate for REACH authorisation or restriction, affecting long-term EU use"
   ],
   "support": [],
   "actions": [
    "Assess changes to labelling, transport and plant exposure controls"
   ],
   "segments": [
    "Mining & refining",
    "Cathode & anode materials"
   ]
  }
 },
 "espr": {
  "chain": "The digital product passport shares standards with the battery passport → carmakers' and storage companies' product-data systems must be compatible; steel and aluminium ecodesign rules feed into parts",
  "auto": {
   "levelNote": "Vehicles are not in the first wave, but passport and steel/aluminium rules flow through",
   "compliance": [],
   "access": [
    "Steel and aluminium ecodesign requirements will affect body and parts sourcing"
   ],
   "support": [],
   "actions": [
    "Watch the steel and aluminium delegated acts"
   ],
   "segments": [
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Non-battery parts of storage systems may be covered later",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Design battery-passport systems to the common DPP standards"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Steel and aluminium are priorities in the first working plan",
   "compliance": [],
   "access": [
    "Steel and aluminium ecodesign rules affect battery casing and structural materials"
   ],
   "support": [],
   "actions": [],
   "segments": [
    "Mining & refining"
   ]
  },
  "solar": {
   "levelNote": "Ecodesign and energy-labelling measures for PV modules and inverters are still being prepared under the Ecodesign Directive framework, and product passport and carbon-footprint requirements may follow",
   "segments": [
    "Cells and modules",
    "Inverters"
   ],
   "compliance": [
    "Once adopted, modules and inverters must meet efficiency, durability, repairability and information requirements"
   ],
   "access": [
    "If carbon-footprint thresholds are introduced, polysilicon and modules made with high-carbon power could be disadvantaged"
   ],
   "support": [],
   "actions": [
    "Track the draft PV ecodesign and energy-labelling measures",
    "Calculate module carbon footprints in advance"
   ]
  }
 },
 "emd-reg": {
  "chain": "Member states assess flexibility needs and set up support → storage assets gain revenue → demand for storage systems and cells grows",
  "auto": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Directly creates revenue mechanisms for storage",
   "compliance": [],
   "access": [],
   "support": [
    "Member states must assess flexibility needs and may set up support schemes for storage and demand response",
    "PPAs and two-way CfDs help storage projects lock in revenue and raise finance"
   ],
   "actions": [
    "Track flexibility assessments and storage schemes in key countries and prepare bids"
   ],
   "segments": [
    "Storage asset operation",
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Growing storage demand indirectly lifts materials demand",
   "compliance": [],
   "access": [],
   "support": [
    "Storage growth drives demand for LFP and other materials"
   ],
   "actions": [],
   "segments": [
    "Cathode & anode materials"
   ]
  },
  "solar": {
   "levelNote": "The electricity market design reform requires two-way contracts for difference for new direct price support from July 2027 and promotes long-term PPAs, changing solar project revenue models",
   "segments": [
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "PPAs and two-way CfDs give more stable long-term revenues"
   ],
   "actions": [
    "Assess how CfDs and PPAs affect project finance structures"
   ]
  }
 },
 "emd-dir": {
  "chain": "Energy sharing and fixed-price contracts gain legal status → home and community storage demand rises",
  "auto": {
   "levelNote": "Energy sharing lays groundwork for vehicle-grid integration",
   "compliance": [],
   "access": [],
   "support": [
    "Energy sharing and flexible contracts open room for V2G and similar services"
   ],
   "actions": [],
   "segments": [
    "Model & powertrain planning"
   ]
  },
  "storage": {
   "levelNote": "Benefits home and community storage",
   "compliance": [],
   "access": [],
   "support": [
    "Energy sharing (including shared storage) gains legal status, driving home and community storage"
   ],
   "actions": [
    "Track transposition in key countries and develop community storage offers"
   ],
   "segments": [
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "remit": {
  "chain": "Wholesale market reporting duties → own storage assets must report trades",
  "auto": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Own storage assets trading in wholesale markets must report",
   "compliance": [
    "Storage operators trading in EU wholesale markets must report transactions and are subject to ACER cross-border manipulation investigations"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Confirm reporting scope for own storage operations"
   ],
   "segments": [
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "dr-nc": {
  "chain": "Harmonised rules for demand response and storage in flexibility markets → storage and aggregators enter national markets more easily → EVs can join via aggregation too",
  "auto": {
   "levelNote": "EVs can provide flexibility via aggregators",
   "compliance": [],
   "access": [],
   "support": [
    "Common rules open space for smart charging and V2G in flexibility markets"
   ],
   "actions": [
    "Assess vehicle data interfaces for flexibility services"
   ],
   "segments": [
    "Model & powertrain planning"
   ]
  },
  "storage": {
   "levelNote": "Directly sets the bar for storage entering national flexibility markets",
   "compliance": [
    "Flexibility services require prequalification, metering and data exchange"
   ],
   "access": [],
   "support": [
    "Common rules lower barriers to balancing markets and widen revenue sources"
   ],
   "actions": [
    "Track adoption and assess EMS interfaces"
   ],
   "segments": [
    "Storage asset operation",
    "EMS/BMS",
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "gas-h2-dir": {
  "chain": "Hydrogen market framework → competition and complementarity with batteries in long-duration storage and trucks",
  "auto": {
   "levelNote": "Affects the long-term outlook for fuel-cell vehicles and refuelling",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Watch hydrogen vs battery competition in heavy trucks"
   ],
   "segments": [
    "Model & powertrain planning"
   ]
  },
  "storage": {
   "levelNote": "Hydrogen is an alternative route for long-duration storage",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "gas-h2-reg": {
  "chain": "Cross-border hydrogen network planning → almost no direct impact on the battery value chain",
  "auto": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "grids-tene": {
  "chain": "Storage enters cross-border infrastructure planning and funding → large storage projects can gain PCI status and finance",
  "auto": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Storage projects may gain PCI status and EU funding",
   "compliance": [],
   "access": [],
   "support": [
    "Storage more often listed as Projects of Common Interest, with CEF funding and fast permitting"
   ],
   "actions": [
    "Follow PCI selection for large storage opportunities"
   ],
   "segments": [
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "grids-permitting": {
  "chain": "Faster permitting for grids, storage and charging → storage plants and charging hubs get built faster → storage and EV demand grows",
  "auto": {
   "levelNote": "Faster charging permits support EV uptake",
   "compliance": [],
   "access": [],
   "support": [
    "Faster charging-infrastructure permitting helps EV sales"
   ],
   "actions": [],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Directly shortens storage permitting and grid connection",
   "compliance": [],
   "access": [],
   "support": [
    "Shorter permitting and connection deadlines; overriding public interest and tacit approval speed up projects",
    "Connection queues may move to maturity-based ranking"
   ],
   "actions": [
    "Track the trilogue outcome and adjust storage pipelines in key countries"
   ],
   "segments": [
    "Storage asset operation",
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "solar": {
   "levelNote": "Grid and permitting simplification shortens connection and permit times, easing the queue for solar projects",
   "segments": [
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Faster connection and permitting helps projects reach construction sooner"
   ],
   "actions": []
  }
 },
 "red3": {
  "chain": "Renewables targets and acceleration areas → faster permits for co-located storage; BMS data-access duty → batteries and storage systems must open data interfaces",
  "auto": {
   "levelNote": "EVs must open BMS data; renewable electricity in transport counts towards targets",
   "compliance": [
    "Article 20a requires EV manufacturers to give real-time access to basic BMS data (state of health, state of charge etc.) for owners and third parties"
   ],
   "access": [],
   "support": [
    "Renewable electricity in transport counts towards targets, supporting EVs and charging"
   ],
   "actions": [
    "Review vehicle BMS data interfaces and access rights"
   ],
   "segments": [
    "Model & powertrain planning"
   ]
  },
  "storage": {
   "levelNote": "Fast permits for co-located storage plus a BMS data-access duty",
   "compliance": [
    "Home and industrial batteries must give real-time access to basic BMS data"
   ],
   "access": [
    "Products without open BMS interfaces may fail requirements in some countries"
   ],
   "support": [
    "Storage co-located with renewables benefits from accelerated permitting"
   ],
   "actions": [
    "Review storage BMS interfaces and follow national transposition"
   ],
   "segments": [
    "Energy storage systems",
    "Storage asset operation",
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "solar": {
   "levelNote": "The revised Renewable Energy Directive raises the 2030 renewables target to 42.5% and sets acceleration areas and permit deadlines, directly shaping European solar demand",
   "segments": [
    "Project development and EPC",
    "Cells and modules"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Permits take no more than 12 months inside acceleration areas and 24 months outside; rooftop solar permits no more than 3 months"
   ],
   "actions": [
    "Track transposition and acceleration-area mapping in key member states"
   ]
  }
 },
 "eed": {
  "chain": "Energy-efficiency duties → EU plants must run energy management systems or audits",
  "auto": {
   "levelNote": "EU vehicle plants have efficiency duties",
   "compliance": [
    "EU plants run energy management systems or audits by energy-use size (exact thresholds to verify)"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Efficiency requirements (e.g. data centres) support C&I storage",
   "compliance": [],
   "access": [],
   "support": [
    "Efficiency and demand-side management requirements favour C&I storage"
   ],
   "actions": [],
   "segments": [
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "EU materials plants have efficiency duties",
   "compliance": [
    "EU plants meet efficiency duties by energy-use size"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Cathode & anode materials"
   ]
  }
 },
 "epbd": {
  "chain": "Buildings must provide charging points and solar → home charging and PV-plus-storage demand grows",
  "auto": {
   "levelNote": "Building charging and pre-cabling requirements support EV uptake",
   "compliance": [],
   "access": [],
   "support": [
    "Charging points and pre-cabling in new and renovated buildings lower charging barriers"
   ],
   "actions": [],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Drives home PV-plus-storage demand",
   "compliance": [],
   "access": [],
   "support": [
    "Rooftop solar obligations and zero-emission buildings drive home storage"
   ],
   "actions": [
    "Track national transposition and develop PV-plus-storage products"
   ],
   "segments": [
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "solar": {
   "levelNote": "Article 10 of the Energy Performance of Buildings Directive requires new public and non-residential buildings to be solar-ready by end-2026 and phases in rooftop solar by building type",
   "segments": [
    "Cells and modules",
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Demand for rooftop solar on new buildings and large existing public buildings rises over 2026–2030"
   ],
   "actions": [
    "Track national floor-area thresholds and timetables after transposition"
   ]
  }
 },
 "co2-cars": {
  "chain": "Fleet CO2 targets → carmakers' electrification pace → traction-battery orders → upstream materials demand",
  "auto": {
   "levelNote": "Directly sets carmakers' electrification targets and penalty risk",
   "compliance": [
    "New cars must cut CO2 by 55% and vans by 50% versus 2021 by 2030, with penalties per gram per vehicle above target"
   ],
   "access": [
    "Compliance is on the fleet average; too few EVs means penalties or buying credits"
   ],
   "support": [
    "Pooling with other carmakers spreads the compliance burden"
   ],
   "actions": [
    "Model the EV-share path to the targets and assess pooling"
   ],
   "segments": [
    "Model & powertrain planning",
    "Vehicle exports",
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "Sets long-term European demand for battery materials",
   "compliance": [],
   "access": [],
   "support": [
    "Electrification targets secure long-term European demand for battery materials"
   ],
   "actions": [
    "Update materials demand forecasts as targets change"
   ],
   "segments": [
    "Cathode & anode materials",
    "Precursors",
    "Mining & refining"
   ]
  }
 },
 "co2-flex-2025": {
  "chain": "Three-year averaging → short-term relief for carmakers → slower EV push and battery orders in 2025–2026",
  "auto": {
   "levelNote": "Directly eases 2025 compliance and penalty pressure",
   "compliance": [
    "Compliance assessed on 2025–2027 three-year average emissions"
   ],
   "access": [],
   "support": [
    "2025 overshoot can be offset in 2026–2027, reducing penalties or credit purchases"
   ],
   "actions": [
    "Re-plan EV launches for 2025–2027"
   ],
   "segments": [
    "Model & powertrain planning",
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "Slower short-term demand",
   "compliance": [],
   "access": [
    "2025–2026 battery-material demand may come in below expectations"
   ],
   "support": [],
   "actions": [
    "Adjust short-term production plans"
   ],
   "segments": [
    "Cathode & anode materials"
   ]
  }
 },
 "co2-revision-2035": {
  "chain": "2035 target cut from 100% to 90% and linked to ‘Made in Europe’ → carmakers keep room for PHEVs and range extenders → lower BEV battery demand expectations, advantage for European-made batteries → upstream demand mix shifts",
  "auto": {
   "levelNote": "Directly changes the post-2035 product roadmap",
   "compliance": [
    "From 2035 a 90% fleet reduction (lower options under discussion in Parliament), with the remainder offset by EU low-carbon steel and sustainable fuels (the Franco-German deal wants the offset conditions dropped)"
   ],
   "access": [
    "PHEV accounting and utility factors decide the compliance value of PHEVs",
    "Small EVs made in the EU earn super-credits; imported models do not"
   ],
   "support": [
    "Room for PHEVs and range extenders lowers the cost of full electrification"
   ],
   "actions": [
    "Plan post-2035 powertrain mix by scenario",
    "Assess EU production of small EVs to earn super-credits"
   ],
   "segments": [
    "Model & powertrain planning",
    "Vehicle exports",
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "A lower BEV share affects total materials demand and its mix",
   "compliance": [],
   "access": [
    "A lower BEV share reduces expected traction-battery materials demand"
   ],
   "support": [
    "The Battery Booster supports European battery production, driving local materials demand"
   ],
   "actions": [
    "Update demand forecasts by scenario"
   ],
   "segments": [
    "Cathode & anode materials",
    "Precursors",
    "Mining & refining"
   ]
  }
 },
 "afir": {
  "chain": "Member states must build charging and hydrogen networks → EVs become easier to use → demand for storage at charging hubs grows",
  "auto": {
   "levelNote": "Charging coverage directly affects EV sales; truck-charging targets affect electric trucks",
   "compliance": [],
   "access": [],
   "support": [
    "Fast and megawatt truck charging along the TEN-T reduces range anxiety for users and fleets",
    "Card payment and price transparency improve the charging experience"
   ],
   "actions": [
    "Track the end-2026 AFIR review and how truck-charging targets affect electric-truck plans"
   ],
   "segments": [
    "Vehicle exports",
    "Model & powertrain planning"
   ]
  },
  "storage": {
   "levelNote": "Demand for storage at charging hubs grows",
   "compliance": [],
   "access": [],
   "support": [
    "Fast and megawatt truck charging drives on-site storage (peak shaving, grid constraints)"
   ],
   "actions": [
    "Develop storage solutions for charging hubs"
   ],
   "segments": [
    "Energy storage systems",
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "cbam": {
  "chain": "Imported steel and aluminium need CBAM certificates → raw-material costs rise at EU vehicle and battery plants",
  "auto": {
   "levelNote": "Steel and aluminium for bodies and parts get more expensive",
   "compliance": [
    "EU plants importing steel and aluminium must declare via an authorised declarant and buy CBAM certificates"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Estimate CBAM costs of imported steel and aluminium and assess low-carbon sourcing"
   ],
   "segments": [
    "EU vehicle production",
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Steel and aluminium for cabinets and structures get more expensive",
   "compliance": [
    "Imported steel and aluminium for EU assembly must be declared"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Aluminium foil and battery-casing aluminium are affected",
   "compliance": [
    "Aluminium products (incl. foil) exported to the EU need embedded-emissions data"
   ],
   "access": [
    "High-carbon aluminium faces a growing cost disadvantage in the EU"
   ],
   "support": [
    "Low-carbon aluminium earns a premium"
   ],
   "actions": [
    "Calculate embedded emissions of exported aluminium and assess green-power aluminium"
   ],
   "segments": [
    "Cathode & anode materials",
    "Mining & refining"
   ]
  },
  "solar": {
   "levelNote": "PV modules themselves are outside CBAM, but separately imported aluminium frames and aluminium or steel mounting structures are aluminium or steel goods and need CBAM certificates",
   "segments": [
    "Project development and EPC"
   ],
   "compliance": [
    "Imports of aluminium and steel structures and frames must be declared by an authorised declarant with their embedded emissions"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check whether the tariff codes of mounting structures and frames fall within CBAM"
   ]
  }
 },
 "cbam-omnibus": {
  "chain": "50-tonne exemption → lower burden for small importers",
  "auto": {
   "levelNote": "Small steel and aluminium imports can be exempt",
   "compliance": [
    "Importers below 50 tonnes a year are exempt from CBAM"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Small imports can be exempt",
   "compliance": [
    "Importers below 50 tonnes a year are exempt from CBAM"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "cbam-downstream": {
  "chain": "CBAM extended to about 180 steel and aluminium downstream goods → imported parts (possibly battery casings and structures) need certificates → local sourcing gains",
  "auto": {
   "levelNote": "Many automotive steel and aluminium parts may be covered",
   "compliance": [
    "If covered, imported parts need embedded-emissions declarations and CBAM certificates (proposed from 2028)"
   ],
   "access": [
    "Imported steel and aluminium parts get more expensive versus EU sourcing"
   ],
   "support": [],
   "actions": [
    "Check imported parts against the downstream product list",
    "Assess local sourcing"
   ],
   "segments": [
    "EU vehicle production",
    "Supply-chain sourcing",
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Storage cabinets and structural parts may be covered",
   "compliance": [
    "If covered, imports need declarations and certificates"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check CN codes of steel and aluminium parts in storage systems"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "upstream": {
   "levelNote": "Aluminium foil, casings and similar materials may be covered",
   "compliance": [
    "If foil and similar items are covered, exports need embedded-emissions data"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check whether products are on the list"
   ],
   "segments": [
    "Cathode & anode materials"
   ]
  },
  "solar": {
   "levelNote": "The CBAM downstream extension targets steel- and aluminium-intensive downstream goods; whether PV structures or frames are included depends on the final list",
   "segments": [
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check the final list for mounting structures, frames and similar goods"
   ]
  }
 },
 "ets": {
  "chain": "Carbon prices raise power prices → higher energy costs at EU plants; ETS revenue funds the Innovation Fund → supports European battery projects",
  "auto": {
   "levelNote": "ETS2 raises fuel costs, indirectly supporting EVs",
   "compliance": [],
   "access": [],
   "support": [
    "ETS2 (buildings and road-transport fuels) raises running costs of combustion cars, making EVs more attractive"
   ],
   "actions": [],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Carbon prices increase power-price volatility and storage arbitrage value",
   "compliance": [],
   "access": [],
   "support": [
    "Carbon and power-price volatility raise arbitrage and peaking revenues",
    "The Innovation Fund can support storage manufacturing"
   ],
   "actions": [],
   "segments": [
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "EU materials plants bear carbon costs indirectly",
   "compliance": [
    "EU plants bear carbon costs via power prices; large combustion units may be covered directly"
   ],
   "access": [],
   "support": [
    "The Innovation Fund can support materials and recycling projects"
   ],
   "actions": [
    "Track relevant Innovation Fund calls"
   ],
   "segments": [
    "Cathode & anode materials",
    "Mining & refining"
   ]
  }
 },
 "ets-2026": {
  "chain": "Slower reduction factor after 2030 → lower carbon-price expectations and industrial power-price risk; new Industrial Decarbonisation Bank → funding for battery and materials projects",
  "auto": {
   "levelNote": "Affects ETS2 and long-term fuel-cost expectations",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Carbon-price expectations affect power prices and storage revenues",
   "compliance": [],
   "access": [
    "Lower carbon-price expectations may reduce power-price volatility and arbitrage"
   ],
   "support": [],
   "actions": [],
   "segments": [
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "The Industrial Decarbonisation Bank may fund materials projects",
   "compliance": [],
   "access": [],
   "support": [
    "Industrial Decarbonisation Bank (2031–2040, about €100 billion) with an ETS investment booster meanwhile"
   ],
   "actions": [
    "Track the bank's eligibility rules"
   ],
   "segments": [
    "Cathode & anode materials",
    "Recycling & recycled materials"
   ]
  }
 },
 "ev-duties": {
  "chain": "Countervailing duties on Chinese-made EVs → Chinese carmakers speed up EU plants → battery makers follow to supply locally; industry calls for a separate probe into the battery chain",
  "auto": {
   "levelNote": "Directly raises import costs of Chinese-made EVs",
   "compliance": [
    "Chinese-made battery-electric cars pay company-specific duties of 7.8%–35.3% (on top of 10% customs duty) for five years"
   ],
   "access": [
    "Chinese-made EVs lose price competitiveness"
   ],
   "support": [
    "Models built in the EU are not subject to the duties"
   ],
   "actions": [
    "Assess EU plants or local assembly",
    "Track price-undertaking negotiations"
   ],
   "segments": [
    "Vehicle exports",
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "upstream": {
   "levelNote": "Risk of a separate investigation into batteries and materials",
   "compliance": [],
   "access": [
    "Industry is calling for anti-subsidy probes into cells and cathode/anode materials — a trade-defence risk"
   ],
   "support": [],
   "actions": [
    "Track any new trade-defence investigation"
   ],
   "segments": [
    "Cathode & anode materials",
    "Precursors"
   ]
  }
 },
 "cra": {
  "chain": "Connected products need cybersecurity compliance for CE marking → connected equipment beyond the vehicle (chargers, storage, BMS/EMS) must comply; vehicles fall under type-approval rules",
  "auto": {
   "levelNote": "Vehicles are out of scope, but home chargers and other connected accessories are in",
   "compliance": [
    "Home chargers and app-linked connected accessories sold by carmakers must meet CRA requirements"
   ],
   "access": [
    "Non-compliant connected accessories cannot carry the CE mark"
   ],
   "support": [],
   "actions": [
    "List connected products beyond the vehicle"
   ],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Connected storage systems and BMS/EMS software are directly covered",
   "compliance": [
    "From 11 Sep 2026 actively exploited vulnerabilities and severe incidents must be reported; from 11 Dec 2027 new products must meet essential cybersecurity requirements (incl. SBOM, security updates)"
   ],
   "access": [
    "Non-compliant connected storage products cannot carry the CE mark; storage power conversion or EMS classed as Class II need third-party assessment"
   ],
   "support": [
    "CRA compliance helps address European customers' cybersecurity concerns about Chinese equipment"
   ],
   "actions": [
    "Set up a PSIRT and vulnerability reporting",
    "Define support periods and SBOM"
   ],
   "segments": [
    "Energy storage systems",
    "EMS/BMS",
    "Residential / C&I storage"
   ]
  },
  "upstream": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "solar": {
   "levelNote": "Connected PV inverters are products with digital elements and must meet essential cybersecurity requirements; an EU expert group has recommended classifying inverters as Class II important products requiring third-party assessment",
   "segments": [
    "Inverters"
   ],
   "compliance": [
    "From 11 September 2026, actively exploited vulnerabilities and severe incidents must be reported within 24 hours",
    "From 11 December 2027, new inverters must meet secure-by-design, vulnerability-handling and security-update requirements and carry CE marking"
   ],
   "access": [
    "If inverters become Class II important products, a notified body must assess them, adding time and cost"
   ],
   "support": [],
   "actions": [
    "Set up vulnerability disclosure and security-update processes",
    "Review data flows and access controls for remote monitoring and firmware updates"
   ]
  }
 },
 "cra-important": {
  "chain": "Important and critical product list → decides the conformity route for connected equipment → affects certification cost and time for storage and chargers",
  "auto": {
   "levelNote": "Concerns connected products such as chargers",
   "compliance": [
    "Check connected accessories against the list to fix the assessment route"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Decides the assessment route for connected storage components",
   "compliance": [
    "Check products against the 28 technical descriptions; Class II needs third-party assessment"
   ],
   "access": [
    "Class II products need notified-body assessment before CE marking"
   ],
   "support": [],
   "actions": [
    "Book notified-body capacity early"
   ],
   "segments": [
    "Energy storage systems",
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "nis2": {
  "chain": "Energy and manufacturing entities must meet cybersecurity duties → EU entities of storage operators, carmakers and battery makers must register and report → security requirements flow to equipment suppliers",
  "auto": {
   "levelNote": "Motor-vehicle manufacturing is an Annex II ‘other critical sector’",
   "compliance": [
    "EU entities of medium and large carmakers are important entities: registration, risk management and incident reporting"
   ],
   "access": [
    "Carmakers will pass supply-chain security requirements to parts and battery suppliers"
   ],
   "support": [],
   "actions": [
    "Confirm registration duties of EU subsidiaries in each country"
   ],
   "segments": [
    "EU vehicle production",
    "Supply-chain sourcing"
   ]
  },
  "storage": {
   "levelNote": "Storage operators and aggregators are essential entities in the energy sector",
   "compliance": [
    "Storage operators and aggregators must implement risk management and incident reporting (24-hour early warning, 72-hour notification)"
   ],
   "access": [
    "Grid and energy customers will demand cybersecurity assurances from storage suppliers, affecting tender wins"
   ],
   "support": [],
   "actions": [
    "Build a cybersecurity management system (e.g. ISO 27001) and prepare supply-chain security questionnaires"
   ],
   "segments": [
    "Storage asset operation",
    "Energy storage systems",
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "Mainly indirect through customer requirements",
   "compliance": [],
   "access": [
    "Large customers may require basic cybersecurity from materials suppliers"
   ],
   "support": [],
   "actions": [],
   "segments": [
    "Cathode & anode materials"
   ]
  },
  "solar": {
   "levelNote": "Electricity undertakings, including generators and storage operators, are essential entities; manufacturers of electrical equipment are important entities, so inverter makers' EU subsidiaries above the size thresholds have cybersecurity duties",
   "segments": [
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [
    "Apply risk-management measures and give early warning of significant incidents within 24 hours"
   ],
   "access": [
    "Operators will ask inverter suppliers to support supply-chain security reviews"
   ],
   "support": [],
   "actions": [
    "Check whether EU subsidiaries are important entities and register where required"
   ]
  }
 },
 "nccs": {
  "chain": "Entities affecting cross-border electricity flows apply extra controls → large storage and grid customers pass requirements to equipment suppliers",
  "auto": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "storage": {
   "levelNote": "Large storage operators may be identified as high-impact entities",
   "compliance": [
    "Storage operators identified as high- or critical-impact entities must apply extra security controls"
   ],
   "access": [
    "Customers will require storage equipment to meet the code's controls and supply-chain security"
   ],
   "support": [],
   "actions": [
    "Prepare a description of security controls for grid customers"
   ],
   "segments": [
    "Storage asset operation",
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "csa": {
  "chain": "Voluntary cybersecurity certification → usable as proof of compliance under the CRA and other laws",
  "auto": {
   "levelNote": "Certification can prove connected-product compliance",
   "compliance": [],
   "access": [],
   "support": [
    "EU cybersecurity certification can serve as proof of compliance"
   ],
   "actions": [],
   "segments": [
    "Vehicle exports"
   ]
  },
  "storage": {
   "levelNote": "Certification can prove compliance of connected storage",
   "compliance": [],
   "access": [],
   "support": [
    "EU cybersecurity certification can serve as CRA proof of compliance"
   ],
   "actions": [],
   "segments": [
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "csa2": {
  "chain": "High-risk suppliers and key ICT assets designated → energy equipment (inverters, storage EMS, charging-management platforms) may be restricted → Chinese storage companies' and carmakers' connected products risk exclusion",
  "auto": {
   "levelNote": "Connected-vehicle and charging-management platforms could be included",
   "compliance": [],
   "access": [
    "If connected-vehicle or charging-management platforms are listed as key ICT assets, suppliers from designated countries may be restricted (the proposal focuses on telecoms and energy)"
   ],
   "support": [],
   "actions": [
    "Track the key-asset list and high-risk supplier criteria"
   ],
   "segments": [
    "Vehicle exports",
    "Model & powertrain planning"
   ]
  },
  "storage": {
   "levelNote": "Storage EMS and power conversion may be listed as key ICT assets",
   "compliance": [],
   "access": [
    "Suppliers from designated countries may be excluded from procurement, EU-funded projects and certification, and face phase-out",
    "The Commission already barred EU funding for PV projects with high-risk-supplier inverters; similar steps may extend to storage"
   ],
   "support": [],
   "actions": [
    "Assess localisation: EU data storage, local operations and software control",
    "Prepare product-security evidence"
   ],
   "segments": [
    "Energy storage systems",
    "EMS/BMS",
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "Essentially no direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "solar": {
   "levelNote": "The Cybersecurity Act revision (COM(2026) 11) would let the Commission designate high-risk suppliers and restrict their components in key ICT assets; the EU has already flagged PV inverters as a high-risk dependency",
   "segments": [
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [
    "If Chinese inverter makers are designated high-risk, their products could be excluded from key assets; the reach depends on the final text",
    "A Parliament draft report would move from country-based to company-by-company assessment, so the effect on individual firms remains uncertain"
   ],
   "support": [],
   "actions": [
    "Track Parliament and Council positions and assess the risk of designation",
    "Prepare verifiable safeguards such as data localisation and remote-access controls"
   ]
  }
 },
 "ai-act": {
  "chain": "High-risk AI needs conformity assessment → safety-related AI in storage EMS and AI in carmakers' plants and hiring need assessment",
  "auto": {
   "levelNote": "AI in vehicles falls under type approval, but AI in plants and management is covered",
   "compliance": [
    "AI that is a safety component of factory machinery falls under Annex I high-risk obligations (from 2 Aug 2028); AI CV screening for EU hiring is high-risk",
    "Since 2 Feb 2025 EU entities must ensure staff AI literacy"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Inventory AI used in plants and management processes"
   ],
   "segments": [
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "AI with safety functions in storage EMS may be high-risk",
   "compliance": [
    "AI used as a safety component of electricity critical infrastructure is Annex III high-risk (from 2 Dec 2027)"
   ],
   "access": [
    "High-risk AI functions need conformity assessment"
   ],
   "support": [],
   "actions": [
    "Assess whether EMS AI functions are safety components"
   ],
   "segments": [
    "EMS/BMS",
    "Storage asset operation"
   ]
  },
  "upstream": {
   "levelNote": "Factory AI such as inspection may be covered",
   "compliance": [
    "AI that is a safety component of machinery in EU plants falls under Annex I high-risk obligations"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Cathode & anode materials"
   ]
  }
 },
 "ai-omnibus": {
  "chain": "High-risk AI obligations postponed by 12–16 months → more preparation time for carmakers and storage companies",
  "auto": {
   "levelNote": "High-risk obligations postponed",
   "compliance": [
    "Annex I high-risk obligations postponed to 2 Aug 2028"
   ],
   "access": [],
   "support": [
    "More preparation time"
   ],
   "actions": [],
   "segments": [
    "EU vehicle production"
   ]
  },
  "storage": {
   "levelNote": "High-risk obligations postponed",
   "compliance": [
    "Annex III high-risk obligations postponed to 2 Dec 2027"
   ],
   "access": [],
   "support": [
    "More preparation time"
   ],
   "actions": [],
   "segments": [
    "EMS/BMS"
   ]
  },
  "upstream": {
   "levelNote": "No direct impact",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  }
 },
 "uk-zev": {
  "chain": "Rising ZEV shares → carmakers must sell more BEVs or buy credits → BEV and battery demand is underpinned and credits change hands between carmakers",
  "auto": {
   "levelNote": "Manufacturers registering new vehicles in the UK carry annual quota obligations",
   "segments": [
    "Vehicle exports",
    "UK sales"
   ],
   "compliance": [
    "Zero-emission share of new registrations must meet the target each year: cars 33% in 2026, 80% in 2030; shortfalls cost £12,000 per car",
    "Comply via banking, borrowing, CO2 conversion and trading; report registration data as required"
   ],
   "access": [
    "Chinese brands with BEV-heavy line-ups face little pressure and can sell surplus credits",
    "Carmakers relying on ICE and hybrids must buy credits or pay, which may reduce ICE supply in the UK"
   ],
   "support": [
    "Credit trading gives BEV makers extra revenue and pricing room in the UK"
   ],
   "actions": [
    "Estimate annual saleable credits and price range; negotiate credit sales with legacy carmakers",
    "Track the 2026 review for any change to post-2027 targets"
   ]
  },
  "upstream": {
   "levelNote": "Indirect: the policy basis for UK EV output and battery demand",
   "segments": [
    "Cathode/anode materials",
    "Lithium salts"
   ],
   "compliance": [],
   "access": [
    "The mandate underpins UK battery demand, but local cell capacity is limited, so material demand largely shows up as imported vehicles and batteries"
   ],
   "support": [],
   "actions": [
    "Watch local material sourcing needs of UK battery plants"
   ]
  }
 },
 "uk-ecg": {
  "chain": "Grant banded by production emissions → carmakers ask battery suppliers for cell-site and power data → low-carbon cells and assembly sites gain a price edge",
  "auto": {
   "levelNote": "Decides whether BEV models under £37,000 get up to £3,750",
   "segments": [
    "Vehicle exports",
    "UK sales"
   ],
   "compliance": [
    "Apply to OZEV model by model with type-approval, warranty, degradation and production-emissions evidence (in English)",
    "The manufacturer needs a verified SBTi target or TPI Level 4+"
   ],
   "access": [
    "Models whose assembly or cell site exceeds the thresholds get no grant and lose out in their price segment"
   ],
   "support": [
    "Eligible models get £1,500–£3,750, directly cutting the buyer's cost"
   ],
   "actions": [
    "Assess eligibility and band for each model; adjust sourcing sites where needed",
    "Seek SBTi validation or a higher TPI score early"
   ]
  },
  "upstream": {
   "levelNote": "Indirect: the grant looks at the cell production site; material-stage emissions are not in the thresholds yet",
   "segments": [
    "Cathode/anode materials"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "If cell makers shift to low-carbon sites, local material supply may follow"
   ],
   "actions": [
    "Watch customers' plans to move cell capacity to low-carbon locations"
   ]
  }
 },
 "uk-roo": {
  "chain": "Stricter rules of origin → carmakers need UK/EU-originating packs and cells → vehicles with imported Asian cells face a 10% tariff and demand for local battery capacity rises",
  "auto": {
   "levelNote": "EVs built in the UK or EU and sold across the Channel are directly affected",
   "segments": [
    "EU vehicle production",
    "UK sales",
    "Supply-chain sourcing"
   ],
   "compliance": [
    "From 2027 check each model's origin under the final rules and issue origin statements to importers"
   ],
   "access": [
    "Models with non-originating batteries lose zero tariffs between the UK and EU and pay 10%"
   ],
   "support": [
    "Models with locally sourced batteries keep zero tariffs"
   ],
   "actions": [
    "Finish origin calculations for current models before end-2026",
    "Agree post-2027 localised supply with battery suppliers"
   ]
  },
  "storage": {
   "levelNote": "The rules target vehicles and traction batteries; stationary storage batteries fall outside these specific rules",
   "segments": [
    "Storage integration"
   ],
   "compliance": [],
   "access": [
    "Stationary batteries follow general rules of origin; limited impact (to be verified)"
   ],
   "support": [],
   "actions": []
  },
  "upstream": {
   "levelNote": "Battery origin calculations reach back to key components such as cathode active materials",
   "segments": [
    "Cathode materials",
    "Cell components"
   ],
   "compliance": [
    "Supplying UK/EU battery plants may require material-origin and value data"
   ],
   "access": [
    "Local UK/EU materials help customers' batteries qualify as originating"
   ],
   "support": [
    "Local material capacity in the UK or EU can win orders"
   ],
   "actions": [
    "Understand what data customers need for origin calculations under the final rules"
   ]
  }
 },
 "uk-cbam": {
  "chain": "Imported aluminium and steel taxed on embodied emissions → higher input costs for UK processors → low-carbon or EU-sourced materials become more competitive",
  "auto": {
   "levelNote": "Vehicles and parts are out of scope; UK plants importing steel and aluminium are affected",
   "segments": [
    "UK vehicle production",
    "Supply-chain sourcing"
   ],
   "compliance": [],
   "access": [
    "Higher cost of imported steel and aluminium for UK plants"
   ],
   "support": [],
   "actions": [
    "Check CBAM scope of inputs imported by UK plants"
   ]
  },
  "storage": {
   "levelNote": "Storage products are out of scope; imported steel structures or aluminium are affected",
   "segments": [
    "Storage integration"
   ],
   "compliance": [],
   "access": [
    "Steel structures for containerised storage may be in scope if imported separately (to be verified)"
   ],
   "support": [],
   "actions": []
  },
  "upstream": {
   "levelNote": "Aluminium and steel products exported to the UK are directly affected",
   "segments": [
    "Aluminium foil/products",
    "Steel",
    "Exports to the UK"
   ],
   "compliance": [
    "Provide UK importers with embodied-emissions data calculated under UK rules, verified where required",
    "Overseas installations must monitor emissions per HMRC guidance"
   ],
   "access": [
    "Without actual data, default values apply and price competitiveness falls",
    "EU goods will be exempt, widening the relative disadvantage"
   ],
   "support": [],
   "actions": [
    "Set up emissions monitoring for UK-bound products per HMRC guidance",
    "Agree emissions data and cost sharing with UK customers"
   ]
  }
 },
 "uk-ets-link": {
  "chain": "UK–EU ETS link → UK carbon price aligns with the EU and both sides exempt each other from CBAM → UK steel and aluminium enter the EU CBAM-free, raising the UK's value as an EU-facing base",
  "auto": {
   "levelNote": "Vehicle assembly is outside ETS coverage; effects show up in power and steel/aluminium costs",
   "segments": [
    "UK vehicle production"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "UK-made steel and aluminium parts exported to the EU are exempt from the EU CBAM"
   ],
   "actions": []
  },
  "storage": {
   "levelNote": "Indirect: carbon prices affect UK power prices and arbitrage",
   "segments": [
    "Storage operation"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Higher carbon prices usually widen peak/off-peak spreads, helping storage revenue (indirect)"
   ],
   "actions": []
  },
  "upstream": {
   "levelNote": "UK aluminium and steel exported to the EU will be exempt from the EU CBAM",
   "segments": [
    "Aluminium",
    "Steel",
    "UK plants"
   ],
   "compliance": [],
   "access": [
    "CBAM goods made in the UK gain a cost edge in the EU; direct exports from China get no such exemption"
   ],
   "support": [
    "UK aluminium or steel processing can serve both UK and EU markets"
   ],
   "actions": [
    "Assess the UK as an EU-facing materials processing base"
   ]
  }
 },
 "uk-batteries": {
  "chain": "Old GB rules and EU rules in NI coexist → battery makers run two compliance tracks → a UK-wide regime would align with the EU Regulation",
  "auto": {
   "levelNote": "Carmakers carry producer responsibility when they place traction batteries on the market",
   "segments": [
    "Vehicle exports",
    "UK sales"
   ],
   "compliance": [
    "When selling EVs in the UK, meet producer registration and take-back duties for the traction battery (depending on import set-up)",
    "Sales in Northern Ireland must meet the EU Batteries Regulation"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Confirm which UK importer or representative carries battery producer responsibility"
   ]
  },
  "storage": {
   "levelNote": "Storage batteries are industrial batteries and directly regulated",
   "segments": [
    "Storage integration",
    "Residential/C&I storage",
    "Exports to the UK"
   ],
   "compliance": [
    "Great Britain: register as an industrial battery producer and meet take-back duties",
    "Northern Ireland: meet EU safety, performance and passport requirements for stationary storage"
   ],
   "access": [
    "A UK-wide regime may add EU-style safety and performance requirements for stationary storage"
   ],
   "support": [],
   "actions": [
    "Track the UK-wide consultation and assess new requirements for storage products"
   ]
  },
  "upstream": {
   "levelNote": "Indirect: recycled-content and due-diligence rules, if introduced, would reach materials",
   "segments": [
    "Recycling",
    "Cathode/anode materials"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Watch whether the UK-wide regime includes minimum recycled content and due diligence"
   ]
  }
 },
 "uk-dpr": {
  "chain": "UK explores a product passport → interoperable with the EU means one data set for both → a separate format means two data sets along the chain",
  "auto": {
   "levelNote": "May cover product information for vehicles and batteries",
   "segments": [
    "Vehicle exports"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the government response"
   ]
  },
  "storage": {
   "levelNote": "Storage batteries also need passports; a separate UK format would add data work",
   "segments": [
    "Storage integration"
   ],
   "compliance": [],
   "access": [
    "A separate UK format may need an extra data system"
   ],
   "support": [],
   "actions": [
    "Track the government response"
   ]
  },
  "upstream": {
   "levelNote": "Passport data ultimately traces material origin and carbon footprint",
   "segments": [
    "Cathode/anode materials"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  }
 },
 "uk-product-reg": {
  "chain": "UK keeps recognising CE and can follow EU rules → EU compliance files work in Great Britain → less duplicate certification",
  "auto": {
   "levelNote": "Vehicles use type approval; the Act mainly affects parts and charging equipment",
   "segments": [
    "Parts",
    "Charging equipment"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "CE files for parts and chargers can be used in Great Britain (depending on area)"
   ],
   "actions": []
  },
  "storage": {
   "levelNote": "Storage systems fall under product rules such as electrical safety and EMC",
   "segments": [
    "Storage integration",
    "Residential/C&I storage"
   ],
   "compliance": [
    "Check marking requirements in Great Britain for each area (low voltage, EMC, radio, etc.)"
   ],
   "access": [],
   "support": [
    "CE remains recognised, so EU certification can be reused"
   ],
   "actions": [
    "Check the government's sector-by-sector list item by item"
   ]
  }
 },
 "uk-minerals": {
  "chain": "UK pushes domestic processing and recycling and limits single-source supply → backed projects favour diversified sourcing → Chinese material companies may need different partnership or investment models",
  "auto": {
   "levelNote": "Indirect effect on battery raw-material sourcing",
   "segments": [
    "Supply-chain sourcing"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "storage": {
   "levelNote": "Indirect effect on battery raw-material sourcing",
   "segments": [
    "Material sourcing"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "upstream": {
   "levelNote": "Directly shapes the UK market and investment climate for lithium, nickel, cobalt and graphite",
   "segments": [
    "Lithium salts",
    "Cathode/anode materials",
    "Recycling",
    "UK plants"
   ],
   "compliance": [],
   "access": [
    "The 60% single-country cap implies policy pressure on the share of Chinese supply"
   ],
   "support": [
    "UK processing or recycling capacity can apply to the minerals fund, DRIVE35 and power-cost relief"
   ],
   "actions": [
    "Assess policy support for UK processing or recycling projects",
    "Watch sourcing requirements in government-backed projects"
   ]
  }
 },
 "uk-drive35": {
  "chain": "Public funding for ZEV and battery manufacturing → lower cost of building in the UK → with rules of origin, attracts local battery and material capacity",
  "auto": {
   "levelNote": "UK vehicle and component investments can apply for grants",
   "segments": [
    "UK vehicle production",
    "Components"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "ZEV models and key component lines can apply"
   ],
   "actions": [
    "Assess funding for UK production projects"
   ]
  },
  "storage": {
   "levelNote": "Focused on automotive; storage projects are generally out of scope",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "upstream": {
   "levelNote": "Materials and critical-mineral projects are also eligible",
   "segments": [
    "Lithium salts",
    "Cathode/anode materials",
    "UK plants"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "The Cornwall lithium project has been funded"
   ],
   "actions": [
    "Assess DRIVE35 conditions for UK materials projects"
   ]
  }
 },
 "uk-esa": {
  "chain": "UK sets common cybersecurity and grid rules for smart home batteries and chargers → integrators and charger makers need UK-specific compliance → compliance becomes a barrier to the UK residential market",
  "auto": {
   "levelNote": "Mainly home chargers; affects carmakers selling own-brand chargers",
   "segments": [
    "Charging equipment"
   ],
   "compliance": [
    "Own-brand home chargers must meet smart-charging and cybersecurity requirements"
   ],
   "access": [],
   "support": [],
   "actions": []
  },
  "storage": {
   "levelNote": "Home and small C&I storage are directly regulated",
   "segments": [
    "Residential/C&I storage",
    "Storage integration",
    "Exports to the UK"
   ],
   "compliance": [
    "Storage sold with smart functionality must meet smart, cybersecurity (including remote-control security) and grid-stability requirements",
    "Keep and provide evidence of compliance"
   ],
   "access": [
    "Non-compliant smart storage products cannot be sold in the UK"
   ],
   "support": [
    "Common rules help home storage join demand-response and flexibility markets"
   ],
   "actions": [
    "Assess product cybersecurity and remote-control design against the draft",
    "Track implementation dates in the final regulations"
   ]
  }
 },
 "uk-ldes": {
  "chain": "Revenue floor lowers LDES investment risk → long-duration projects accelerate → storage technology paths diverge",
  "storage": {
   "levelNote": "Shapes UK storage technology mix and project revenue",
   "segments": [
    "Storage integration",
    "Utility-scale storage"
   ],
   "compliance": [],
   "access": [
    "Eligibility requires a minimum duration; standard lithium projects are generally out of scope (to be verified)"
   ],
   "support": [
    "Qualifying LDES projects get long-term revenue certainty"
   ],
   "actions": [
    "Check whether long-duration products meet the criteria",
    "Watch the next application window"
   ]
  },
  "upstream": {
   "levelNote": "Indirect: may lift demand for long-duration storage materials such as vanadium",
   "segments": [
    "Other materials"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  }
 },
 "in-pli-acc": {
  "chain": "Cell subsidies tied to value addition → awardees must source materials and equipment in India → the opportunity for Chinese firms shifts from selling cells to selling technology, equipment and materials",
  "auto": {
   "levelNote": "Shapes when Indian EV makers can source cells locally",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "When planning battery sourcing for India, assess when local cells become available"
   ],
   "level": "medium"
  },
  "storage": {
   "levelNote": "The scheme also covers cells used for storage",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Combine with the storage VGF domestic-content rule when planning Indian supply"
   ],
   "level": "medium"
  },
  "upstream": {
   "levelNote": "The 60% value-addition target pulls cathode, anode and electrolyte sourcing into India",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess a materials plant or joint venture in India"
   ],
   "level": "medium"
  }
 },
 "in-pm-edrive": {
  "chain": "Subsidies tied to PMP localisation → OEMs must make packs and motors in India → Chinese firms take part mainly via components, technology and joint ventures",
  "auto": {
   "levelNote": "Decides whether EV models in India get subsidies",
   "segments": [],
   "compliance": [],
   "access": [
    "Chinese brands must localise key parts to join e-bus and e-truck subsidies"
   ],
   "support": [],
   "actions": [
    "Cost out localisation against the PMP list",
    "Track remaining funds (the scheme closes when they run out)"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Indirectly drives local pack assembly",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "in-spmepci": {
  "chain": "Investment pledge for low-duty imports → 50% value addition within five years → imports are a bridge to local production",
  "auto": {
   "levelNote": "Sets duty and investment terms for premium EVs entering India",
   "segments": [],
   "compliance": [],
   "access": [
    "EVs imported outside the scheme still pay 70–110% duty"
   ],
   "support": [],
   "actions": [
    "Weigh an application, or waiting for revisions, against FDI-approval feasibility"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "in-bess-vgf": {
  "chain": "Storage subsidies tied to 40% domestic content → developers prefer locally assembled systems → Chinese storage firms must assemble locally or form JVs",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Decides access to India's funded storage projects",
   "segments": [],
   "compliance": [],
   "access": [
    "Fully imported systems will rarely meet the DCR"
   ],
   "support": [
    "Partnering Indian integrators or developers can tap the 30 GWh pipeline"
   ],
   "actions": [
    "Set up pack and system integration lines in India",
    "Track how domestic content is calculated and the first tender documents"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "in-pn3": {
  "chain": "Chinese capital needs prior approval → direct plants are hard → licensing, minority stakes and equipment supply become the main routes",
  "auto": {
   "levelNote": "Chinese carmakers' investment needs case-by-case approval",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Allow for approval time before any Indian JV"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "Local storage assembly needs approval first",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Design partnership structures around the storage VGF domestic-content rule"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Applies equally to materials plants",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "high"
  }
 },
 "in-customs": {
  "chain": "Duty-free equipment, high duty on finished goods → making in India beats importing → more room for equipment and technology exports",
  "auto": {
   "levelNote": "High vehicle duties favour local assembly",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "Duty-free storage-cell machinery helps local storage cell production",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "upstream": {
   "levelNote": "Duty-free mineral processing equipment helps local processing",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  }
 },
 "in-bwmr": {
  "chain": "Importers carry recycling and recycled-content targets → recycling must happen in India → recycling becomes another localisation step",
  "auto": {
   "levelNote": "Applies to traction batteries in vehicles",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "Industrial batteries, including storage, are covered",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "upstream": {
   "levelNote": "Creates demand for local recycling and recovered materials",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess recycling or black-mass processing ventures in India"
   ],
   "level": "medium"
  }
 },
 "in-ais156": {
  "chain": "Mandatory battery safety standards → type approval needs battery tests → suppliers must support local testing",
  "auto": {
   "levelNote": "Part of EV type approval",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "in-repm": {
  "chain": "Subsidised local magnet capacity → Indian motor makers shift to local supply → Chinese magnet exports face substitution",
  "auto": {
   "levelNote": "Affects traction-motor magnet supply",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Targets the rare earth magnet chain directly",
   "segments": [],
   "compliance": [],
   "access": [
    "Chinese magnet exports to India may lose share over time"
   ],
   "support": [],
   "actions": [
    "Track the awards and awardees' technology needs"
   ],
   "level": "high"
  }
 },
 "in-pli-auto": {
  "chain": "Incentives tied to 50% value addition → OEMs and suppliers expand in India → local supply chain deepens",
  "auto": {
   "levelNote": "EV models need 50% value addition to qualify",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Plan Indian sourcing against the 50% threshold"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "id-tkdn-ev": {
  "chain": "Rising TKDN thresholds → OEMs must use Indonesian batteries and parts → batteries and materials must form a full chain in Indonesia",
  "auto": {
   "levelNote": "Decides whether EVs sold in Indonesia get tax incentives",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Plan local sourcing for the 40% → 60% → 80% path"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Pulls nickel-based materials processing into Indonesia",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  }
 },
 "id-cbu": {
  "chain": "Duty-free imports for a production pledge → 1:1 output due in 2026–2027 → Chinese carmakers speed up Indonesian plants",
  "auto": {
   "levelNote": "Directly binds carmakers that used the incentive",
   "segments": [],
   "compliance": [
    "Produce in Indonesia 1:1 with imports in 2026–2027 at the required TKDN"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check output against guarantees and secure capacity early"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "id-ev-tax": {
  "chain": "VAT relief favours nickel batteries → OEMs lean to NMC → strengthens Indonesia's nickel-to-battery chain",
  "auto": {
   "levelNote": "Sets the tax burden on EVs sold in Indonesia",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Supports demand for Indonesian nickel intermediates and NMC materials",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  }
 },
 "id-nickel-ban": {
  "chain": "Ore export ban → smelting and intermediates done locally → Chinese materials firms cluster in Indonesia",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Core policy for nickel intermediates and precursor supply",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess policy risk on Indonesian smelting and precursor projects"
   ],
   "level": "high"
  }
 },
 "id-rkab": {
  "chain": "Quota cuts → ore shortage and higher prices → smelter margins squeezed, integration upstream gains value",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Directly affects ore supply for smelters in Indonesia",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Lock in long-term ore supply and consider moving upstream into mines"
   ],
   "level": "high"
  }
 },
 "id-royalty": {
  "chain": "Higher royalties → costlier ore and intermediates → higher floor for battery-grade nickel",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Directly raises costs for Indonesian nickel projects",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Build progressive rates and a possible further rise into project models"
   ],
   "level": "high"
  }
 },
 "id-dhe": {
  "chain": "Export proceeds retained onshore → project cash locked up → higher financing costs",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Directly hits cash flow of Indonesian nickel projects",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Cost the retained funds and use tools such as deposit-backed loans"
   ],
   "level": "high"
  }
 },
 "id-eu-cepa": {
  "chain": "FTA cuts tariffs → Indonesian battery materials compete better in the EU → Indonesian plants can serve Europe",
  "auto": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "storage": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "Indonesian nickel intermediates and precursors to the EU may benefit",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check battery-material rules of origin once the text is published"
   ],
   "level": "medium"
  }
 },
 "id-solar-100gw": {
  "chain": "State-driven village solar-plus-storage → large storage procurement → local content and financing decide Chinese participation",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Direct solar-plus-storage demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the presidential regulation and local-content rules",
    "Build ties with state firms and the cooperative network"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "solar": {
   "levelNote": "Indonesia's 100 GW solar plan is one of the largest sources of solar demand in Southeast Asia, combined with TKDN local-content requirements",
   "segments": [
    "Cells and modules",
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [
    "Government and state-owned projects require modules to meet TKDN local content, limiting imports"
   ],
   "support": [],
   "actions": [
    "Assess module capacity and TKDN certification in Indonesia"
   ]
  }
 },
 "vn-auto-parts": {
  "chain": "0% parts duty for local assembly → OEMs assemble in Vietnam → local parts supply develops",
  "auto": {
   "levelNote": "Sets parts costs for local assembly in Vietnam",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check volume thresholds and assess CKD assembly"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "vn-reg-fee": {
  "chain": "Zero registration fee → EV price edge → rising EV demand in Vietnam",
  "auto": {
   "levelNote": "Directly lowers EV purchase costs",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [
    "Imported and locally assembled Chinese models both qualify"
   ],
   "actions": [],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "vn-sct": {
  "chain": "Low excise extended to end-2030 → stable EV tax costs → supports demand",
  "auto": {
   "levelNote": "Directly affects EV prices",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Price 2027–2030 at 3% and plan for the rise to 11% in 2031"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "vn-hanoi": {
  "chain": "Curbs on fuel motorbikes → shift to e-two-wheelers → more small batteries and swapping",
  "auto": {
   "levelNote": "E-two-wheeler makers benefit directly",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "Indirect (swap cabinets)",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "vn-pdp8": {
  "chain": "Plan raises storage targets → solar-plus-storage and standalone projects start → more storage imports and local assembly",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "The planning basis for Vietnam's storage market",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track standalone storage pricing and procurement",
    "Build ties with EVN and developers"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "solar": {
   "levelNote": "Vietnam's revised PDP8 raises solar capacity targets sharply and sets the overall frame for solar demand",
   "segments": [
    "Project development and EPC",
    "Cells and modules"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Self-consumption rooftop and utility-scale solar both gain room in the plan"
   ],
   "actions": [
    "Track provincial solar allocations and supporting grid projects"
   ]
  }
 },
 "vn-bess-tariff": {
  "chain": "Two-part tariff in place → standalone storage becomes bankable → more projects start",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Sets the economics of Vietnamese standalone storage",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Model returns under the two-part tariff and bid for developer tenders"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "vn-dppa": {
  "chain": "DPPA and self-consumption open up → factories buy green power → C&I storage and low-carbon production grow",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Drives C&I solar-plus-storage",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "upstream": {
   "levelNote": "Materials plants in Vietnam can buy green power",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "solar": {
   "levelNote": "The DPPA mechanism lets solar generators sell directly to large consumers and was expanded by Decree 243/2026 in June 2026",
   "segments": [
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Supplies green power to industrial parks and exporters, driving solar project demand"
   ],
   "actions": [
    "Assess DPPA models via private grids or the national grid"
   ]
  }
 },
 "vn-epr": {
  "chain": "Producers carry recycling duties → recycling costs enter prices → local recycling grows",
  "auto": {
   "levelNote": "Vehicle lithium battery recycling rate is 0% for now",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "storage": {
   "levelNote": "Storage batteries may face the 8% rate for other rechargeables",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "Creates local recycling demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "vn-rare-earth": {
  "chain": "Raw ore export ban → processing must happen in Vietnam → both investment opportunity and new competition",
  "auto": {
   "levelNote": "Indirect effect on motor magnets",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Affects rare earth feedstock sourcing",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Consider a separation JV in Vietnam"
   ],
   "level": "medium"
  }
 },
 "vn-isf": {
  "chain": "Global minimum tax erodes tax holidays → Vietnam shifts to cash support → large high-tech projects benefit",
  "auto": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "storage": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "Large materials projects may consider applying",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  }
 },
 "th-ev35": {
  "chain": "Subsidies for local production → Chinese carmakers build in Thailand → Thailand becomes an ASEAN EV production and export hub",
  "auto": {
   "levelNote": "Sets EV subsidies and import room in Thailand",
   "segments": [],
   "compliance": [
    "Local output must be 2x imports in 2026 and 3x in 2027"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Use the 1.5x export credit when planning Thai plant exports"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "th-cells": {
  "chain": "Imported-cell allowance shrinks and expires → carmakers must buy Thai cells → Chinese battery makers build in Thailand",
  "auto": {
   "levelNote": "Affects whether vehicles qualify for incentives",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Submit a local cell sourcing plan and lock in Thai suppliers"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "Thai cell capacity can also serve storage",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "Thai cell plants pull materials demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  }
 },
 "th-excise": {
  "chain": "Excise tied to local value → imports cost more, deeply localised models benefit → battery and electronics localisation speeds up",
  "auto": {
   "levelNote": "Sets excise on vehicles sold in Thailand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the rate schedule and assess localising critical electronics"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "th-boi": {
  "chain": "BOI incentives attract investment → Chinese battery and car firms cluster in Thailand → Thailand becomes ASEAN's battery hub",
  "auto": {
   "levelNote": "Vehicle and component projects also qualify",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "Storage battery projects are counted separately by BOI",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "upstream": {
   "levelNote": "Materials projects may apply",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  }
 },
 "th-acfta": {
  "chain": "Zero tariffs let Chinese EVs in fast → Thailand uses obligations and excise to push localisation → Thai plants serve ASEAN",
  "auto": {
   "levelNote": "The tariff basis for Chinese EVs entering Thailand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "high"
  },
  "storage": {
   "levelNote": "Storage products can use preferential rates",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "th-pdp": {
  "chain": "PDP raises storage targets → solar-plus-storage and grid tenders → more demand for Thai storage cells and systems",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Sets the size of Thailand's storage market",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track PDP approval and storage procurement"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "solar": {
   "levelNote": "Thailand's Power Development Plan sets solar capacity targets and determines domestic solar demand",
   "segments": [
    "Project development and EPC",
    "Cells and modules"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track solar and storage targets in the new PDP"
   ]
  }
 },
 "th-dppa": {
  "chain": "Direct green power opens → export plants cut footprints → meet EU and other carbon rules",
  "auto": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "storage": {
   "levelNote": "Supports C&I solar-plus-storage",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "solar": {
   "levelNote": "Thailand's direct PPA pilot lets large consumers such as data centres buy directly from solar and other renewable generators; in July 2026 the National Energy Policy Council approved extending it to other industrial users",
   "segments": [
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Drives solar projects for commercial, industrial and data-centre users"
   ],
   "actions": [
    "Track implementation of grid-access and wheeling rules"
   ]
  }
 },
 "us-feoc-45x": {
  "chain": "§45X excludes prohibited foreign entities → US cell plants cut Chinese content and use licensing → Chinese participation shifts from equity and direct supply to licensing and third-country supply",
  "auto": {
   "levelNote": "Shapes US carmakers' battery costs and how they partner with Chinese cell makers",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess credit eligibility of licensing deals with Chinese cell makers",
    "Add FEOC compliance to battery supplier audits"
   ],
   "level": "medium"
  },
  "storage": {
   "levelNote": "Storage cells and modules also fall under §45X, with separate §48E material rules",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check both §45X and §48E ratios for storage projects",
    "Build non-Chinese supply alternatives"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Chinese cathode, anode and electrolyte content in US battery components is capped by the threshold",
   "segments": [],
   "compliance": [],
   "access": [
    "Direct supply to the US is constrained; production in third countries under non-prohibited ownership is the alternative"
   ],
   "support": [],
   "actions": [
    "Assess plants in North America or elsewhere with compliant ownership"
   ],
   "level": "high"
  },
  "solar": {
   "levelNote": "The 45X advanced manufacturing credit covers PV modules, cells, wafers, polysilicon and inverters; the prohibited foreign entity rules make it hard for Chinese firms and US plants they control to claim it",
   "segments": [
    "Polysilicon and wafers",
    "Cells and modules",
    "Inverters"
   ],
   "compliance": [
    "Claimants must show they are not specified foreign entities or foreign-influenced entities and meet material-assistance cost ratios"
   ],
   "access": [
    "US solar plants owned or influenced by Chinese companies may lose 45X credits, weakening project economics"
   ],
   "support": [],
   "actions": [
    "Review equity, debt and licensing of US plants against the foreign entity rules"
   ]
  }
 },
 "us-48e-storage": {
  "chain": "§48E adds material thresholds (55% → 75%) → US developers cut Chinese cells and systems → Chinese storage firms localise assembly or pivot to other markets",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Decides whether US storage projects get the 30% ITC",
   "segments": [],
   "compliance": [
    "Developers must calculate and document the cost ratio"
   ],
   "access": [
    "Chinese storage systems lose competitiveness in the US"
   ],
   "support": [],
   "actions": [
    "Provide US customers with supply-chain data for the ratio",
    "Assess US assembly"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Indirectly limits Chinese materials in US storage supply chains",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track materials demand from new US storage cell capacity"
   ],
   "level": "medium"
  },
  "solar": {
   "levelNote": "The One Big Beautiful Bill Act ends 45Y and 48E credits for solar and wind: projects starting construction after 4 July 2026 must be in service by end-2027 to qualify, and foreign entity rules also apply",
   "segments": [
    "Project development and EPC",
    "Cells and modules",
    "Inverters"
   ],
   "compliance": [],
   "access": [
    "US utility-scale and commercial solar demand may slow after 2028, and projects using Chinese components face material-assistance limits"
   ],
   "support": [],
   "actions": [
    "Check construction-start and in-service dates of US projects against credit eligibility"
   ]
  }
 },
 "us-30d-end": {
  "chain": "Purchase credit ends → US EV demand slows → North American battery and materials investment delayed",
  "auto": {
   "levelNote": "Losing the credit directly hits US EV sales",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Reassess US EV line-up and pricing"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Indirectly lowers North American materials demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "us-301-china": {
  "chain": "Section 301 raises duties on Chinese batteries, graphite and EVs → Chinese price advantage narrows → supply moves to third countries, facing origin and anti-circumvention checks",
  "auto": {
   "levelNote": "100% duty on Chinese EVs",
   "segments": [],
   "compliance": [],
   "access": [
    "Chinese vehicle exports to the US are not viable"
   ],
   "support": [],
   "actions": [],
   "level": "high"
  },
  "storage": {
   "levelNote": "Storage battery duty rose from 7.5% to 25% in 2026",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Renegotiate prices and delivery terms with US customers"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "25% on graphite, magnets and critical minerals",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess non-Chinese-origin supply"
   ],
   "level": "high"
  },
  "solar": {
   "levelNote": "Under the China Section 301 tariffs, solar cells (including in modules) face 50%, and polysilicon and wafers 50%, making direct Chinese solar exports to the US largely uneconomic",
   "segments": [
    "Polysilicon and wafers",
    "Cells and modules"
   ],
   "compliance": [],
   "access": [
    "Chinese cells, modules, wafers and polysilicon pay an additional 50% tariff in the US"
   ],
   "support": [],
   "actions": [
    "Assess origin rules for third-country capacity, keeping in mind stacked AD/CVD and Section 232 measures"
   ]
  }
 },
 "us-301-global": {
  "chain": "IEEPA tariffs struck down → Section 122 and Section 301 used instead → excess-capacity duties on China and third countries → higher costs for direct and third-country routes",
  "auto": {
   "levelNote": "Vehicle and parts exporters such as Mexico and Thailand are also investigated",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess risk to US exports from Mexican and Southeast Asian plants"
   ],
   "level": "medium"
  },
  "storage": {
   "levelNote": "US storage export costs rise further",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Agree tariff-change sharing clauses with US customers"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Some raw materials may fall in exempt annexes",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check product lists in Annexes A and B"
   ],
   "level": "medium"
  }
 },
 "us-232-battery": {
  "chain": "Section 232 investigation → possible tariffs or quotas on batteries, materials and storage from all origins → stacking on Section 301 duties → higher costs for US exports and third-country routes",
  "auto": {
   "level": "medium",
   "levelNote": "EV batteries and materials are in scope, affecting battery costs for US-bound vehicles",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess tariff risk in the battery supply chain of North American models"
   ]
  },
  "storage": {
   "level": "high",
   "levelNote": "Storage systems, inverters, power conversion systems and battery management systems are all in scope",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Agree tariff-sharing clauses with US customers",
    "Assess US assembly of storage systems"
   ]
  },
  "upstream": {
   "level": "high",
   "levelNote": "Cathode and anode materials and electrolytes are in scope",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check whether materials exported to the US are in scope"
   ]
  }
 },
 "us-icts-cv": {
  "chain": "Connected-vehicle ban → Chinese carmakers and suppliers exit the US → North American de-risking extends to electronics and software",
  "auto": {
   "levelNote": "Chinese carmakers and connectivity suppliers are excluded from the US",
   "segments": [],
   "compliance": [
    "Carmakers must file declarations of conformity with BIS"
   ],
   "access": [
    "China-controlled carmakers may not sell connected vehicles"
   ],
   "support": [],
   "actions": [
    "Replace software and modules supplied to US carmakers ahead of time"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "us-uflpa": {
  "chain": "UFLPA list reaches lithium and battery foil → US exports need raw-material traceability → together with the EU Forced Labour Regulation this drives full-chain tracing",
  "auto": {
   "levelNote": "Applies to vehicle and parts imports too",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Add UFLPA screening to supplier audits"
   ],
   "level": "medium"
  },
  "storage": {
   "levelNote": "Storage imports are frequently checked and detained",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Prepare full supply-chain documentation"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Lithium-salt and aluminium-foil producers are already listed",
   "segments": [],
   "compliance": [
    "Avoid Xinjiang inputs"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "level": "high"
  },
  "solar": {
   "levelNote": "Polysilicon is a UFLPA enforcement priority; imported solar products must show their polysilicon does not involve Xinjiang or listed entities, or they are detained",
   "segments": [
    "Polysilicon and wafers",
    "Cells and modules"
   ],
   "compliance": [
    "Prepare full traceability documents from polysilicon to module for detentions and evidence requests"
   ],
   "access": [
    "Detained goods are barred unless the presumption is rebutted with clear and convincing evidence"
   ],
   "support": [],
   "actions": [
    "Build a polysilicon traceability system that third parties can audit"
   ]
  }
 },
 "us-bps-eo": {
  "chain": "Grid-equipment emergency → DOE can bar Chinese storage and inverters and order replacements → the US storage market largely closes to Chinese integrators",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Grid storage and inverters are expressly listed",
   "segments": [],
   "compliance": [],
   "access": [
    "Storage designed, made or supplied by Chinese firms may be barred"
   ],
   "support": [],
   "actions": [
    "Study DOE rules as soon as they appear after 24 December",
    "Review remote-access and firmware-update arrangements"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "solar": {
   "levelNote": "The grid equipment executive order targets risks from equipment made by foreign adversaries, and inverters and other power electronics may come under review",
   "segments": [
    "Inverters"
   ],
   "compliance": [],
   "access": [
    "US utilities and regulators may restrict purchases of Chinese inverters"
   ],
   "support": [],
   "actions": [
    "Track Department of Energy reviews and procurement limits for grid equipment"
   ]
  }
 },
 "us-ndaa-battery": {
  "chain": "Named defense procurement ban → named firms excluded from US public procurement → the list may be cited by other rules and states",
  "auto": {
   "levelNote": "Defense vehicle procurement affected",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "storage": {
   "levelNote": "Military-base storage cannot use named firms' products",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "us-epa-ghg": {
  "chain": "Vehicle standards repealed and credits ended → US EV demand slows → battery demand shifts to storage",
  "auto": {
   "levelNote": "Carmakers are no longer bound by federal GHG standards",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Reassess US EV launch plans"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct storage impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "Indirectly lowers North American materials demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  }
 },
 "us-states-storage": {
  "chain": "State targets sustain demand → federal supply-chain rules limit Chinese products → demand flows to non-Chinese or US-assembled supply",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Sets the size of each state's storage market",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track procurement in California, Texas, New York and Illinois",
    "Check whether state procurements add supply-chain limits"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "tr-ev-duty": {
  "chain": "Extra duty and licensing → Chinese EV imports fall → investment-for-exemption deals, with pressure to adjust after the WTO ruling",
  "auto": {
   "levelNote": "Directly sets the cost of selling Chinese EVs in Türkiye",
   "segments": [],
   "compliance": [
    "Meet import-licence after-sales network requirements"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Track the China–Türkiye settlement and any duty changes"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "tr-invest-exempt": {
  "chain": "Investment pledge for exemption → stalled project brings suspension and clawback risk → localisation pledges must match capacity plans",
  "auto": {
   "levelNote": "Investment pledges are directly tied to duty exemptions",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess delivery risk and exit costs of a Turkish plant"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "br-ev-tariff": {
  "chain": "Duties phased back → imports shift to local assembly → 2027 kit duty rise pushes parts localisation",
  "auto": {
   "levelNote": "Sets the cost of shipping vehicles and kits to Brazil",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Plan localisation for the 2027 kit duty rise",
    "Track duty-free quota allocation"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "br-mover": {
  "chain": "Mover credits and green IPI → local producers gain a cost edge → together with import duties this drives localisation",
  "auto": {
   "levelNote": "Sets incentives for producing in Brazil",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Apply for Mover status and plan R&D spending in Brazil"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "mx-tariff-2026": {
  "chain": "Mexico raises duties on non-FTA partners → Chinese vehicles and parts cost more → with US scrutiny, Mexico's role as a springboard to the US weakens",
  "auto": {
   "levelNote": "50% duty on vehicles",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess local production in Mexico or other Latin American markets"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "Storage duties depend on tariff line",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "mx-usmca": {
  "chain": "Rules require North American core parts → Chinese cells and parts excluded → the review may tighten further",
  "auto": {
   "levelNote": "Decides whether Mexican-built vehicles enter the US duty-free",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Calculate regional value content of Mexican-built models"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Mineral and material sourcing affects battery origin",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  }
 },
 "ca-ev-quota": {
  "chain": "100% surtax replaced by a 49,000 quota → limited return of Chinese EVs → allocation and US pressure shape what follows",
  "auto": {
   "levelNote": "Sets how many Chinese EVs can enter Canada",
   "segments": [],
   "compliance": [
    "Obtain import permits under the Import Control List"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Secure quota allocations and plan Canadian models and channels"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "ca-evas": {
  "chain": "Sales mandate replaced by emission standards → less near-term EV pressure → slower battery and materials investment",
  "auto": {
   "levelNote": "Carmakers no longer face annual sales quotas",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the final emission standards"
   ],
   "level": "medium"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "ca-ica-minerals": {
  "chain": "Tighter critical-minerals screening → Chinese firms exit Canadian lithium → North American battery raw materials decouple from China",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Chinese mining and materials firms are blocked from Canadian critical minerals",
   "segments": [],
   "compliance": [],
   "access": [
    "State-linked investment approved only exceptionally"
   ],
   "support": [],
   "actions": [
    "Assess non-equity cooperation"
   ],
   "level": "high"
  }
 },
 "jp-cev": {
  "chain": "Economic security enters subsidy scoring → Chinese brands and batteries get less → Japanese supply chains concentrate at home and in allied countries",
  "auto": {
   "levelNote": "Chinese brands receive far less than Japanese and US brands",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Reassess Japanese pricing"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "jp-storage-sec": {
  "chain": "Subsidies and auctions grow demand → cybersecurity and economic security raise the bar → Chinese storage firms need local partners and certification",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Cybersecurity rules decide whether systems can connect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Prepare for Japanese cybersecurity certification",
    "Join auctions through a Japanese SPC"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "kr-ev-subsidy": {
  "chain": "Subsidies scored on density and contribution → Chinese LFP models get less → Korea tilts towards domestic and NCM batteries",
  "auto": {
   "levelNote": "Chinese brands get smaller subsidies in Korea",
   "segments": [],
   "compliance": [
    "Show fire insurance from July 2026"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Assess Korean supplier tie-ups to raise industrial contribution scores"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "kr-ess-ccm": {
  "chain": "Central tenders weight non-price factors → Korean cell makers win → Chinese firms take part via materials",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Tender scoring favours domestic industry",
   "segments": [],
   "compliance": [],
   "access": [
    "Little room for Chinese firms to bid directly"
   ],
   "support": [],
   "actions": [],
   "level": "high"
  },
  "upstream": {
   "levelNote": "Cathode demand from Korean LFP storage cells",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Supply LFP cathode to Korean cell makers"
   ],
   "level": "medium"
  }
 },
 "au-chbp": {
  "chain": "Home battery rebate drives demand → tapering and cuts → slower growth from 2027",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Directly sets the size and pace of Australia's home storage market",
   "segments": [],
   "compliance": [
    "Products must be on the Clean Energy Council approved list"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Time shipments before the March–April 2027 step-downs",
    "Reprice products above 14 kWh"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "au-cmpti": {
  "chain": "Processing incentive → lithium processing stays in Australia → Chinese refiners' feedstock and partnerships change",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Shapes spodumene and refining capacity",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess processing partnerships in Australia, minding FIRB review"
   ],
   "level": "high"
  }
 },
 "sa-localisation": {
  "chain": "Local-content rules → Chinese storage firms set up JVs with local partners → Saudi Arabia becomes a regional storage manufacturing hub",
  "auto": {
   "levelNote": "EV localisation is led by sovereign-fund projects",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "Large storage projects with local-content rules",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess a system-integration JV with a Saudi partner"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "ae-icv": {
  "chain": "ICV procurement scoring → suppliers localise in the UAE → storage and battery plants cluster there",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "Large solar-plus-storage procurement uses ICV scoring",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Obtain an ICV certificate and plan local service and assembly"
   ],
   "level": "high"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "ma-battery-hub": {
  "chain": "Incentives and EU FTA → Chinese battery and materials firms cluster in Morocco → a near-shore supply chain for Europe",
  "auto": {
   "levelNote": "Morocco's vehicle output serves Europe",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Cathode, anode and precursor projects cluster there",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess materials projects in Morocco"
   ],
   "level": "high"
  }
 },
 "my-ev-duty": {
  "chain": "CBU exemption ends, CKD continues → Chinese brands assemble locally → parts and pack supply grows in Southeast Asia",
  "auto": {
   "levelNote": "CBU taxes rise while CKD stays exempt",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Set up local assembly before end-2027"
   ],
   "level": "high"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "za-12v": {
  "chain": "150% allowance → carmakers weigh EV and battery production in South Africa → tariffs and the APDP review decide appeal",
  "auto": {
   "levelNote": "Local EV production gets tax relief",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the APDP review and tariff changes"
   ],
   "level": "low"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "cl-lithium": {
  "chain": "State-led lithium plus discounts for local processing → Chinese processing projects withdrew on economics → access depends more on state partnerships",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Lithium access and discounted supply carry local processing duties",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess terms of CORFO's next tender"
   ],
   "level": "high"
  }
 },
 "ar-rigi": {
  "chain": "RIGI offers tax and stability guarantees → lithium projects accelerate → Chinese lithium firms expand in Argentina",
  "auto": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "storage": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  },
  "upstream": {
   "levelNote": "Tax burden and stability for brine projects",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess RIGI applications for projects under development"
   ],
   "level": "high"
  }
 },
 "in-bis-crs": {
  "chain": "BIS registration and capacity checks → higher compliance cost and time for India → local assembly and certification become competitive factors",
  "auto": {
   "levelNote": "EV batteries also follow AIS-156 and other standards",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "low"
  },
  "storage": {
   "levelNote": "Storage batteries are outside this scheme",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "medium"
  },
  "upstream": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "level": "none"
  }
 },
 "diversifyeu": {
  "solar": {
   "levelNote": "The DiversifyEU package (9 December 2026) focuses on cutting high-risk dependencies, and the Commission has named inverters",
   "segments": [
    "Inverters",
    "Cells and modules"
   ],
   "compliance": [],
   "access": [
    "Inverters are among the most likely first products identified as high-risk dependencies and could face procurement limits or diversification requirements"
   ],
   "support": [],
   "actions": [
    "Track dependency assessments and any restrictive measures"
   ]
  }
 },
 "procurement-act": {
  "solar": {
   "levelNote": "The proposed public procurement regulation would bring in 'European preference' and similar criteria, which could affect public purchases of solar equipment",
   "segments": [
    "Cells and modules",
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the procurement rules for net-zero technologies in the proposal"
   ]
  }
 },
 "us-adcvd-sea4": {
  "solar": {
   "levelNote": "Chinese-owned cell and module capacity in Cambodia, Malaysia, Thailand and Vietnam is largely shut out of the US",
   "segments": [
    "Cells and modules"
   ],
   "compliance": [],
   "access": [
    "US exports must pay company-specific AD/CVD cash deposits, above 3,500% combined for some producers"
   ],
   "support": [],
   "actions": [
    "Redirect capacity in the four countries to local, European or other markets",
    "Check cell origin rules so third-country assembly is not treated as circumvention"
   ]
  }
 },
 "us-adcvd-iil": {
  "solar": {
   "levelNote": "New Chinese-owned capacity in Indonesia and Laos and Indian modules are shut out of the US",
   "segments": [
    "Cells and modules"
   ],
   "compliance": [],
   "access": [
    "Cash deposits of about 107% AD and 126% CVD for India, 94.36% AD and 73.20%–173.70% CVD for Indonesia, and about 65% AD for Laos"
   ],
   "support": [],
   "actions": [
    "Reassess third-country capacity aimed at the US"
   ]
  }
 },
 "us-232-poly": {
  "solar": {
   "levelNote": "Minimum import prices and a 15% tariff cover polysilicon, ingots, wafers, cells and modules from all origins",
   "segments": [
    "Polysilicon and wafers",
    "Cells and modules"
   ],
   "compliance": [
    "At entry, show the first arm's-length sale was at or above the floor (USD 0.38/W for modules, USD 0.22/W for cells)"
   ],
   "access": [
    "Low-priced modules and cells cannot enter the US, removing third-country price advantages"
   ],
   "support": [
    "US investment in polysilicon-to-cell capacity can qualify for waivers"
   ],
   "actions": [
    "Model US export prices with the floors and stacked tariffs"
   ]
  }
 },
 "eu-inverter-security": {
  "solar": {
   "levelNote": "The EU is restricting inverters from high-risk suppliers through funding rules, cybersecurity law and national measures",
   "segments": [
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [
    "Projects using Chinese inverters will struggle to get EU funds and EIB-type finance",
    "Lithuania and other member states already restrict remote access from high-risk countries"
   ],
   "support": [],
   "actions": [
    "Prepare verifiable safeguards such as data localisation, remote-access controls and code audits",
    "Discuss equipment choices for EU-funded projects with developers"
   ]
  }
 },
 "eu-pv-ecodesign": {
  "solar": {
   "levelNote": "Modules and inverters will need to meet EU minimum performance requirements and carry an energy label; the timetable has slipped",
   "segments": [
    "Cells and modules",
    "Inverters"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the draft and WTO notification",
    "Prepare efficiency, degradation and carbon-footprint data"
   ]
  }
 },
 "id-tkdn-solar": {
  "solar": {
   "levelNote": "Government and PLN solar projects must use TKDN-compliant modules, effectively excluding imports",
   "segments": [
    "Cells and modules",
    "Project development and EPC"
   ],
   "compliance": [
    "Modules need Ministry of Industry TKDN certification"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Assess an Indonesian plant or local partnerships to raise local content"
   ]
  }
 },
 "vn-rooftop-solar": {
  "solar": {
   "levelNote": "The surplus-sale cap rises to 50%, lifting commercial and industrial rooftop demand in Vietnam",
   "segments": [
    "Cells and modules",
    "Inverters",
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Rooftop projects at industrial parks and exporters become more economic"
   ],
   "actions": [
    "Build sales channels for Vietnamese commercial rooftop solar"
   ]
  }
 },
 "my-lss6": {
  "solar": {
   "levelNote": "A 2,650 MW solar-plus-storage tender favouring locally made modules and requiring local equity",
   "segments": [
    "Cells and modules",
    "Project development and EPC"
   ],
   "compliance": [],
   "access": [
    "Companies without Malaysian module production are at a disadvantage in evaluation"
   ],
   "support": [],
   "actions": [
    "Partner with local developers and check Malaysian module capacity for eligibility"
   ]
  }
 }
};
