/*
 * curated.en.js —— English content for data/curated.js, keyed by dossier id (used when the page language is English).
 * Fields: name, short, tags, summary, impact, bi{levelNote,segments,compliance,access,support,actions},
 *   council[{label,body,note}] and milestones[] in the same order as curated.js, tracking{source,items,src,outlook}, act{ref,statusNote,basis}.
 * Missing fields fall back to the Chinese text.
 */
window.CURATED_EN = {
 "_categories": {
  "battery": "Batteries & critical raw materials",
  "circular": "Circular economy",
  "industry": "Industrial policy & investment",
  "supply": "Supply chain & corporate responsibility",
  "safety": "Product safety & chemicals",
  "power": "Electricity markets & grids",
  "renewable": "Renewables & efficiency",
  "transport": "Transport & charging",
  "carbon": "Carbon pricing & trade",
  "digital": "Cybersecurity & AI",
  "uk": "United Kingdom",
  "in": "India",
  "id": "Indonesia",
  "vn": "Vietnam",
  "th": "Thailand",
  "us": "United States",
  "tr": "Türkiye",
  "br": "Brazil",
  "mx": "Mexico",
  "ca": "Canada",
  "jp": "Japan",
  "kr": "South Korea",
  "au": "Australia",
  "sa": "Saudi Arabia",
  "ae": "United Arab Emirates",
  "ma": "Morocco",
  "my": "Malaysia",
  "za": "South Africa",
  "cl": "Chile",
  "ar": "Argentina"
 },
 "batteries": {
  "name": "Batteries and Waste Batteries Regulation",
  "short": "Batteries Regulation",
  "tags": [
   "Battery passport",
   "Carbon footprint",
   "Recycled content",
   "Due diligence",
   "Recycling"
  ],
  "summary": "Replaces the 2006 Batteries Directive and is the EU's first directly applicable regulation covering the whole battery life cycle. For EV, industrial and LMT batteries it sets carbon-footprint declarations and classes, minimum recycled content, performance and durability, removability, a battery passport, supply-chain due diligence, and recycling-efficiency and material-recovery targets.",
  "impact": [
   "EV and industrial batteries placed on the EU market need a carbon-footprint declaration, later followed by classes and caps — direct pressure on the power mix of cathode and cell production",
   "Minimum recycled content from 2031: cobalt 16%, lithium 6%, nickel 6%, lead 85%; from 2036: cobalt 26%, lithium 12%, nickel 15%",
   "From February 2027 EV, LMT and >2 kWh industrial batteries need a digital battery passport",
   "Supply-chain due diligence postponed to 18 August 2027 by Omnibus IV"
  ],
  "bi": {
   "levelNote": "Regulates the battery itself — the baseline law for selling any battery in the EU",
   "compliance": [
    "Since 18 August 2024 batteries need conformity assessment, CE marking and an EU declaration of conformity; non-EU manufacturers need an EU-established economic operator (importer or authorised representative)",
    "Extended producer responsibility (EPR): producers register in each member state where they first make batteries available and finance collection and treatment; firms selling by distance contract directly to end-users in a member state where they are not established must appoint an EPR authorised representative there by written mandate (Art. 56(3)); when selling through an EU importer or distributor, that party is the producer",
    "Carbon-footprint declaration: phased in by category (EV, rechargeable industrial >2 kWh, LMT) and starting 12 months after the relevant delegated act; the EV methodology act was still not adopted in 2026",
    "Stationary battery energy storage systems must meet the Article 12 safety requirements with test documentation; industrial batteries must state electrochemical performance and durability parameters",
    "Labelling applies from 18 August 2026; the battery passport and QR code from 18 February 2027 (EV, LMT, >2 kWh industrial)",
    "From 18 August 2027 a supply-chain due-diligence system (cobalt, natural graphite, lithium, nickel and compounds) verified by a notified body is required"
   ],
   "access": [
    "Batteries without CE marking, EPR registration or a passport cannot be placed on the EU market — a hard entry barrier",
    "Carbon-footprint performance classes and maximum thresholds will follow — plants running on coal-heavy grids are disadvantaged and may be excluded by the caps",
    "Minimum recycled content from 2031 (Co 16%, Li 6%, Ni 6%) requires traceable recycled-material supply"
   ],
   "support": [
    "Article 85 requires public procurement to consider battery sustainability criteria, favouring low-carbon, high-recycled-content products in public projects",
    "A single EU rulebook replaces national rules: comply once to access all 27 markets"
   ],
   "actions": [
    "Check EPR registration and authorised representatives in every country of sale",
    "Build carbon-footprint data by product (upstream materials and production electricity) and assess green-power sourcing or EU production",
    "Start the battery-passport data architecture and QR-code solution before February 2027",
    "Set up minerals due diligence along OECD guidance and select a notified body"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Energy storage systems",
    "Materials sourcing",
    "Exports to the EU",
    "EU production",
    "Recycling"
   ]
  },
  "council": [
   {
    "label": "Environment Council general approach",
    "body": "Environment Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Czech Presidency"
   },
   {
    "label": "COREPER endorses the trilogue text",
    "body": "COREPER I",
    "note": "COREPER confirmation letter GEDA/A/(2023)000527 recorded in OEIL"
   }
  ],
  "milestones": [
   "Entry into force",
   "Regulation applies",
   "Lithium battery recycling efficiency ≥65% (≥70% by 2030)",
   "Labelling requirements apply",
   "Battery passport, QR code and portable-battery removability apply",
   "Supply-chain due diligence applies (originally 2025-08-18, postponed by 2025/1561)",
   "Material recovery: lithium 50%, cobalt/nickel/copper 90%",
   "Recycled content, first stage (Co 16% / Li 6% / Ni 6% / Pb 85%)",
   "Recycled content, second stage (Co 26% / Li 12% / Ni 15% / Pb 85%)"
  ]
 },
 "batteries-dd-omnibus": {
  "name": "Postponement of battery due-diligence obligations (Omnibus IV ‘stop-the-clock’)",
  "short": "Battery due diligence delay",
  "tags": [
   "Omnibus simplification",
   "Due diligence"
  ],
  "summary": "Part of the Omnibus IV simplification package: postpones economic operators' supply-chain due-diligence obligations under the Batteries Regulation by two years to 18 August 2027, and the deadline for the Commission's due-diligence guidelines accordingly. Adopted under the urgent procedure, with the EP voting at first reading without trilogue.",
  "impact": [
   "Two more years to build battery due-diligence systems",
   "Deadline for the Commission's due-diligence guidelines moved to 26 July 2026"
  ],
  "bi": {
   "levelNote": "Delays the due-diligence obligations of the Batteries Regulation by two years without changing their substance",
   "compliance": [
    "Due-diligence obligations now apply from 18 August 2027; reporting on due-diligence policies reportedly moves from annual to every three years (to verify)",
    "The exemption threshold reportedly widens to more mid-sized companies (to verify)"
   ],
   "access": [
    "After 18 August 2027, batteries from companies without a verified due-diligence system cannot be placed on the EU market"
   ],
   "support": [
    "Two extra years to build the system; the Commission's guidelines (due by 26 July 2026) provide the design basis"
   ],
   "actions": [
    "Use the buffer to complete upstream minerals traceability and third-party audits",
    "Track whether the guidelines are published on time and adjust the system accordingly"
   ],
   "segments": [
    "Materials sourcing",
    "Cell/module manufacturing",
    "Exports to the EU"
   ]
  },
  "milestones": [
   "Amending regulation enters into force",
   "Deadline for the Commission's battery due-diligence guidelines",
   "New application date of due-diligence obligations"
  ]
 },
 "bat-cfb": {
  "name": "EV battery carbon footprint calculation and verification rules (CFB-EV delegated act)",
  "short": "Battery carbon footprint rules (CFB)",
  "tags": [
   "Carbon footprint",
   "CFB",
   "Delegated act",
   "Battery passport"
  ],
  "summary": "Under Article 7 of the Batteries Regulation, sets the rules for calculating and verifying the life-cycle carbon footprint of EV batteries (functional unit, system boundary, electricity modelling, data quality), with a companion implementing act on the declaration format. The Regulation required adoption by 18 February 2025; a draft went to consultation in April 2024 but had still not been published in the Official Journal as of October 2026. Declaration obligations start 12 months after the delegated act enters into force, so EV carbon-footprint declarations have in practice not started. Rules for LMT batteries (CFB-LMT) are being studied separately by the JRC.",
  "impact": [
   "Declarations, later performance classes and caps all rest on this method — the electricity-modelling rules (whether green-power contracts count) directly determine the footprint of plants on coal-heavy grids",
   "The delay pushes back declarations, but once the final rules enter into force they must be met within 12 months"
  ],
  "bi": {
   "levelNote": "The calculation basis for declarations, classes and caps — it decides how high a company's footprint comes out",
   "compliance": [
    "Twelve months after entry into force, EV batteries must carry a carbon-footprint declaration calculated with this method and verified by a notified body",
    "Primary data on upstream materials and production must be collected to the required data quality"
   ],
   "access": [
    "If electricity modelling accepts only grid-average factors and not green-power PPAs, Chinese-made batteries will show markedly higher footprints and risk being excluded by future caps"
   ],
   "support": [],
   "actions": [
    "Calculate the footprint of key products with the draft method now",
    "Follow the final electricity-modelling provisions and assess green-power sourcing and EU production",
    "Select a notified body for footprint verification early"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Materials sourcing",
    "Exports to the EU",
    "EU production"
   ]
  },
  "milestones": [
   "Draft published for feedback",
   "Deadline set by the Batteries Regulation (missed)"
  ],
  "act": {
   "ref": "Draft Ares(2024)3131389 (not adopted)",
   "statusNote": "Draft consulted in April 2024; still not adopted as of October 2026",
   "basis": "Batteries Regulation, Article 7"
  }
 },
 "bat-recycled": {
  "name": "Recycled content calculation and verification rules for batteries (delegated act)",
  "short": "Recycled content rules",
  "tags": [
   "Recycled content",
   "Mass balance",
   "Delegated act"
  ],
  "summary": "Under Article 8 of the Batteries Regulation, sets the method for calculating and verifying recycled cobalt, lithium, nickel and lead and the documentation format. The draft uses a mass-balance approach per plant, battery model and year and reportedly applies a 1.3 correction factor to material recycled in the EU. Consulted from 12 August to 9 September 2026; not yet adopted.",
  "impact": [
   "Decides how the 2031 minimum recycled-content targets (Co 16%, Li 6%, Ni 6%) are calculated and proven",
   "A correction factor for EU-recycled material would make recycled content from European recyclers worth more"
  ],
  "bi": {
   "levelNote": "Decides how recycled-content targets are counted and whether non-EU recycled material is disadvantaged",
   "compliance": [
    "Recycled inputs and outputs must be recorded per plant and model on a mass-balance basis, with data checked by the notified body during conformity assessment"
   ],
   "access": [
    "If EU-recycled material gets a 1.3 factor (reported, to verify), products using recycled material from China or elsewhere will find the 2031 targets harder to meet"
   ],
   "support": [
    "Recycling in the EU or partnering with European recyclers makes the targets easier to reach through the correction factor"
   ],
   "actions": [
    "Set up traceability and mass-balance accounting for recycled-material purchases",
    "Consider long-term offtake agreements with European recyclers"
   ],
   "segments": [
    "Materials sourcing",
    "Cell/module manufacturing",
    "Recycling",
    "EU production"
   ]
  },
  "milestones": [
   "Draft open for feedback (until 09-09)",
   "Deadline set by the Batteries Regulation",
   "Recycled-content documentation applies (or 24 months after the delegated act)",
   "Recycled content, first stage"
  ],
  "act": {
   "ref": "Draft (consulted August 2026, not yet adopted)",
   "statusNote": "Feedback period 2026-08-12 to 09-09; legal deadline 2026-08-18",
   "basis": "Batteries Regulation, Article 8"
  }
 },
 "bat-recycling-eff": {
  "name": "Calculation and verification of recycling efficiency and material recovery for waste batteries",
  "short": "Recycling efficiency rules",
  "tags": [
   "Recycling efficiency",
   "Material recovery",
   "Delegated act"
  ],
  "summary": "Delegated Regulation (EU) 2025/606, adopted 21 March 2025, published 4 July 2025 and in force since 24 July 2025. Sets the input and output boundaries and verification for recyclers' recycling efficiency (share of total waste-battery mass recycled) and material recovery (cobalt, copper, lithium, nickel and others), covering lead-acid, nickel-cadmium, lithium and other batteries. In 2026 the Commission is assessing whether to adjust the Annex XII targets.",
  "impact": [
   "Lithium battery recycling efficiency must reach 65% by end-2025 (70% by 2030); lithium recovery 50% by end-2027"
  ],
  "bi": {
   "levelNote": "Mainly binds recyclers; battery makers' recycling partners must meet it",
   "compliance": [
    "Own or partner recycling facilities must calculate and report recycling efficiency and material recovery with this method"
   ],
   "access": [
    "Recycling partners missing the targets undermine fulfilment of EPR obligations"
   ],
   "support": [],
   "actions": [
    "Check that recycling partners calculate efficiency data with the new method"
   ],
   "segments": [
    "Recycling",
    "EU production"
   ]
  },
  "milestones": [
   "Delegated regulation enters into force",
   "Lithium battery recycling efficiency ≥65%",
   "Material recovery: lithium 50%, cobalt/nickel/copper 90%"
  ],
  "act": {
   "ref": "Regulation (EU) 2025/606",
   "basis": "Batteries Regulation, Article 71"
  }
 },
 "bat-dd-guidelines": {
  "name": "Guidelines on battery due-diligence obligations",
  "short": "Battery due-diligence guidelines",
  "tags": [
   "Due diligence",
   "Guidelines",
   "Supply chain"
  ],
  "summary": "The Batteries Regulation requires the Commission to issue guidelines on the Article 48–50 due-diligence obligations (social and environmental risks listed in Annex X), aligned with the CSDDD guidance. Originally due by 18 February 2025, postponed to 26 July 2026 by Regulation (EU) 2025/1561; no publication seen so far.",
  "impact": [
   "The main reference for designing a battery due-diligence system and preparing notified-body verification"
  ],
  "bi": {
   "levelNote": "Direct basis for designing the due-diligence system",
   "compliance": [
    "The guidelines will specify risk identification, third-party verification and disclosure in practice"
   ],
   "access": [
    "From 18 August 2027 batteries without a compliant due-diligence system cannot be placed on the EU market"
   ],
   "support": [],
   "actions": [
    "Track publication and align the existing system with it"
   ],
   "segments": [
    "Materials sourcing",
    "Cell/module manufacturing"
   ]
  },
  "milestones": [
   "Legal deadline for the guidelines",
   "Due-diligence obligations apply"
  ],
  "act": {
   "ref": "Commission guidelines (Articles 48–50)",
   "statusNote": "Legal deadline 2026-07-26; not published so far",
   "basis": "Batteries Regulation, Articles 48–50"
  }
 },
 "crma": {
  "name": "Critical Raw Materials Act (CRMA)",
  "short": "Critical Raw Materials Act",
  "tags": [
   "Lithium",
   "Cobalt",
   "Nickel",
   "Graphite",
   "Strategic projects",
   "Security of supply"
  ],
  "summary": "Lists 34 critical and 17 strategic raw materials and sets 2030 benchmarks: EU extraction to cover 10%, processing 40% and recycling 25% of annual consumption, with no more than 65% of any strategic raw material from a single third country. Creates strategic-project status, faster permitting (27 months for extraction, 15 for processing/recycling), supply-chain monitoring and stockpiling coordination.",
  "impact": [
   "Lithium, nickel, cobalt, natural graphite and manganese are all strategic raw materials",
   "The 65% single-supplier benchmark steers battery-material import structures",
   "Large companies must run risk assessments of their strategic raw-material supply chains"
  ],
  "bi": {
   "levelNote": "Lithium, nickel, cobalt, graphite and manganese are strategic raw materials — shapes material sourcing",
   "compliance": [
    "Large companies manufacturing strategic technologies such as batteries must run a supply-chain risk assessment for strategic raw materials every three years and report it to the board"
   ],
   "access": [
    "The 65% single-third-country benchmark is a policy target rather than a hard limit, but it colours how supply chains are judged in subsidies, procurement and project approval — supply chains heavily reliant on Chinese graphite and precursors come under pressure"
   ],
   "support": [
    "Cathode, anode, precursor and recycling projects can apply for strategic-project status: faster permitting (15 months for processing/recycling) and priority access to finance",
    "Third-country strategic projects can also apply, giving overseas mining and materials projects a route into EU supply chains",
    "The EU joint purchasing platform for raw materials offers downstream companies another sourcing channel"
   ],
   "actions": [
    "Map country concentration of key materials and prepare the supply-chain risk assessment",
    "Assess applying for strategic-project status for EU materials or recycling projects"
   ],
   "segments": [
    "Materials sourcing",
    "EU production",
    "Recycling"
   ]
  },
  "council": [
   {
    "label": "COREPER adopts the Council negotiating mandate",
    "body": "COREPER I"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Commission selects the first 47 strategic projects in the EU",
   "Commission selects 13 strategic projects in third countries",
   "Benchmark year: 10% extraction / 40% processing / 25% recycling / 65% supplier cap"
  ]
 },
 "crma-strategic": {
  "name": "Selection of CRMA strategic projects",
  "short": "Strategic project selection",
  "tags": [
   "Strategic projects",
   "Lithium",
   "Graphite",
   "Processing",
   "Recycling"
  ],
  "summary": "The Commission selects strategic projects under the CRMA: 47 projects in the EU announced on 25 March 2025 and 13 in third countries on 4 June 2025, covering extraction, processing and recycling of lithium, nickel, cobalt, graphite, manganese and other battery materials. Strategic projects get faster permitting, help with financing and priority administrative treatment.",
  "impact": [
   "Selected projects get permits and finance faster, building a European battery-materials supply chain"
  ],
  "bi": {
   "levelNote": "Fast lane for EU materials and recycling projects",
   "compliance": [],
   "access": [
    "Output from strategic projects enters European battery supply chains more easily; material from non-strategic sources may score worse in procurement"
   ],
   "support": [
    "Cathode, anode, precursor and recycling projects (including in third countries) can apply and benefit from faster permitting and financing support"
   ],
   "actions": [
    "Assess applying for the next selection round for EU or overseas materials projects",
    "Treat selected projects as potential suppliers"
   ],
   "segments": [
    "Materials sourcing",
    "EU production",
    "Recycling"
   ]
  },
  "milestones": [
   "First 47 strategic projects in the EU",
   "13 strategic projects in third countries"
  ],
  "act": {
   "ref": "Commission decisions (2025-03-25, 2025-06-04)",
   "basis": "CRMA, Articles 6–7"
  }
 },
 "cea": {
  "name": "Circular Economy Act",
  "short": "Circular Economy Act",
  "tags": [
   "Secondary raw materials",
   "WEEE revision",
   "Black mass",
   "Single market"
  ],
  "summary": "Flagship law from the Clean Industrial Deal. On 15 December 2026 the Commission proposed a package to create a single market for secondary raw materials and circular products, including the Circular Economy Act regulation (reportedly COM(2026) 1162) and a WEEE Regulation replacing the WEEE Directive (COM(2026) 1163). Key measures: EU-level end-of-waste and by-product criteria, with mutual recognition of national decisions where EU criteria are missing; harmonised extended producer responsibility, with lower fees for recycled content; a Commission power to restrict exports of waste rich in critical raw materials when supply security is at risk (export duties or quantitative limits, possibly by country, not a blanket ban); minimum treatment requirements for metal and CRM-bearing waste; and EU end-of-waste criteria for battery black mass by end-2030. The Commission expects 42 Mt more recycling and 280,000 t more critical raw materials recovered a year, and EUR 3.8bn a year in compliance savings.",
  "impact": [
   "Exports of black mass and other CRM-rich waste could face duties or quotas; with black mass now hazardous waste, battery scrap recycled in the EU will find it harder to go back to China",
   "Harmonised end-of-waste and EPR rules cut the cost of selling recycled materials and meeting take-back duties across member states",
   "WEEE becomes a directly applicable regulation, harmonising producer responsibility for storage electronics, inverters and chargers"
  ],
  "bi": {
   "levelNote": "Now proposed; will reshape the rules for battery recycling and recycled materials",
   "compliance": [
    "The proposed WEEE Regulation harmonises producer responsibility; inverters and storage electronics still need registration and take-back financing"
   ],
   "access": [
    "The Commission may restrict exports of CRM-rich waste including black mass, further narrowing export routes for EU plant scrap and recyclates"
   ],
   "support": [
    "A single market for secondary raw materials favours recycling and recycled-material sourcing in the EU"
   ],
   "actions": [
    "Track the proposal in Parliament and Council",
    "Assess a recycling footprint in the EU"
   ],
   "segments": [
    "Recycling",
    "Materials sourcing",
    "EU production"
   ]
  },
  "act": {
   "statusNote": "Package proposed by the Commission on 15 Dec 2026 (Circular Economy Act regulation, WEEE Regulation and more); now before Parliament and Council"
  },
  "milestones": [
   "Commission proposes the Circular Economy Act",
   "EU end-of-waste criteria for battery black mass planned"
  ]
 },
 "wsr": {
  "name": "Waste Shipment Regulation (WSR)",
  "short": "Waste Shipment Regulation",
  "tags": [
   "Waste battery shipments",
   "Black mass",
   "Export restrictions",
   "Electronic filing"
  ],
  "summary": "Regulation (EU) 2024/1157 replaces the 2006 Waste Shipment Regulation. Shipments within the EU move to fully electronic notification under a strengthened prior written notification and consent procedure; exports of hazardous waste to non-OECD countries are banned, and non-hazardous waste may only go to countries that apply and show they can manage it soundly; exports to OECD countries are monitored more closely.",
  "impact": [
   "Once waste lithium batteries (16 06 07*) and black mass are hazardous waste, they cannot be exported to non-OECD countries, including China",
   "Shipping waste batteries across EU borders requires electronic prior notification and consent"
  ],
  "bi": {
   "levelNote": "Decides whether waste batteries and black mass can cross borders or leave the EU",
   "compliance": [
    "From 21 May 2026 waste shipments within the EU must be filed electronically with prior written consent",
    "Cross-border shipments of production scrap from EU plants (including lithium-battery production waste 16 06 24*) are covered too"
   ],
   "access": [
    "Once black mass is managed as hazardous waste from December 2026, it cannot be exported to China or other non-OECD countries — the route of shipping EU-recovered black mass home for refining is essentially closed"
   ],
   "support": [
    "Pushes a closed loop of recycling, refining and recycled material inside the EU; companies building hydrometallurgy capacity in the EU benefit"
   ],
   "actions": [
    "Map current cross-border flows of scrap and black mass and adjust them before December 2026",
    "Assess building or partnering on hydrometallurgy capacity in the EU"
   ],
   "segments": [
    "Recycling",
    "EU production",
    "Materials sourcing"
   ]
  },
  "council": [
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Regulation applies; electronic filing mandatory",
   "Hazardous classification of black mass applies (see List of Waste delegated decision)"
  ]
 },
 "black-mass": {
  "name": "Update of battery waste codes: black mass classified as hazardous",
  "short": "Black mass classified as hazardous",
  "tags": [
   "Black mass",
   "List of Waste",
   "Hazardous waste"
  ],
  "summary": "Delegated Decision (EU) 2025/934 (C(2025) 1360) amends chapter 16 06 of the European List of Waste: new battery waste codes by chemistry, with waste lithium batteries as 16 06 07* and lithium-battery production waste as 16 06 24*, and black mass managed as hazardous waste. Following the corrigendum published on 19 August 2025, it applies from 9 December 2026 (originally 9 November). A Council document notes the Commission may propose further export restrictions if needed.",
  "impact": [
   "Black mass becomes hazardous waste and, combined with the Waste Shipment Regulation, cannot be exported to non-OECD countries",
   "EU recyclers must operate under hazardous-waste rules"
  ],
  "bi": {
   "levelNote": "Closes the route of exporting black mass to non-OECD countries",
   "compliance": [
    "Lithium-battery production waste at EU plants must be classified, stored, transported and handed over under hazardous-waste codes"
   ],
   "access": [
    "Black mass can no longer be exported to China or other non-OECD countries for refining"
   ],
   "support": [
    "Demand rises for European hydrometallurgy and recycled-material capacity"
   ],
   "actions": [
    "Adjust waste classification and treatment contracts before December 2026",
    "Assess EU refining capacity or partnerships with European recyclers"
   ],
   "segments": [
    "Recycling",
    "EU production"
   ]
  },
  "milestones": [
   "Commission adopts the delegated decision",
   "New waste codes apply"
  ],
  "act": {
   "ref": "Delegated Decision (EU) 2025/934",
   "statusNote": "Adopted 5 Mar 2025; applies from 9 Dec 2026 after the corrigendum of 19 Aug 2025",
   "basis": "Waste Framework Directive (amends the List of Waste, Decision 2000/532/EC)"
  }
 },
 "ppwr": {
  "name": "Packaging and Packaging Waste Regulation (PPWR)",
  "short": "Packaging Regulation (PPWR)",
  "tags": [
   "Transport packaging",
   "Recyclability",
   "Reuse",
   "Packaging EPR"
  ],
  "summary": "Regulation (EU) 2025/40 replaces the Packaging Directive with a directly applicable regulation. All packaging must be recyclable (graded requirements from 2030), plastic packaging has minimum recycled content, transport packaging and pallets have reuse targets, empty space and over-packaging are limited, labels are harmonised, and member states must run packaging EPR schemes.",
  "impact": [
   "Transport packaging, pallets and cushioning for batteries and storage products must meet recyclability and reuse requirements",
   "Importers placing packaging on the EU market take on packaging EPR obligations"
  ],
  "bi": {
   "levelNote": "Affects packaging design and logistics costs for battery products",
   "compliance": [
    "From 12 August 2026 packaging must meet the essential requirements; importers must register and report under packaging EPR in each country",
    "From 2030 a share of pallets, crates and other transport packaging used within the EU must be reusable"
   ],
   "access": [
    "Packaging that fails recyclability or labelling requirements cannot be placed on the EU market"
   ],
   "support": [],
   "actions": [
    "Review export packaging materials and design against recyclability rules",
    "Use reusable transport packaging between EU warehouses and plants"
   ],
   "segments": [
    "Exports to the EU",
    "EU production",
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Environment Council general approach",
    "body": "Environment Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Belgian Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Regulation applies",
   "Packaging recyclability and transport-packaging reuse targets"
  ]
 },
 "weee": {
  "name": "Waste Electrical and Electronic Equipment Directive (WEEE)",
  "short": "WEEE Directive",
  "tags": [
   "E-waste",
   "Producer responsibility",
   "Storage systems",
   "Inverters"
  ],
  "summary": "Directive 2012/19/EU (recast). Producers of electrical and electronic equipment are responsible for end-of-life take-back: registration in each member state, separate-collection marking, financing collection and treatment, and collection and recovery targets. Batteries are covered by the Batteries Regulation, but electronics in storage systems, inverters and charging equipment fall under WEEE. On 15 December 2026, alongside the Circular Economy Act, the Commission proposed a WEEE Regulation (COM(2026) 1163) to replace the directive: it keeps the six existing categories and reportedly adds four (PV panels, wind turbines, cables, data-centre equipment), sets a 65% collection target for each of categories 1–6 based on the average placed on the market over the previous three years, and reportedly applies two years after entry into force. The current directive applies until then.",
  "impact": [
   "Makers of storage systems, inverters and chargers must register and meet take-back obligations in each country of sale",
   "The proposed regulation harmonises national rules and raises collection targets, which may increase producers' take-back fees"
  ],
  "bi": {
   "levelNote": "Covers take-back for storage systems, inverters and other electrical equipment",
   "compliance": [
    "Register as a WEEE producer in each country of sale, mark products and finance take-back; Art. 17 requires EU-based distance sellers to appoint an authorised representative in other member states, while rules for third-country firms are set nationally (Germany, France and others require one)",
    "Battery parts fall under the Batteries Regulation's EPR, registered separately from WEEE"
   ],
   "access": [
    "Equipment without WEEE registration cannot be sold in most member states"
   ],
   "support": [],
   "actions": [
    "Determine which parts of a storage system fall under WEEE and which under the Batteries Regulation",
    "Track the proposed WEEE Regulation (COM(2026) 1163) in Parliament and Council"
   ],
   "segments": [
    "Energy storage systems",
    "Exports to the EU"
   ]
  },
  "milestones": [
   "Entry into force",
   "Transposition deadline",
   "Commission proposes a WEEE Regulation to replace the directive (COM(2026) 1163)"
  ]
 },
 "weee-2024": {
  "name": "Targeted amendment of the WEEE Directive (PV panels etc.)",
  "short": "WEEE targeted amendment",
  "tags": [
   "PV panels",
   "Retroactive liability"
  ],
  "summary": "Directive (EU) 2024/884 responds to a Court of Justice ruling by changing how take-back costs are shared for PV panels and equipment brought into scope in 2018, removing retroactive liability for products placed on the market earlier.",
  "impact": [
   "Clearer rules on take-back costs for PV modules in PV-plus-storage products"
  ],
  "bi": {
   "levelNote": "Mainly concerns PV modules",
   "compliance": [
    "PV modules in PV-plus-storage products bear take-back costs under the amended rules"
   ],
   "access": [],
   "support": [],
   "actions": [],
   "segments": [
    "Energy storage systems"
   ]
  },
  "milestones": [
   "Transposition deadline"
  ]
 },
 "elv": {
  "name": "Regulation on circularity requirements for vehicle design and end-of-life vehicles (ELV Regulation)",
  "short": "End-of-Life Vehicles Regulation",
  "tags": [
   "Circular design",
   "Recycled plastic",
   "EV battery dismantling"
  ],
  "summary": "Replaces the End-of-Life Vehicles Directive and the 3R type-approval directive with a regulation introducing circular design requirements, minimum recycled plastic in new vehicles, and obligations to remove traction batteries and motors from end-of-life vehicles.",
  "impact": [
   "EV batteries must be removed from end-of-life vehicles before treatment, linking to the Batteries Regulation's recycling system",
   "Recycled-plastic requirements for new vehicles affect vehicle and component supply chains"
  ],
  "bi": {
   "levelNote": "Passed on through carmakers; affects traction battery design and recycling",
   "compliance": [
    "Vehicles must be designed so traction batteries can be removed, and batteries must be taken out before treatment; carmakers will ask battery suppliers for dismantling information and design cooperation"
   ],
   "access": [
    "Battery packs that do not meet carmakers' circular-design requirements will struggle to enter European vehicle programmes"
   ],
   "support": [
    "Centralised removal of end-of-life EV batteries provides steady feedstock for second life and recycling"
   ],
   "actions": [
    "Design packs for removability and prepare dismantling instructions",
    "Assess second-life or recycling operations in the EU"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Recycling"
   ]
  },
  "council": [
   {
    "label": "Environment Council general approach",
    "body": "Environment Council"
   }
  ]
 },
 "nzia": {
  "name": "Net-Zero Industry Act (NZIA)",
  "short": "Net-Zero Industry Act",
  "tags": [
   "Battery manufacturing",
   "40% EU capacity",
   "Non-price criteria",
   "Faster permitting"
  ],
  "summary": "Aims for EU manufacturing capacity of net-zero technologies to meet 40% of deployment needs by 2030. Lists batteries and storage as net-zero technologies and creates net-zero strategic projects with faster permitting, non-price (sustainability and resilience) criteria in public procurement and renewable auctions, net-zero acceleration valleys and regulatory sandboxes.",
  "impact": [
   "Batteries and storage count as net-zero technologies and can apply for strategic-project status and fast permitting (≤12/18 months for manufacturing)",
   "At least 30% of renewable auction volume (or 6 GW a year) must apply resilience and other non-price criteria — supply from a country with more than 50% share of a technology scores worse",
   "Public procurement must assess sustainability and resilience"
  ],
  "bi": {
   "levelNote": "Batteries and storage are net-zero technologies; also shapes access to public projects",
   "compliance": [
    "Bids in public procurement and renewable auctions must document sustainability, cybersecurity and supply-chain resilience"
   ],
   "access": [
    "At least 30% of renewable auction volume (or 6 GW a year) must apply non-price criteria; products from a third country supplying over 50% of a technology lose points — Chinese storage and inverters become less competitive in these tenders",
    "Public procurement also applies resilience scoring"
   ],
   "support": [
    "EU battery plants can apply for net-zero strategic-project status, with permitting cut to 12 or 18 months and priority handling",
    "Net-zero acceleration valleys and regulatory sandboxes can be set up"
   ],
   "actions": [
    "Study the non-price criteria in target countries' auctions and procurement",
    "Apply early for strategic-project status for EU plant projects"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Energy storage systems",
    "EU production",
    "Exports to the EU"
   ]
  },
  "council": [
   {
    "label": "Competitiveness Council general approach",
    "body": "Competitiveness Council (COMPET)"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Belgian Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Commission adopts implementing regulation on non-price criteria in renewable auctions",
   "Non-price criteria in auctions apply",
   "Benchmark year for 40% EU manufacturing capacity"
  ]
 },
 "iaa": {
  "name": "Industrial Accelerator Act (IAA)",
  "short": "Industrial Accelerator Act",
  "tags": [
   "Made in EU",
   "Low-carbon label",
   "FDI screening",
   "Batteries"
  ],
  "summary": "A new framework to accelerate capacity and decarbonisation in strategic sectors: ‘Made in EU’ and low-carbon requirements in public procurement and public support, conditions on large foreign direct investment in strategic sectors including batteries (such as joint ventures, technology transfer and local staff), and amendments to the NZIA and other laws. Handled in Parliament jointly by INTA, ITRE and IMCO.",
  "impact": [
   "Batteries are a strategic sector: foreign battery investments may face conditions on ownership, technology transfer and localisation",
   "‘Made in EU’ and low-carbon requirements in procurement and subsidies affect battery and EV supply-chain location",
   "The rapporteurs' draft report proposes raising ‘Made in Europe’ and low-carbon thresholds for strategic sectors to 50% by 2036 and tightening the seven conditions under which third-country content counts as EU origin"
  ],
  "bi": {
   "levelNote": "‘Made in EU’ rules and FDI conditions directly decide the market space for Chinese battery makers in the EU",
   "compliance": [
    "Access to public procurement or subsidy schemes requires proof of EU origin for batteries and key components (phased in under the proposal to cells, BMS, cathode materials and more)"
   ],
   "access": [
    "Procurement and subsidies will favour ‘Made in EU’: the proposal requires storage battery systems to originate in the EU and systems above 1 MWh to use an EU-made BMS; EV incentives phase in EU production of battery components",
    "Large FDI in strategic sectors may face joint-venture, technology-transfer and local-staffing conditions, affecting new or expanded Chinese battery plants in the EU",
    "The EU-cell shares proposed in the Franco-German deal (10% → 20% → 70%) are still under negotiation; the final threshold decides the room for imported cells"
   ],
   "support": [
    "Batteries made in the EU benefit from procurement and subsidy preferences — companies already producing in Europe gain"
   ],
   "actions": [
    "Quantify the compliance gap of current products under different ‘Made in EU’ shares",
    "Assess localising components (BMS, cathode materials) at European plants",
    "Track the final FDI conditions and plan joint-venture or technology-partnership structures early"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Energy storage systems",
    "BMS/EMS",
    "EU production",
    "Exports to the EU"
   ]
  },
  "council": [
   {
    "label": "Competitiveness and Growth Working Party discusses Presidency compromise text (9–10)",
    "body": "Competitiveness and Growth Working Party",
    "note": "Main change: the broad ‘Made in Europe’ concept replaced by a trade-agreement and product-specific market-access system"
   },
   {
    "label": "Competitiveness Council: Irish Presidency reports on progress",
    "body": "Competitiveness Council (COMPET)"
   }
  ],
  "tracking": {
   "source": "EP Legislative Train",
   "items": [
    "Commission opens public consultation (until 2025-07-09)",
    "Commission publishes the IAA proposal COM(2026)100: manufacturing at 20% of GDP by 2035, ‘Made in Europe’ and low-carbon preferences, stronger FDI screening, industrial acceleration areas, simpler permitting",
    "Joint INTA/ITRE/IMCO procedure (Rule 59); three rapporteurs appointed: Cavazzini (INTA), Grudler (ITRE), Jouvet (IMCO)",
    "Rapporteurs publish joint draft report (267 amendments): ‘Made in Europe’ and low-carbon thresholds up to 50% by 2036; maritime manufacturing included; strategic materials extended to construction plastics; higher EU content for wind, solar, heat pumps and nuclear",
    "Joint committee vote (Legislative Train schedule)",
    "Joint committees adopt report A10-0349/2026 and decide to enter trilogues (MLex earlier reported over 5,000 amendments)",
    "Plenary announces the committee decision to enter trilogues (Rule 72)"
   ],
   "outlook": "The three Parliament committees obtained a negotiating mandate on 2026-12-14; the Council position is expected around early 2027, followed by trilogues; member states are clearly divided over the ‘Made in Europe’ concept.",
   "src": [
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ]
  }
 },
 "nzia-nonprice": {
  "name": "Implementing regulation on non-price criteria in renewable auctions",
  "short": "Auction non-price criteria",
  "tags": [
   "Auctions",
   "Resilience criteria",
   "Cybersecurity",
   "Single-source dependence"
  ],
  "summary": "Under Article 26 of the NZIA, sets the non-price criteria renewable auctions must apply: responsible business conduct, cybersecurity and data security, ability to deliver on time, and resilience — if more than 50% of a net-zero technology or its main components comes from a single third country, products from that country are disadvantaged in scoring. Auctions must apply them from 30 December 2025.",
  "impact": [
   "In solar, wind and storage auctions, main components from China may lose points"
  ],
  "bi": {
   "levelNote": "Directly affects the competitiveness of Chinese storage and inverters in European auctions",
   "compliance": [
    "Bids must document cybersecurity, data security and responsible business conduct"
   ],
   "access": [
    "At least 30% of auction volume (or 6 GW a year) must apply resilience criteria; products from countries with over 50% dependence (such as China) are disadvantaged"
   ],
   "support": [
    "Storage systems and components made in the EU score better"
   ],
   "actions": [
    "Study how resilience criteria are scored in key countries' auctions",
    "Assess localising key components to meet resilience requirements"
   ],
   "segments": [
    "Energy storage systems",
    "Exports to the EU",
    "EU production"
   ]
  },
  "milestones": [
   "Commission adopts the implementing regulation",
   "Non-price criteria in auctions apply"
  ],
  "act": {
   "ref": "Implementing Regulation (EU) 2025/1176",
   "statusNote": "Adopted 23 May 2025; Commission guidance on application issued in 2026 (C/2026/4113)",
   "basis": "NZIA, Article 26"
  }
 },
 "fsr": {
  "name": "Foreign Subsidies Regulation (FSR)",
  "short": "Foreign Subsidies Regulation",
  "tags": [
   "Foreign subsidies",
   "Merger notification",
   "Public procurement",
   "Ex officio review"
  ],
  "summary": "Regulation (EU) 2022/2560. The Commission can review foreign subsidies that distort the internal market: mergers with EU turnover ≥ €500 million and foreign financial contributions ≥ €50 million must be notified; bids in public procurement worth ≥ €250 million must declare foreign financial contributions; and the Commission can open ex officio reviews. Remedies include commitments, prohibiting deals or excluding bids. It has been used on Chinese bidders for a Romanian solar park (the bidders withdrew) and on wind equipment.",
  "impact": [
   "Domestic subsidies received by Chinese battery makers for EU acquisitions or new plants may be reviewed",
   "Bids for large storage and grid procurement must declare foreign financial contributions"
  ],
  "bi": {
   "levelNote": "A key review tool for Chinese investment and bids in the EU",
   "compliance": [
    "Mergers and procurement bids above the thresholds must declare foreign financial contributions to the Commission (government grants, low-interest loans, tax breaks)"
   ],
   "access": [
    "The Commission can review subsidies behind EU battery plants ex officio and require commitments or conditions; bids can be excluded from procurement"
   ],
   "support": [],
   "actions": [
    "Compile the group's domestic subsidies and financing support into an FSR filing library",
    "Check notification thresholds before bidding for large storage projects"
   ],
   "segments": [
    "EU production",
    "Energy storage systems",
    "Exports to the EU"
   ]
  },
  "council": [
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "French Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Regulation applies",
   "Prior notification for mergers and procurement applies"
  ]
 },
 "forced-labour": {
  "name": "Regulation prohibiting products made with forced labour",
  "short": "Forced Labour Regulation",
  "tags": [
   "Forced labour",
   "Supply chain",
   "Market ban"
  ],
  "summary": "Regulation (EU) 2024/3015 bans placing, making available or exporting products made with forced labour on the EU market, regardless of origin or company size. Competent authorities and the Commission investigate on a risk basis; confirmed products must be withdrawn and disposed of. The Commission must issue guidelines and a database of forced-labour risk areas and products.",
  "impact": [
   "If graphite, lithium or polysilicon supply chains are found to involve forced labour, the related battery products will be banned from sale"
  ],
  "bi": {
   "levelNote": "Applies to all companies and products; a confirmed finding means a sales ban",
   "compliance": [
    "Companies must be able to show their supply chains are free of forced labour and provide traceability information in investigations"
   ],
   "access": [
    "Products found to involve forced labour must be withdrawn from the EU market and can return only after the parts are replaced — a direct risk for supply chains with raw materials from high-risk regions"
   ],
   "support": [],
   "actions": [
    "Trace graphite, lithium and other raw materials back to the mine",
    "Track the Commission's risk-area and product database"
   ],
   "segments": [
    "Materials sourcing",
    "Cell/module manufacturing",
    "Exports to the EU"
   ]
  },
  "council": [
   {
    "label": "COREPER adopts the Council negotiating mandate",
    "body": "COREPER II"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Belgian Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Deadline for Commission guidelines and risk database",
   "Regulation applies"
  ]
 },
 "csddd": {
  "name": "Corporate Sustainability Due Diligence Directive (CSDDD)",
  "short": "CSDDD",
  "tags": [
   "Due diligence",
   "Human rights",
   "Environment",
   "Value chain"
  ],
  "summary": "Directive (EU) 2024/1760 requires large companies to identify, prevent and mitigate adverse human-rights and environmental impacts in their own operations, subsidiaries and upstream business partners. Omnibus I (Directive (EU) 2026/470) sharply narrowed its scope and postponed it: the EU civil-liability regime and the climate transition plan obligation were removed, and application moved to July 2029.",
  "impact": [
   "Overlaps with battery due diligence under the Batteries Regulation; large EU companies need one integrated system"
  ],
  "bi": {
   "levelNote": "After Omnibus I only very large companies are covered",
   "compliance": [
    "EU companies above the thresholds (and non-EU companies with qualifying EU turnover) must carry out value-chain due diligence; thresholds were raised by Omnibus I"
   ],
   "access": [
    "European customers (carmakers, energy companies) will pass due-diligence requirements on to battery suppliers"
   ],
   "support": [],
   "actions": [
    "Assess whether the Batteries Regulation system needs extending to CSDDD scope",
    "Prepare answers to customer due-diligence questionnaires"
   ],
   "segments": [
    "EU production",
    "Materials sourcing"
   ]
  },
  "council": [
   {
    "label": "Competitiveness Council general approach",
    "body": "Competitiveness Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Transposition deadline (as amended by Omnibus I)",
   "Due-diligence obligations apply (as amended by Omnibus I)"
  ]
 },
 "omnibus-i": {
  "name": "Omnibus I: simplification of CSRD and CSDDD",
  "short": "Omnibus I simplification",
  "tags": [
   "Omnibus simplification",
   "CSRD",
   "CSDDD"
  ],
  "summary": "Directive (EU) 2026/470, published 26 February 2026 and in force since 18 March 2026. Sharply narrows the scope of the Corporate Sustainability Reporting Directive (CSRD) and the CSDDD, replacing the ‘two out of three’ test with stricter cumulative thresholds; removes the EU civil-liability regime and climate transition plan obligation from the CSDDD. Transposition deadline 19 March 2027 for the CSRD changes and 26 July 2028 for the CSDDD changes.",
  "impact": [
   "Most mid-sized EU subsidiaries no longer need CSRD reporting or CSDDD due diligence"
  ],
  "bi": {
   "levelNote": "Lightens reporting and due-diligence burdens for EU subsidiaries",
   "compliance": [
    "Re-check under the new thresholds whether EU subsidiaries still need CSRD reporting and CSDDD due diligence (exact employee and turnover thresholds to verify)"
   ],
   "access": [],
   "support": [
    "Lower reporting and due-diligence burden"
   ],
   "actions": [
    "Review CSRD reporting plans against the new thresholds"
   ],
   "segments": [
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Council adopts negotiating mandate",
    "body": "COREPER I"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Danish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Transposition deadline for CSRD changes",
   "Transposition deadline for CSDDD changes"
  ]
 },
 "gpsr": {
  "name": "General Product Safety Regulation (GPSR)",
  "short": "General Product Safety Regulation",
  "tags": [
   "Consumer product safety",
   "Recalls",
   "Online sales",
   "Power banks"
  ],
  "summary": "Regulation (EU) 2023/988 replaces the General Product Safety Directive. Applies to consumer products, including power banks, portable power stations and home storage, requiring risk analysis, technical documentation, traceability and a responsible person in the EU. Online marketplaces must cooperate, accidents must be reported through the Safety Business Gateway, and recall procedures are standardised.",
  "impact": [
   "Battery products sold to consumers need an EU responsible person and must meet labelling, traceability and accident-reporting rules"
  ],
  "bi": {
   "levelNote": "Affects power banks, portable power stations and other consumer battery products",
   "compliance": [
    "Consumer battery products need an EU-based responsible economic operator, with manufacturer and responsible-person details on product and packaging",
    "Safety incidents must be reported via the EU portal; recalls must notify consumers and offer remedies"
   ],
   "access": [
    "Marketplaces such as Amazon will require responsible-person and safety information or delist the product"
   ],
   "support": [],
   "actions": [
    "Check EU responsible persons and labels for consumer products",
    "Set up incident-reporting and recall procedures"
   ],
   "segments": [
    "Exports to the EU",
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Czech Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Regulation applies"
  ]
 },
 "rohs": {
  "name": "Restriction of Hazardous Substances in electrical and electronic equipment (RoHS)",
  "short": "RoHS Directive",
  "tags": [
   "Hazardous substances",
   "BMS",
   "Power conversion",
   "CE"
  ],
  "summary": "Directive 2011/65/EU (RoHS 2) restricts lead, mercury, cadmium, hexavalent chromium, PBB, PBDE and four phthalates in electrical and electronic equipment as a condition for CE marking. Batteries themselves are outside RoHS (covered by the Batteries Regulation), but the BMS, power conversion, cabling and charging equipment in storage systems must comply.",
  "impact": [
   "Electronic parts of storage systems need RoHS compliance documentation"
  ],
  "bi": {
   "levelNote": "Electronic parts of storage systems must comply",
   "compliance": [
    "Electronics in storage systems, inverters and chargers must meet substance limits and be covered in the technical file and declaration of conformity"
   ],
   "access": [
    "Electrical equipment that fails RoHS cannot carry the CE mark"
   ],
   "support": [],
   "actions": [
    "Check RoHS test reports from suppliers of storage-system electronics"
   ],
   "segments": [
    "Energy storage systems",
    "BMS/EMS",
    "Exports to the EU"
   ]
  },
  "milestones": [
   "Entry into force",
   "Transposition deadline"
  ]
 },
 "pfas": {
  "name": "Universal PFAS restriction (per- and polyfluoroalkyl substances)",
  "short": "Universal PFAS restriction",
  "tags": [
   "PFAS",
   "PVDF",
   "Electrolyte",
   "REACH"
  ],
  "summary": "A restriction proposal covering some 10,000 substances, submitted by five countries in 2023 and advancing under the REACH restriction procedure. ECHA's Committee for Risk Assessment (RAC) adopted its opinion on 2 March 2026, rejecting a blanket exemption for fluoropolymers; the Committee for Socio-economic Analysis (SEAC) agreed its draft opinion on 10 March 2026 and consulted until 25 May. SEAC did not accept excluding fluoropolymers from scope but supports targeted derogations for specific uses without alternatives; its final opinion is expected by end-2026, after which the Commission and REACH Committee decide. In April 2026 the Commission dropped the full REACH revision but stated the PFAS restriction is unaffected.",
  "impact": [
   "PVDF binders, fluorinated electrolyte additives and separator coatings may be restricted, depending on whether battery uses get derogations and how long the transition is"
  ],
  "bi": {
   "levelNote": "PVDF and other fluorinated materials are widely used in electrode binders and electrolytes",
   "compliance": [
    "If adopted, PFAS materials in batteries made or sold in the EU must be substituted within the transition period or used under derogation conditions with reporting"
   ],
   "access": [
    "Battery parts containing PFAS without a derogation may be banned from the EU market"
   ],
   "support": [],
   "actions": [
    "Inventory PFAS uses and quantities in cells (binders, electrolyte, separators, seals)",
    "Assess progress on fluorine-free binders and other substitutes",
    "Engage in the SEAC consultation and the Commission decision through industry associations"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Materials sourcing",
    "EU production"
   ]
  },
  "milestones": [
   "ECHA RAC adopts its opinion",
   "SEAC draft opinion consultation closes",
   "SEAC final opinion (expected)"
  ],
  "act": {
   "ref": "REACH Annex XVII restriction proposal (universal PFAS restriction)",
   "statusNote": "RAC opinion adopted; SEAC final opinion expected end-2026",
   "basis": "REACH, Articles 68–73"
  }
 },
 "lithium-clp": {
  "name": "Hazard classification of lithium salts (lithium carbonate, hydroxide, chloride)",
  "short": "Lithium salt classification",
  "tags": [
   "Lithium carbonate",
   "Lithium hydroxide",
   "Reproductive toxicity",
   "CLP"
  ],
  "summary": "ECHA's RAC recommended in 2021 classifying lithium carbonate, lithium chloride and lithium hydroxide as Category 1A reproductive toxicants and maintained this after review. The Commission included the three salts in the draft 24th adaptation to technical progress (ATP) of CLP, notified to the WTO on 27 November 2025 with adoption planned for Q1 2026; whether it has been adopted is still to be verified.",
  "impact": [
   "Classification as Repr. 1A may trigger follow-up REACH controls and occupational-health requirements, raising costs for cathode and cell production in the EU"
  ],
  "bi": {
   "levelNote": "Raises occupational-health and compliance costs at EU cathode and cell plants",
   "compliance": [
    "Once in force, lithium salts must be labelled and packaged as Repr. 1A substances and plants must tighten exposure controls"
   ],
   "access": [
    "May become a candidate for REACH authorisation or restriction, affecting EU use in the long term"
   ],
   "support": [],
   "actions": [
    "Assess exposure controls where lithium salts are handled at EU plants",
    "Track ATP adoption and application date"
   ],
   "segments": [
    "Materials sourcing",
    "EU production"
   ]
  },
  "milestones": [
   "Draft ATP notified to the WTO"
  ],
  "act": {
   "ref": "Draft 24th CLP adaptation to technical progress (ATP)",
   "statusNote": "Notified to the WTO on 2025-11-27; adoption planned for Q1 2026, current status to verify",
   "basis": "CLP Regulation (EC) 1272/2008, Annex VI"
  }
 },
 "espr": {
  "name": "Ecodesign for Sustainable Products Regulation (ESPR)",
  "short": "Ecodesign Regulation",
  "tags": [
   "Digital product passport",
   "Durability",
   "Steel & aluminium"
  ],
  "summary": "Extends ecodesign from energy-related products to almost all physical goods, setting durability, repairability, recycled content and carbon/environmental footprint requirements, and creates the Digital Product Passport (DPP). Battery requirements are set separately in the Batteries Regulation, but the DPP system is shared with the battery passport.",
  "impact": [
   "Digital product passport infrastructure interoperates with the battery passport",
   "The first working plan prioritises steel and aluminium, upstream materials for batteries and energy equipment"
  ],
  "bi": {
   "levelNote": "Battery requirements are in the Batteries Regulation; ESPR matters mainly through the digital product passport",
   "compliance": [
    "Batteries are not directly subject to ESPR product requirements, but DPP technical standards are shared with the battery passport, so data systems must be compatible"
   ],
   "access": [
    "Future ecodesign requirements for steel, aluminium and other upstream materials will feed into casing and structural-part sourcing"
   ],
   "support": [],
   "actions": [
    "Design the battery-passport system to the common ESPR DPP standards to avoid duplication"
   ],
   "segments": [
    "Materials sourcing"
   ]
  },
  "council": [
   {
    "label": "Competitiveness Council general approach",
    "body": "Competitiveness Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Commission adopts the first ESPR working plan 2025–2030"
  ]
 },
 "emd-reg": {
  "name": "Electricity market design reform (Regulation)",
  "short": "Electricity market reform – Regulation",
  "tags": [
   "Contracts for difference",
   "PPA",
   "Flexibility",
   "Storage"
  ],
  "summary": "Amends Electricity Regulation 2019/943: public support for new renewables and nuclear must use two-way contracts for difference, long-term PPAs are encouraged, non-fossil flexibility needs assessments and support schemes are introduced, and storage and demand response are strengthened.",
  "impact": [
   "Member states must assess flexibility needs and may create support schemes for storage and demand response",
   "PPA promotion and guarantee schemes help storage projects lock in revenues"
  ],
  "bi": {
   "levelNote": "Creates revenue mechanisms for storage — mainly drives demand for storage",
   "compliance": [],
   "access": [],
   "support": [
    "Member states must assess flexibility needs and may set up non-fossil flexibility support schemes for storage and demand response, directly driving storage demand",
    "PPAs and two-way CfDs help storage projects lock in revenue and raise financing"
   ],
   "actions": [
    "Track flexibility assessments and storage support schemes in key countries and prepare bids"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Energy Council general approach",
    "body": "Energy Council (TTE Energy)"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Regulation enters into force"
  ]
 },
 "emd-dir": {
  "name": "Electricity market design reform (Directive)",
  "short": "Electricity market reform – Directive",
  "tags": [
   "Consumer protection",
   "Energy sharing"
  ],
  "summary": "Amends Electricity Directive 2019/944 and the Renewable Energy Directive: stronger consumer rights, fixed-price contracts, energy sharing (including shared storage) and supplier hedging obligations.",
  "impact": [
   "Distributed storage and energy sharing gain a clear legal basis"
  ],
  "bi": {
   "levelNote": "Mainly benefits home and distributed storage",
   "compliance": [],
   "access": [],
   "support": [
    "Energy sharing (including shared storage) gains legal status, driving home and community storage demand"
   ],
   "actions": [
    "Track national transposition and assess home-storage opportunities"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Energy Council general approach",
    "body": "Energy Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Directive enters into force",
   "Transposition deadline"
  ]
 },
 "remit": {
  "name": "Wholesale Energy Market Integrity and Transparency (REMIT revision)",
  "short": "REMIT revision",
  "tags": [
   "Market supervision",
   "ACER"
  ],
  "summary": "Proposed alongside the electricity market reform: strengthens ACER's powers to investigate cross-border market manipulation and extends reporting obligations (including LNG and algorithmic trading).",
  "impact": [
   "Storage operators trading in wholesale electricity markets face fuller transaction-reporting obligations"
  ],
  "bi": {
   "levelNote": "Only affects storage assets trading in wholesale electricity markets",
   "compliance": [
    "Companies operating their own storage assets in EU wholesale markets must meet transaction-reporting obligations"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Check whether own storage-asset operations fall within reporting scope"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "milestones": [
   "Regulation enters into force"
  ]
 },
 "dr-nc": {
  "name": "Network Code on Demand Response (NC DR)",
  "short": "Demand response network code",
  "tags": [
   "Demand response",
   "Storage",
   "Aggregators",
   "Flexibility markets"
  ],
  "summary": "Developed under Article 59 of the Electricity Regulation, drafted jointly by ENTSO-E and the EU DSO Entity and revised by ACER, which submitted it to the Commission on 7 March 2025. Harmonises rules for demand response, aggregation and storage participation in balancing markets and distribution-level flexibility services, and amends the balancing guideline, system operation guideline and demand connection code. Not adopted as of mid-2026.",
  "impact": [
   "Harmonises access rules for storage and aggregators in national balancing and flexibility markets, opening revenue opportunities for storage"
  ],
  "bi": {
   "levelNote": "Harmonises rules for storage in European flexibility markets",
   "compliance": [
    "Storage providing flexibility services must meet prequalification, metering and data-exchange requirements; the EMS needs matching interfaces"
   ],
   "access": [],
   "support": [
    "Common rules lower barriers for storage entering national balancing markets and widen revenue sources for C&I and home storage"
   ],
   "actions": [
    "Track adoption timing",
    "Check EMS support for prequalification and data-exchange requirements"
   ],
   "segments": [
    "Energy storage systems",
    "BMS/EMS"
   ]
  },
  "milestones": [
   "ACER submits its recommendation to the Commission"
  ],
  "act": {
   "ref": "Network code (Commission regulation, not yet adopted)",
   "statusNote": "ACER recommendation submitted 2025-03-07; not adopted as of mid-2026",
   "basis": "Electricity Regulation (EU) 2019/943, Article 59"
  }
 },
 "gas-h2-dir": {
  "name": "Hydrogen and decarbonised gas market Directive",
  "short": "Hydrogen market Directive",
  "tags": [
   "Hydrogen",
   "Natural gas"
  ],
  "summary": "Sets common rules for hydrogen networks and markets, including hydrogen network operators, unbundling and third-party access, and promotes markets for renewable and low-carbon gases.",
  "impact": [
   "Provides a market framework for long-duration storage paths where hydrogen complements batteries"
  ],
  "bi": {
   "levelNote": "Almost no direct impact on battery makers",
   "compliance": [],
   "access": [],
   "support": [
    "Hydrogen both complements and competes with batteries in long-duration storage — useful for market analysis"
   ],
   "actions": [],
   "segments": []
  },
  "council": [
   {
    "label": "Energy Council general approach",
    "body": "Energy Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Transposition deadline (most provisions)"
  ]
 },
 "gas-h2-reg": {
  "name": "Hydrogen and decarbonised gas market Regulation",
  "short": "Hydrogen market Regulation",
  "tags": [
   "Hydrogen",
   "ENNOH"
  ],
  "summary": "Companion to the Directive: sets up the European Network of Network Operators for Hydrogen (ENNOH) and rules on cross-border hydrogen infrastructure planning and tariffs.",
  "impact": [],
  "bi": {
   "levelNote": "Almost no direct impact on battery makers",
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [],
   "segments": []
  },
  "council": [
   {
    "label": "Energy Council general approach",
    "body": "Energy Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ]
 },
 "grids-tene": {
  "name": "Guidelines for trans-European energy infrastructure (TEN-E revision, European Grids Package)",
  "short": "TEN-E revision (Grids Package)",
  "tags": [
   "Grids",
   "Cross-border interconnection",
   "PCI/PMI"
  ],
  "summary": "One of the core laws of the European Grids Package: restructures trans-European energy infrastructure planning with centralised EU-level cross-border planning and extends scope to storage and distribution-grid projects.",
  "impact": [
   "Storage and distribution-grid projects are more likely to become Projects of Common Interest (PCI), gaining funding and fast permitting"
  ],
  "bi": {
   "levelNote": "Storage could enter cross-border infrastructure planning and funding",
   "compliance": [],
   "access": [],
   "support": [
    "Storage projects are more likely to be listed as Projects of Common Interest, with EU funding (CEF) and fast permitting"
   ],
   "actions": [
    "Follow PCI selection for large storage project opportunities"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Energy Council adopts negotiating position on the Grids Package (TEN-E + permitting directive)",
    "body": "Energy Council (TTE Energy)",
    "note": "Asks for an implementing act on the central scenario; 10% of unused congestion income (rising to 25%) for cross-border infrastructure"
   },
   {
    "label": "First (introductory) trilogue",
    "body": "Irish Presidency"
   },
   {
    "label": "Second trilogue: agreement in principle to make sensitivity analysis mandatory",
    "body": "Irish Presidency"
   },
   {
    "label": "Third trilogue",
    "body": "Irish Presidency"
   },
   {
    "label": "Planned final trilogue",
    "body": "Irish Presidency"
   }
  ],
  "tracking": {
   "source": "EP Legislative Train",
   "items": [
    "Commission publishes the European Grids Package, with the TEN-E recast as a core law",
    "Rapporteur Tsvetelina Penkova (S&D) publishes draft report: stronger Commission role in joint energy scenarios; grid optimisation and demand-side options before new build",
    "ITRE committee vote"
   ],
   "outlook": "Aim to reach agreement at the final trilogue on 2026-12-01.",
   "src": [
    null,
    null,
    null
   ]
  }
 },
 "grids-permitting": {
  "name": "Directive accelerating permitting procedures (European Grids Package)",
  "short": "Grid permitting directive",
  "tags": [
   "Permitting",
   "Storage",
   "Grid connection"
  ],
  "summary": "The permitting part of the European Grids Package: amends the Electricity, Renewable Energy and Gas Directives to shorten permitting for grids, renewables, storage and charging infrastructure and improve grid-connection queue rules.",
  "impact": [
   "Permitting and grid connection for battery storage projects should get faster",
   "First-come-first-served grid connection may move to maturity-based ranking",
   "Both Parliament and Council support an overriding public interest presumption and tacit approval"
  ],
  "bi": {
   "levelNote": "Shortens permitting and connection for storage projects, releasing demand faster",
   "compliance": [],
   "access": [],
   "support": [
    "Shorter permitting and connection deadlines for battery storage; the overriding public interest presumption and tacit approval speed up projects",
    "Grid-connection queues may move from first-come-first-served to maturity-based ranking, favouring mature projects"
   ],
   "actions": [
    "Track the trilogue outcome and adjust storage project pipelines in key countries"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Energy Council adopts negotiating position (together with TEN-E)",
    "body": "Energy Council (TTE Energy)",
    "note": "Digital application portals; electricity and renewable projects presumed of overriding public interest; member states may provide tacit approval for intermediate steps; community benefit sharing"
   },
   {
    "label": "First trilogue",
    "body": "Irish Presidency"
   },
   {
    "label": "Second trilogue",
    "body": "Irish Presidency"
   },
   {
    "label": "Third trilogue",
    "body": "Irish Presidency"
   }
  ],
  "tracking": {
   "source": "EP Legislative Train",
   "items": [
    "Rapporteur Niels Fuglsang (S&D) publishes draft report: faster small and repowering projects, EIA exemptions, tacit approval, energy efficiency first and non-wire alternatives, fully digital single window",
    "Deadline for committee amendments",
    "ITRE adopts report: 57 in favour, 3 against, 8 abstentions; trilogue mandate by 64:3"
   ],
   "outlook": "Trilogues under way; third round scheduled for 2026-11-17.",
   "src": [
    null,
    null,
    null
   ]
  }
 },
 "red3": {
  "name": "Renewable Energy Directive revision (RED III)",
  "short": "RED III",
  "tags": [
   "42.5% target",
   "Acceleration areas",
   "Storage"
  ],
  "summary": "Raises the 2030 renewables target to 42.5% (aiming for 45%), creates renewables acceleration areas with permitting deadlines, explicitly includes co-located storage in fast permitting, and strengthens sector targets for transport, industry and buildings.",
  "impact": [
   "Storage co-located with renewables benefits from the same accelerated permitting",
   "Renewable electricity in transport counts towards targets, supporting EV charging"
  ],
  "bi": {
   "levelNote": "Includes a direct obligation on BMS data access and supports storage deployment",
   "compliance": [
    "Article 20a requires manufacturers of home and industrial batteries and EVs to give real-time access to basic BMS data (state of health, state of charge, power set point) for users and third parties, applied once transposed"
   ],
   "access": [
    "Products whose BMS does not open data interfaces may fail requirements in some countries"
   ],
   "support": [
    "Storage co-located with renewables benefits from accelerated permitting",
    "Renewable electricity in transport counts towards targets, supporting EV and charging demand"
   ],
   "actions": [
    "Review BMS data interfaces and access rights and follow national transposition details"
   ],
   "segments": [
    "BMS/EMS",
    "Energy storage systems",
    "Cell/module manufacturing"
   ]
  },
  "council": [
   {
    "label": "Energy Council general approach",
    "body": "Energy Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Swedish Presidency"
   }
  ],
  "milestones": [
   "Directive enters into force",
   "Transposition deadline for permitting provisions",
   "Transposition deadline for other provisions"
  ]
 },
 "eed": {
  "name": "Energy Efficiency Directive recast (EED)",
  "short": "Energy Efficiency Directive",
  "tags": [
   "Energy efficiency first",
   "Data centres"
  ],
  "summary": "Makes an 11.7% reduction in final energy consumption by 2030 (versus the 2020 reference scenario) binding, enshrines the energy efficiency first principle and strengthens energy audit obligations for the public sector and companies.",
  "impact": [
   "Energy-management obligations for large industrial users affect battery plant operations"
  ],
  "bi": {
   "levelNote": "Only affects plants operating in the EU",
   "compliance": [
    "EU plants take on obligations by energy-use size: higher consumers must run an energy management system, others need periodic energy audits (Article 11; exact thresholds to verify)"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Assess energy use at EU plants and set up an energy management system (e.g. ISO 50001) early"
   ],
   "segments": [
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Energy Council general approach",
    "body": "Energy Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Swedish Presidency"
   }
  ],
  "milestones": [
   "Transposition deadline"
  ]
 },
 "epbd": {
  "name": "Energy Performance of Buildings Directive recast (EPBD)",
  "short": "Buildings Directive (EPBD)",
  "tags": [
   "Zero-emission buildings",
   "Charging pre-cabling",
   "Solar"
  ],
  "summary": "New buildings must be zero-emission from 2030, solar obligations are phased in, and new and renovated buildings must have EV charging points and pre-cabling.",
  "impact": [
   "Charging requirements for buildings drive demand for home and commercial charging and home storage"
  ],
  "bi": {
   "levelNote": "Indirectly drives home storage and charging demand",
   "compliance": [],
   "access": [],
   "support": [
    "Charging points and pre-cabling in new and renovated buildings, plus phased rooftop solar obligations, drive home storage demand"
   ],
   "actions": [
    "Track national transposition and assess integrated PV-plus-storage products"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Energy Council general approach",
    "body": "Energy Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Transposition deadline"
  ]
 },
 "co2-cars": {
  "name": "CO2 emission standards for cars and vans (2035 zero-emission)",
  "short": "Car CO2 standards",
  "tags": [
   "2035",
   "Electric vehicles",
   "Demand side"
  ],
  "summary": "Amends Regulation 2019/631: new cars must cut CO2 by 55% and vans by 50% versus 2021 by 2030, and both by 100% by 2035 — a de facto end to new combustion-engine sales. The core policy driver of EU traction-battery demand.",
  "impact": [
   "Shapes the EU traction-battery demand curve",
   "Later amended by 2025/1214 (three-year averaging) and 2025/0420(COD) (2035 target adjustment)"
  ],
  "bi": {
   "levelNote": "The core driver of EU traction-battery demand",
   "compliance": [],
   "access": [
    "Carmakers' electrification pace sets traction-battery orders; target changes (see the 2035 revision) directly shift the demand curve"
   ],
   "support": [
    "The −55% (2030) and deep 2035 targets secure long-term European demand for EVs and traction batteries"
   ],
   "actions": [
    "Update European traction-battery demand forecasts and capacity plans as targets change"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Exports to the EU",
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Environment Council general approach",
    "body": "Environment Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Czech Presidency"
   }
  ],
  "milestones": [
   "Amending regulation enters into force",
   "Cars −55% / vans −50%",
   "Cars and vans −100% (original text)"
  ]
 },
 "co2-flex-2025": {
  "name": "Car CO2 standards: compliance flexibility for 2025–2027",
  "short": "CO2 three-year averaging",
  "tags": [
   "Automotive Action Plan",
   "Urgent procedure"
  ],
  "summary": "Lets carmakers comply on the basis of 2025–2027 three-year average emissions instead of yearly checks, easing penalty pressure under the 2025 target. Parliament fast-tracked it under the urgent procedure.",
  "impact": [
   "Eases short-term pressure on carmakers to push EVs at discounted prices for compliance, affecting 2025–2026 battery demand"
  ],
  "bi": {
   "levelNote": "Shifts the timing of traction-battery demand in 2025–2027",
   "compliance": [],
   "access": [
    "Three-year averaging eases carmakers' short-term pressure; EV roll-out in 2025–2026 may slow and order expectations should be lowered"
   ],
   "support": [],
   "actions": [
    "Check 2025–2027 order timing with European carmaker customers"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Exports to the EU"
   ]
  },
  "milestones": [
   "Amending regulation enters into force"
  ]
 },
 "co2-revision-2035": {
  "name": "Revision of light-duty vehicle CO2 standards and vehicle labelling (Automotive Package)",
  "short": "2035 target revision",
  "tags": [
   "Automotive Package",
   "2035",
   "EU-made low-carbon steel"
  ],
  "summary": "Core proposal of the December 2025 Automotive Package: the 2035 target is cut from 100% to 90%, with the remaining 10% offset by EU-made low-carbon steel and sustainable fuels; the 2030 van target falls from 50% to 40%; super-credits for small EU-made EVs; and a new vehicle-labelling regulation replaces 1999/94/EC. The same package includes the ‘Battery Booster’ strategy.",
  "impact": [
   "Leaves room for PHEVs and range extenders after 2035, lowering long-term battery demand expectations",
   "Super-credits for ‘Made in EU’ small EVs favour the EU battery supply chain",
   "Multi-year averaging for 2030–2032"
  ],
  "bi": {
   "levelNote": "Decides the size of European traction-battery demand after 2035 and links it to ‘Made in Europe’",
   "compliance": [],
   "access": [
    "The 2035 target drops from 100% to 90% (options in Parliament go lower), keeping room for PHEVs and range extenders and lowering expected BEV share and battery demand",
    "Small EVs made in the EU earn super-credits, favouring models using European-made batteries",
    "The Franco-German deal proposes limiting purchase incentives and public procurement to European-made vehicles and raising the EU-made share of batteries step by step"
   ],
   "support": [
    "The Automotive Package also launches the ‘Battery Booster’ strategy to support European battery production (relevant for EU plants)"
   ],
   "actions": [
    "Model European traction-battery demand under scenarios (90%, 87.5% etc.)",
    "Assess opportunities for PHEV and range-extender battery lines",
    "Track Battery Booster funding and eligibility"
   ],
   "segments": [
    "Cell/module manufacturing",
    "Exports to the EU",
    "EU production"
   ]
  },
  "council": [
   {
    "label": "First informal exchange of views in the Working Party on the Environment",
    "body": "Working Party on the Environment"
   },
   {
    "label": "Environment Council policy debate",
    "body": "Environment Council"
   },
   {
    "label": "Second Environment Council policy debate",
    "body": "Environment Council"
   },
   {
    "label": "Member States fail to agree a Council position (media reports)",
    "body": "Coreper"
   },
   {
    "label": "Member States still fail to agree; Council position postponed to 2027 (media reports)",
    "body": "Council"
   }
  ],
  "tracking": {
   "source": "EP Legislative Train",
   "items": [
    "Commissioner Hoekstra presents the proposal to ENVI and answers questions",
    "Massimiliano Salini (EPP) appointed rapporteur",
    "Rapporteur publishes draft report (proposing further major changes)",
    "EESC adopts opinion (rapporteur Matteo Borsani)",
    "Committee of the Regions adopts opinion on the Automotive Package",
    "Plenary adopts Parliament's negotiating position (363 : 189 : 102): 95% cut for cars in 2035, up to 7.5% of it offset with EU low-carbon steel",
    "Press report (electrive): Member States still had no Council position on 9 December; the Presidency will try again on 16 December",
    "Press report (electrive): talks still produced no compromise; the Council vote is postponed to 2027 and passes to the Lithuanian Presidency"
   ],
   "outlook": "Parliament adopted its negotiating position on 2026-12-15; Member States failed to agree a Council position on 12-09 and, according to press reports, a further attempt also failed and the vote was postponed to 2027; trilogues start once the Council has a position, at the earliest in H1 2027.",
   "src": [
    null,
    null,
    null,
    null,
    null,
    null,
    "electrive (press)"
   ]
  }
 },
 "afir": {
  "name": "Alternative Fuels Infrastructure Regulation (AFIR)",
  "short": "AFIR (charging infrastructure)",
  "tags": [
   "Charging points",
   "TEN-T",
   "Truck charging",
   "Hydrogen stations",
   "Shore power",
   "Payment & price transparency",
   "AFIR review"
  ],
  "summary": "Replaces the 2014 Alternative Fuels Infrastructure Directive (AFID) with a directly applicable regulation setting binding targets for member states: fleet-based charging capacity (1.3 kW per battery-electric car, 0.8 kW per PHEV), spacing and power of fast-charging pools along the TEN-T core and comprehensive networks, truck charging and hydrogen refuelling targets, and shore power in ports and ground power at airports; plus ad hoc payment, price transparency, open data and smart/bidirectional charging requirements. Article 24 requires the Commission to complete a review by end-2026; a call for evidence was launched in March 2026.",
  "impact": [
   "Fast and megawatt truck-charging networks drive demand for high-power chargers and on-site storage (peak shaving, grid-constrained sites)",
   "New ≥50 kW chargers must accept card payment, and existing ≥50 kW chargers on the TEN-T must be retrofitted by 2027 — a compliance window for charger hardware and payment modules",
   "Open data, smart charging and V2G requirements lay the groundwork for vehicle-grid integration and storage in flexibility markets",
   "The 2026 review may change targets (member states want more flexibility; industry wants them kept) — watch truck-charging and shore-power targets"
  ],
  "bi": {
   "levelNote": "Drives demand through charging-network build-out; on-site storage benefits",
   "compliance": [
    "For charger makers: new ≥50 kW public chargers must accept card payment and meet data and smart-charging requirements"
   ],
   "access": [],
   "support": [
    "Fast and megawatt truck-charging networks drive demand for on-site storage (peak shaving, easing grid constraints)",
    "The 2026 review will decide whether targets are kept or relaxed"
   ],
   "actions": [
    "Develop storage solutions for charging hubs",
    "Track the AFIR review due end-2026"
   ],
   "segments": [
    "Energy storage systems"
   ]
  },
  "council": [
   {
    "label": "Transport Council general approach",
    "body": "Transport Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Swedish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Regulation applies; new ≥50 kW public chargers must accept card/contactless payment",
   "Fast-charging pool every 60 km on the TEN-T core network (≥400 kW per pool, incl. at least one ≥150 kW point)",
   "Commission completes the AFIR review (Article 24)",
   "Existing ≥50 kW public chargers on the TEN-T retrofitted for card payment",
   "TEN-T core fast-charging pools raised to ≥600 kW (incl. at least two ≥150 kW points)",
   "Truck charging every 60 km on the TEN-T core (≥3,600 kW); hydrogen stations every 200 km on the core network and in urban nodes"
  ],
  "tracking": {
   "source": "Commission Have Your Say / public industry sources",
   "items": [
    "Commission launches a call for evidence for the AFIR review, focusing on whether targets remain adequate, especially for heavy-duty charging, port shore power and aviation",
    "AFIR review report (Article 24), possibly with an amending proposal"
   ],
   "outlook": "In December 2025 ten member states asked for more flexibility in meeting the targets; Eurelectric and the charging industry argue for ‘refinement, not replacement’. The review is expected in Q4 2026; any amending proposal will be added as a new procedure under this file.",
   "src": [
    null,
    null
   ]
  }
 },
 "cbam": {
  "name": "Carbon Border Adjustment Mechanism (CBAM)",
  "short": "CBAM",
  "tags": [
   "Carbon border levy",
   "Steel & aluminium",
   "Electricity"
  ],
  "summary": "Requires CBAM certificates, priced in line with the EU carbon price, for imports of iron and steel, aluminium, cement, fertilisers, electricity and hydrogen. A reporting-only transitional period ran from October 2023; the definitive period with payment began on 1 January 2026.",
  "impact": [
   "Aluminium and steel for battery casings and structural parts, and imported electricity, are affected",
   "A provisional agreement extends CBAM to 417 steel and aluminium downstream products from 2028 (whether battery parts are included must be checked against the final list)"
  ],
  "bi": {
   "levelNote": "Batteries are not covered, but steel and aluminium costs rise for EU plants",
   "compliance": [
    "EU plants importing steel and aluminium (casings, structural parts, foil) must declare through an authorised declarant and buy CBAM certificates (definitive period from 2026)"
   ],
   "access": [
    "Batteries are not CBAM goods today; the provisional downstream agreement covers 417 steel and aluminium products from 2028 — check the final list for batteries or battery parts"
   ],
   "support": [],
   "actions": [
    "Estimate CBAM costs of imported steel and aluminium at EU plants and assess EU sourcing or low-carbon aluminium",
    "Track the downstream extension"
   ],
   "segments": [
    "EU production",
    "Materials sourcing"
   ]
  },
  "council": [
   {
    "label": "ECOFIN general approach",
    "body": "ECOFIN"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Czech Presidency"
   }
  ],
  "milestones": [
   "Transitional period starts (reporting only)",
   "Definitive period starts"
  ]
 },
 "cbam-omnibus": {
  "name": "CBAM simplification and strengthening (Omnibus I)",
  "short": "CBAM simplification",
  "tags": [
   "Omnibus simplification",
   "50-tonne exemption"
  ],
  "summary": "Introduces an annual 50-tonne import threshold that exempts about 90% of small importers, simplifies emissions calculation and verification, and postpones the sale of certificates to 2027.",
  "impact": [
   "Lower compliance burden for small importers"
  ],
  "bi": {
   "levelNote": "Eases compliance for small-volume imports",
   "compliance": [
    "Importers below 50 tonnes a year are exempt from CBAM; certificate sales postponed to 2027"
   ],
   "access": [],
   "support": [],
   "actions": [
    "EU plants importing small volumes of steel and aluminium can check whether the exemption applies"
   ],
   "segments": [
    "EU production",
    "Materials sourcing"
   ]
  }
 },
 "cbam-downstream": {
  "name": "Extension of CBAM to downstream goods and anti-circumvention",
  "short": "CBAM downstream extension",
  "tags": [
   "Downstream goods",
   "Steel & aluminium products",
   "Anti-circumvention"
  ],
  "summary": "Proposed on 17 December 2025 (COM(2025) 989) to extend CBAM to steel- and aluminium-intensive downstream products, with anti-circumvention measures and a new method for embedded emissions in imported electricity. The Council agreed its general approach on 12 June 2026 and Parliament its first-reading position on 15 September 2026. A provisional agreement on 1 December 2026 covers 417 steel and aluminium downstream products from 1 January 2028 (about 180 proposed, 457 in Parliament's position); Parliament's lead committee approved the text on 10 December, and formal adoption by the plenary and the Council is pending.",
  "impact": [
   "Check whether battery casings, structural parts and module frames are on the downstream product list"
  ],
  "bi": {
   "levelNote": "Could bring steel and aluminium battery parts into scope",
   "compliance": [
    "If covered, imports of these parts require embedded-emissions declarations and CBAM certificates"
   ],
   "access": [
    "Imported steel and aluminium parts get more expensive, eroding their price advantage over EU sourcing"
   ],
   "support": [],
   "actions": [
    "Check battery-related steel and aluminium parts against the downstream product list (CN codes)",
    "Estimate potential costs from 2028"
   ],
   "segments": [
    "EU production",
    "Materials sourcing",
    "Exports to the EU"
   ]
  },
  "council": [
   {
    "label": "Council general approach",
    "body": "Council"
   }
  ],
  "milestones": [
   "Downstream goods brought into CBAM (proposed)"
  ]
 },
 "ets": {
  "name": "EU Emissions Trading System revision (ETS, Fit for 55)",
  "short": "ETS revision",
  "tags": [
   "Carbon price",
   "Free allocation phase-out",
   "ETS2"
  ],
  "summary": "Raises the 2030 reduction target for ETS sectors to −62% versus 2005, phases out free allocation alongside CBAM (2026–2034), and creates ETS2 covering fuels for buildings and road transport.",
  "impact": [
   "A rising carbon price raises power costs and the energy cost of battery manufacturing",
   "ETS2 raises fuel costs, indirectly supporting EVs"
  ],
  "bi": {
   "levelNote": "Carbon prices raise power costs at EU plants and fund EU battery support",
   "compliance": [
    "Battery manufacturing is generally not directly covered by the ETS (unless a site has large combustion units); carbon costs come indirectly through power prices"
   ],
   "access": [],
   "support": [
    "The ETS-funded Innovation Fund has run a dedicated EV battery manufacturing call — an important funding source for EU battery projects",
    "ETS2 raises fuel costs, indirectly supporting EV demand"
   ],
   "actions": [
    "Sign long-term green PPAs for EU plants to hedge carbon-price risk",
    "Track Innovation Fund battery calls"
   ],
   "segments": [
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Environment Council general approach",
    "body": "Environment Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Czech Presidency"
   }
  ],
  "milestones": [
   "Directive enters into force",
   "Free allocation for CBAM sectors starts phasing down"
  ]
 },
 "ets-2026": {
  "name": "ETS and Market Stability Reserve revision: competitiveness and cost-effective decarbonisation",
  "short": "ETS 2026 revision",
  "tags": [
   "ETS review",
   "Industrial competitiveness"
  ],
  "summary": "Proposed on 17 July 2026 to align the ETS with the 2040 target of −90% net emissions: the linear reduction factor falls from 4.4% to 3.7% (2031–2035) and 1.7% (2036–2040); up to 2% high-quality international credits in 2036–2040; 250 million allowances auctioned to support BioCCS/DACCS removals; extension to aviation, small maritime vessels and municipal waste incineration; free allocation, CBAM and indirect cost compensation kept; companies receiving free allocation must have decarbonisation investment plans from 30 September 2029; a new Industrial Decarbonisation Bank (2031–2040, about €100 billion) with an ETS investment booster in the meantime.",
  "impact": [
   "A slower reduction factor and international credits lower carbon-price expectations after 2030, affecting industrial power prices",
   "Indirect cost compensation continues, benefiting power-intensive manufacturing such as batteries",
   "The Industrial Decarbonisation Bank may become a new funding source for battery and clean-tech projects"
  ],
  "bi": {
   "levelNote": "Affects post-2030 carbon and power prices and adds funding tools",
   "compliance": [],
   "access": [],
   "support": [
    "A new Industrial Decarbonisation Bank (2031–2040, about €100 billion), bridged by an ETS investment booster, may fund battery projects",
    "Indirect cost compensation continues — check whether battery manufacturing is on the eligible list (to verify)",
    "A slower reduction factor helps contain post-2030 carbon prices, lowering power-price risk for EU plants"
   ],
   "actions": [
    "Track the design and eligibility of the Industrial Decarbonisation Bank"
   ],
   "segments": [
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Environment Council policy debate",
    "body": "Environment Council"
   },
   {
    "label": "Environment Council fails to agree a general approach; to resume in H1 2027",
    "body": "Environment Council"
   }
  ],
  "tracking": {
   "source": "EP Legislative Train",
   "items": [
    "Commission publishes proposals revising the ETS Directive and MSR Decision, plus companion proposals on benchmark adjustment and stopping MSR invalidation",
    "ENVI rapporteur Peter Liese (EPP) tables draft report",
    "Deadline for committee amendments",
    "EESC adopts opinion (rapporteur Kädi Ristkok)",
    "Plenary vote pulled from the December agenda; expected January–February 2027"
   ],
   "outlook": "The Council failed to agree on 11 December and Parliament postponed its plenary vote; both now aim to set their positions in early 2027.",
   "src": [
    null,
    null,
    null,
    null,
    null
   ]
  }
 },
 "ev-duties": {
  "name": "Definitive countervailing duties on battery electric vehicles from China",
  "short": "EV countervailing duties on China",
  "tags": [
   "Countervailing duties",
   "Electric vehicles",
   "Trade defence"
  ],
  "summary": "Implementing Regulation (EU) 2024/2754 imposes five-year definitive countervailing duties on battery-electric cars from China from 30 October 2024: BYD 17.0%, Geely 18.8%, SAIC 35.3%, Tesla (Shanghai) 7.8%, other cooperating companies 20.7%, non-cooperating 35.3% (on top of the 10% standard duty). Industry groups are calling for a separate anti-subsidy probe into the battery supply chain.",
  "impact": [
   "Higher costs for vehicle exports to Europe push Chinese carmakers and battery makers to localise in the EU",
   "Batteries are not covered today, but industry is calling for a separate probe into cells and cathode/anode materials"
  ],
  "bi": {
   "levelNote": "Affects traction-battery exports through vehicles and pushes localisation in the EU",
   "compliance": [],
   "access": [
    "Chinese-made EVs with Chinese batteries lose price competitiveness in Europe, indirectly hitting traction-battery exports",
    "Risk of a separate anti-subsidy investigation into batteries and battery materials"
   ],
   "support": [
    "Battery makers producing in the EU for European carmakers or Chinese carmakers with EU plants benefit"
   ],
   "actions": [
    "Assess localising supply alongside customers in the EU",
    "Track any new trade-defence investigation into the battery supply chain"
   ],
   "segments": [
    "Exports to the EU",
    "EU production"
   ]
  },
  "milestones": [
   "Definitive countervailing duties apply (five years)"
  ],
  "act": {
   "ref": "Implementing Regulation (EU) 2024/2754",
   "basis": "Basic Anti-Subsidy Regulation (EU) 2016/1037"
  }
 },
 "cra": {
  "name": "Cyber Resilience Act (CRA)",
  "short": "Cyber Resilience Act",
  "tags": [
   "Digital products",
   "CE marking",
   "Vulnerability reporting",
   "SBOM",
   "BMS/EMS",
   "Chargers",
   "Inverters"
  ],
  "summary": "Regulation (EU) 2024/2847. For the first time sets horizontal mandatory cybersecurity requirements for all ‘products with digital elements’ (connected hardware and software) as a condition for CE marking: secure by design and by default, vulnerability handling, a software bill of materials (SBOM), free security updates during the support period (in principle at least five years), and 24-hour early warning / 72-hour notification of actively exploited vulnerabilities and severe incidents. Products with sector-specific cybersecurity rules (such as type-approved vehicles and medical devices) are excluded.",
  "impact": [
   "Connected home and C&I storage systems, BMS and EMS software, chargers and inverters exported to the EU must meet CRA essential requirements, reflected in the DoC/CE",
   "From 11 September 2026 actively exploited vulnerabilities and severe incidents must be reported via the ENISA single reporting platform — also for products already on the market",
   "Lifecycle vulnerability management, SBOM and security updates are needed throughout the support period",
   "Some categories (important and critical products) need third-party conformity assessment; harmonised standards are being drafted by CEN/CENELEC/ETSI"
  ],
  "bi": {
   "levelNote": "Connected storage and BMS/EMS software are ‘products with digital elements’ — a new condition for CE marking",
   "compliance": [
    "From 11 September 2026 actively exploited vulnerabilities and severe incidents must be reported to the ENISA platform (24-hour early warning, 72-hour notification), including for connected products already on sale",
    "From 11 December 2027 new products must meet essential cybersecurity requirements: secure design, vulnerability handling, SBOM, free security updates during the support period (in principle at least five years)"
   ],
   "access": [
    "Connected storage systems and BMS/EMS with communication functions that fail the CRA cannot carry the CE mark or be sold in the EU",
    "The expert group recommends classing PV inverters as Class II important products (third-party assessment); watch whether storage power conversion and EMS are classed similarly"
   ],
   "support": [
    "CRA compliance can be a selling point that addresses European customers' cybersecurity concerns about Chinese equipment"
   ],
   "actions": [
    "List all connected products and determine whether they are important or critical products",
    "Set up vulnerability reporting and a PSIRT team before September 2026",
    "Establish SBOM and security-update processes and define the support period"
   ],
   "segments": [
    "Energy storage systems",
    "BMS/EMS",
    "Exports to the EU"
   ]
  },
  "council": [
   {
    "label": "COREPER adopts the Council negotiating mandate",
    "body": "COREPER I"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Provisions on conformity assessment bodies (notified bodies) apply",
   "Reporting of actively exploited vulnerabilities and severe incidents applies (including products already on the market)",
   "Regulation fully applies: new products must meet essential cybersecurity requirements"
  ]
 },
 "cra-important": {
  "name": "CRA technical descriptions of important and critical products",
  "short": "CRA important products list",
  "tags": [
   "Important products",
   "Critical products",
   "Conformity assessment"
  ],
  "summary": "Implementing Regulation (EU) 2025/2392 gives precise technical descriptions for the 28 categories of important and critical products in CRA Annexes III and IV, deciding which products must use harmonised standards or third-party conformity assessment. The Commission's smart energy expert group has recommended classing PV inverters as Class II important products.",
  "impact": [
   "If gateways, routers or operating-system-type software in storage systems are important products, conformity assessment becomes stricter"
  ],
  "bi": {
   "levelNote": "Decides the conformity-assessment route for connected storage components",
   "compliance": [
    "Check each product against the descriptions to see whether it is a Class I or II important product or a critical product; Class II needs third-party assessment"
   ],
   "access": [
    "If storage power conversion and EMS are classed as Class II (as the expert group suggests for inverters), notified-body assessment is needed before CE marking"
   ],
   "support": [],
   "actions": [
    "Map each connected product against the 28 technical descriptions and fix its assessment route",
    "Book notified-body capacity early"
   ],
   "segments": [
    "Energy storage systems",
    "BMS/EMS",
    "Exports to the EU"
   ]
  },
  "milestones": [
   "Commission adopts the implementing regulation"
  ],
  "act": {
   "ref": "Implementing Regulation (EU) 2025/2392",
   "statusNote": "Adopted 2025-11-28",
   "basis": "CRA, Article 7"
  }
 },
 "nis2": {
  "name": "Network and Information Security Directive (NIS2)",
  "short": "NIS2 Directive",
  "tags": [
   "Critical infrastructure",
   "Energy sector",
   "Storage operators",
   "Charging operators",
   "Electrical equipment manufacturing",
   "Incident reporting",
   "Supply-chain security"
  ],
  "summary": "Directive (EU) 2022/2555 replaces NIS1 and extends cybersecurity obligations to medium and large entities in 18 sectors. Annex I (sectors of high criticality) includes electricity (generation, transmission and distribution, aggregators, demand-response and storage operators, charging point operators), oil and gas, and hydrogen; Annex II (other critical sectors) includes manufacturing of electrical equipment and motor vehicles. Entities must implement risk-management measures (including supply-chain security) and report incidents with a 24-hour early warning, 72-hour notification and one-month final report; management bodies are personally accountable. The electricity sector also has a Network Code on Cybersecurity (Delegated Regulation (EU) 2024/1366).",
  "impact": [
   "Medium and large battery and electrical-equipment manufacturers are ‘important entities’; storage operators, aggregators and charging operators are ‘essential entities’ in the energy sector",
   "Cyber risk management and incident reporting are required; fines up to 2% (essential) or 1.4% (important) of global turnover",
   "Supply-chain security requirements flow upstream: grid and energy customers will demand security assurances from equipment suppliers",
   "The electricity network code (NCCS) adds risk-assessment requirements for entities affecting cross-border flows"
  ],
  "bi": {
   "levelNote": "EU subsidiaries of medium and large battery makers are ‘important entities’; storage customers are ‘essential entities’",
   "compliance": [
    "EU entities of medium and large battery and electrical-equipment manufacturers (Annex II) are important entities: register with the national authority, implement cybersecurity risk management (including supply-chain security) and report incidents (24-hour early warning, 72-hour notification, one-month final report); management is personally accountable"
   ],
   "access": [
    "Storage operators, aggregators and charging operators are essential entities in the energy sector and will require cybersecurity assurances from equipment suppliers — directly affecting storage tender wins"
   ],
   "support": [],
   "actions": [
    "Confirm registration duties for EU subsidiaries in each country",
    "Build a cybersecurity management system (e.g. ISO 27001) and prepare answers to customers' supply-chain security questionnaires"
   ],
   "segments": [
    "EU production",
    "Energy storage systems",
    "Exports to the EU"
   ]
  },
  "council": [
   {
    "label": "Telecom Council general approach",
    "body": "Telecom Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "French Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Electricity Network Code on Cybersecurity (Delegated Regulation (EU) 2024/1366) enters into force",
   "Transposition deadline",
   "National measures apply; Implementing Regulation (EU) 2024/2690 (risk-management measures for digital infrastructure etc.) applies",
   "Member states establish lists of essential and important entities"
  ]
 },
 "nccs": {
  "name": "Network Code on Cybersecurity for cross-border electricity flows (NCCS)",
  "short": "Electricity cybersecurity network code",
  "tags": [
   "Electricity sector",
   "Cybersecurity",
   "Risk assessment"
  ],
  "summary": "Delegated Regulation (EU) 2024/1366, in force since 13 June 2024. Sets cybersecurity risk assessment, minimum and advanced security controls, supply-chain security and information sharing for entities affecting cross-border electricity flows, with periodic risk assessments at EU, regional and national level, complementing NIS2.",
  "impact": [
   "Grid operators and large storage operators identified as high- or critical-impact entities must apply extra controls and pass requirements on to suppliers"
  ],
  "bi": {
   "levelNote": "Security requirements flow through large storage and grid customers",
   "compliance": [],
   "access": [
    "High-impact entities will require storage equipment to meet the code's security controls and supply-chain security requirements in procurement"
   ],
   "support": [],
   "actions": [
    "Prepare a description of cybersecurity controls for grid and large storage customers"
   ],
   "segments": [
    "Energy storage systems",
    "BMS/EMS"
   ]
  },
  "milestones": [
   "Delegated regulation enters into force"
  ],
  "act": {
   "ref": "Delegated Regulation (EU) 2024/1366",
   "basis": "Electricity Regulation (EU) 2019/943, Article 59"
  }
 },
 "csa": {
  "name": "Cybersecurity Act (CSA)",
  "short": "Cybersecurity Act",
  "tags": [
   "ENISA",
   "Cybersecurity certification",
   "EUCC"
  ],
  "summary": "Regulation (EU) 2019/881 gives ENISA a permanent mandate and creates an EU cybersecurity certification framework for ICT products, services and processes (such as the EUCC common-criteria scheme, 5G and cloud schemes). Certification is broadly voluntary but can be referenced by other laws as a means of compliance (e.g. presumption of conformity under the CRA). In January 2026 the Commission proposed a ‘Cybersecurity Act 2’ to repeal and replace it.",
  "impact": [
   "EU cybersecurity certification is one way to demonstrate CRA compliance",
   "To be replaced by the new regulation 2026/0011(COD); watch transitional arrangements"
  ],
  "bi": {
   "levelNote": "Voluntary certification framework that can serve as proof of compliance",
   "compliance": [],
   "access": [],
   "support": [
    "EU cybersecurity certification can be used to demonstrate compliance with the CRA and other laws"
   ],
   "actions": [
    "Watch the certification transition once replaced by the Cybersecurity Act 2"
   ],
   "segments": [
    "BMS/EMS"
   ]
  },
  "milestones": [
   "Entry into force",
   "Certification framework provisions fully apply"
  ]
 },
 "csa2": {
  "name": "Cybersecurity Act 2: ENISA, the cybersecurity certification framework and ICT supply-chain security",
  "short": "Cybersecurity Act 2",
  "tags": [
   "ICT supply-chain security",
   "High-risk suppliers",
   "Key ICT assets",
   "ENISA"
  ],
  "summary": "Proposed on 20 January 2026 to repeal Regulation (EU) 2019/881. Its main addition is a horizontal ICT supply-chain security framework: identifying third countries posing cybersecurity concerns, designating high-risk suppliers by their links to those countries, and defining key ICT assets used by NIS2 entities. Designated high-risk suppliers can be excluded from procurement of key ICT components, EU funding programmes and EU cybersecurity certification; mobile networks must phase them out within at most 36 months; fines reach 7% of global turnover. ENISA's mandate is expanded and the certification framework simplified.",
  "impact": [
   "Energy is a NIS2 critical sector: if PV inverters, storage EMS or charging-management platforms are listed as key ICT assets, suppliers from designated countries may face exclusion and phase-out",
   "May affect Chinese battery and storage companies' participation in EU energy projects, access to EU funding and certification",
   "High-risk supplier designations and key-asset lists will come by implementing acts — secondary legislation needs close tracking"
  ],
  "bi": {
   "levelNote": "The high-risk supplier mechanism could exclude Chinese energy equipment from critical projects",
   "compliance": [],
   "access": [
    "If storage EMS, power conversion or inverters are listed as key ICT assets used by NIS2 entities, suppliers from designated countries may be excluded from procurement, EU-funded projects and certification, and face phase-out",
    "In April 2026 the Commission already barred EU funding for PV projects using high-risk-supplier inverters; similar steps may extend to storage",
    "The expert group recommends extending restrictions to the residential market"
   ],
   "support": [],
   "actions": [
    "Track high-risk supplier criteria and the key-asset list in trilogues",
    "Assess localisation: EU data storage, local operations and software control",
    "Prepare evidence of product security for customers and regulators"
   ],
   "segments": [
    "Energy storage systems",
    "BMS/EMS",
    "Exports to the EU",
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Horizontal Working Party on Cyber Issues starts examination",
    "body": "Council Horizontal Working Party on Cyber Issues"
   },
   {
    "label": "Presidency progress report",
    "body": "Council Horizontal Working Party on Cyber Issues"
   }
  ]
 },
 "ai-act": {
  "name": "Artificial Intelligence Act (AI Act)",
  "short": "AI Act",
  "tags": [
   "High-risk AI",
   "Critical infrastructure",
   "General-purpose AI models",
   "AI literacy"
  ],
  "summary": "Regulation (EU) 2024/1689, the world's first comprehensive AI law, regulates by risk: unacceptable-risk practices are banned; high-risk AI systems (uses listed in Annex III, and AI safety components of products under Annex I legislation) must meet risk-management, data-governance, documentation, human-oversight, accuracy and cybersecurity requirements and undergo conformity assessment; providers of general-purpose AI models have transparency and copyright obligations. High-risk application dates were postponed by the Digital Omnibus on AI, Regulation (EU) 2026/1744.",
  "impact": [
   "AI safety components in the management and operation of electricity and heating infrastructure are Annex III high-risk — AI functions in grid control and storage EMS need assessment",
   "Factory AI used for inspection or machine control that forms a safety component of machinery falls under Annex I high-risk obligations (from August 2028)",
   "Since February 2025 companies must ensure staff AI literacy; users of general-purpose AI models should watch upstream providers' compliance information"
  ],
  "bi": {
   "levelNote": "Mainly affects AI functions in storage EMS and AI used at EU plants",
   "compliance": [
    "Since 2 February 2025, EU entities must ensure AI literacy among staff using AI",
    "AI used as a safety component of electricity-supply critical infrastructure is Annex III high-risk (from 2 December 2027): AI with safety functions in storage EMS must be assessed",
    "AI that is a safety component of factory machinery (inspection, machine control) falls under Annex I high-risk obligations (from 2 August 2028); AI screening of CVs for EU hiring is also high-risk"
   ],
   "access": [
    "AI functions classed as high-risk need conformity assessment before the products can be placed on the EU market"
   ],
   "support": [],
   "actions": [
    "Inventory AI uses in products and plants and decide whether any are high-risk",
    "Run AI-literacy training at EU entities"
   ],
   "segments": [
    "BMS/EMS",
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Telecom Council general approach",
    "body": "Telecom Council"
   },
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Spanish Presidency"
   }
  ],
  "milestones": [
   "Entry into force",
   "Prohibited AI practices and AI literacy apply",
   "General-purpose AI model obligations, governance and penalties apply",
   "General application (except high-risk obligations, see below)",
   "Annex III high-risk AI obligations apply (originally 2026-08-02, postponed by 2026/1744)",
   "Annex I high-risk AI obligations apply (originally 2027-08-02, postponed by 2026/1744)"
  ]
 },
 "ai-omnibus": {
  "name": "Digital Omnibus on AI",
  "short": "AI Omnibus",
  "tags": [
   "Omnibus simplification",
   "High-risk delay"
  ],
  "summary": "Proposed on 19 November 2025 as part of the digital simplification package and published on 24 July 2026 as Regulation (EU) 2026/1744. Fixes the high-risk application dates: Annex III systems from 2 December 2027 and Annex I systems from 2 August 2028; postpones the deadline for national AI regulatory sandboxes to 2 August 2027; extends SME simplifications to small mid-caps; adds two prohibited practices (‘nudifier’ apps and AI-generated child sexual abuse material); keeps database registration for Annex III systems deemed not high-risk.",
  "impact": [
   "High-risk AI compliance gets 12–16 more months",
   "Watch the harmonised standards and the Commission's high-risk classification guidelines"
  ],
  "bi": {
   "levelNote": "Postpones the AI Act's high-risk obligations",
   "compliance": [
    "Annex III high-risk obligations postponed to 2 December 2027, Annex I to 2 August 2028"
   ],
   "access": [],
   "support": [
    "12–16 more months to prepare"
   ],
   "actions": [
    "Adjust AI compliance plans to the new dates and follow the high-risk classification guidelines and harmonised standards"
   ],
   "segments": [
    "BMS/EMS",
    "EU production"
   ]
  },
  "council": [
   {
    "label": "Provisional agreement between Council and Parliament",
    "body": "Cypriot Presidency"
   }
  ],
  "milestones": [
   "Regulation (EU) 2026/1744 enters into force",
   "New deadline for national AI regulatory sandboxes"
  ]
 },
 "diversifyeu": {
  "name": "DiversifyEU package (Diversification Instrument, faster trade defence, ReadyEU)",
  "short": "DiversifyEU Diversification Instrument",
  "tags": [
   "High-risk dependency",
   "Tariffs and quotas",
   "Faster anti-dumping",
   "Investment screening"
  ],
  "summary": "On 9 December 2026 the Commission proposed the DiversifyEU economic-security package: (1) a Diversification Instrument regulation (reportedly COM(2026) 1181) letting the Commission, once it identifies a 'high-risk dependency' (reportedly typically one third country supplying 50%+ of EU imports), impose tariffs, quotas, export restrictions or service conditions, with immediate application in urgent cases; firms producing covered goods would face mandatory FDI screening (reportedly Art. 20). The Commission has named permanent magnets and inverters as high-risk dependencies, lists lithium batteries as a priority, and puts storage-battery dependency at about 60%. (2) Faster trade defence: provisional anti-dumping duties within 6 months instead of 7, an indicative 7 months for anti-subsidy duties, and registration of imports from day one. (3) ReadyEU: rapid countermeasures, including FDI limits, against third-country coercion. It also amends the vehicle type-approval regulation and the Trade Secrets Directive.",
  "impact": [
   "Chinese storage batteries, inverters and magnets could face tariffs or quotas",
   "Provisional anti-dumping and anti-subsidy duties come sooner, with imports registered from day one, raising retroactive-duty risk",
   "Investments in producing covered goods in the EU would face mandatory FDI screening"
  ],
  "bi": {
   "levelNote": "The EU's new trade tool against single-source dependency, with storage batteries and inverters first in line",
   "segments": [
    "Exports to the EU",
    "Energy storage systems",
    "Plants in the EU"
   ],
   "compliance": [],
   "access": [
    "Once storage batteries or inverters are deemed high-risk dependencies, extra tariffs or import quotas may apply"
   ],
   "support": [],
   "actions": [
    "Track the Commission's dependency reports and first designations",
    "Assess EU or third-country capacity to spread risk"
   ]
  },
  "milestones": [
   "Commission proposes the DiversifyEU package"
  ],
  "act": {
   "statusNote": "Proposed 9 Dec 2026; before Parliament and Council; procedure number to be confirmed"
  }
 },
 "crma-amend": {
  "name": "Targeted amendment of the Critical Raw Materials Act (RESourceEU)",
  "short": "CRMA amendment",
  "tags": [
   "CRM Centre",
   "Joint purchasing",
   "Stockpiling",
   "Recycling"
  ],
  "summary": "Proposed on 3 December 2025 with the RESourceEU Action Plan, the amendment to the Critical Raw Materials Act (Regulation (EU) 2024/1252) simplifies governance and boosts recycling capacity and the secondary market, especially for permanent magnets. The Council adopted its general approach on 4 March 2026; Parliament adopted its first-reading position on 20 October 2026 (470 in favour), creating an EU-level European CRM Centre with 18 task areas including joint purchasing and stockpile coordination. Parliament's text reportedly excludes suppliers established in, or controlled by, countries holding over 40% of global capacity from joint purchasing. The first trilogue was held on 4 November 2026.",
  "impact": [
   "If Parliament's text survives, Chinese suppliers would be shut out of EU joint purchasing of critical raw materials",
   "Support for recycling and secondary materials favours recycling projects in Europe"
  ],
  "bi": {
   "levelNote": "Decides whether Chinese firms can take part in EU raw-material purchasing and stockpiling",
   "segments": [
    "Materials sourcing",
    "Recycling"
   ],
   "compliance": [],
   "access": [
    "Joint purchasing may exclude suppliers from countries with over 40% of global capacity"
   ],
   "support": [
    "Recycling and magnet projects in Europe may get support"
   ],
   "actions": [
    "Track whether the 40% exclusion survives the trilogues"
   ]
  },
  "milestones": [
   "Commission proposes the amendment"
  ]
 },
 "bat-omnibus8": {
  "name": "Batteries Regulation simplification (Environmental Omnibus VIII)",
  "short": "Batteries Regulation Omnibus VIII",
  "tags": [
   "Battery passport",
   "Removability",
   "Producer definition",
   "Simplification"
  ],
  "summary": "Proposed on 10 December 2025 in the Environmental Omnibus (COM(2025) 981, also amending the Industrial Emissions Portal Regulation): LMT batteries become removable and replaceable at module rather than cell level; the end-user removability duty for portable batteries in appliances only professionals may open is postponed to February 2028; a definition of 'substance of very high concern' is added; the producer definition is widened to distance sellers using any selling technique; and duplicate reporting is cut. Parliament's position would exempt industrial batteries under contracts signed before August 2023 from the battery passport. The Council reportedly agreed its position in June 2026 and Parliament's ENVI committee adopted its report on 1 December. A companion file, 2025/0395(COD), would suspend until 1 January 2035 the duty to appoint an authorised representative for battery and packaging EPR (EU-based producers only). Core obligations such as the battery passport (from 18 Feb 2027) and due diligence stay.",
  "impact": [
   "Core duties such as the battery passport (still from 18 Feb 2027) and due diligence remain",
   "Distance sellers become producers, which matters for cross-border online battery sales",
   "The authorised-representative suspension helps only EU-based producers; non-EU firms still need one"
  ],
  "bi": {
   "levelNote": "Technical simplification that leaves core duties such as the battery passport intact",
   "segments": [
    "Exports to the EU",
    "Compliance"
   ],
   "compliance": [
    "Prepare the battery passport for 18 Feb 2027 as planned"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Track the final text on passport exemptions and the producer definition"
   ]
  },
  "milestones": [
   "Commission proposes the Environmental Omnibus (incl. Batteries Regulation amendments)"
  ]
 },
 "corporate-fleets": {
  "name": "Clean Corporate Vehicles Regulation",
  "short": "Clean corporate vehicles",
  "tags": [
   "Corporate fleets",
   "Zero-emission cars",
   "Made in EU",
   "Subsidies"
  ],
  "summary": "Proposed on 16 December 2025 in the automotive package: zero-emission shares for new cars and vans registered by large corporate fleets, with delegated acts to define 'made in EU'. Parliament adopted its position on 15 December 2026 (420 in favour): indicative national targets for 2030 and 2035 replace binding ones, covering companies with over 250 employees and EUR 50m turnover; public money for buying, leasing or using corporate cars and vans would support only clean vehicles made in the EU (from 2028 or 2032, reports differ). The Council has not yet agreed its general approach.",
  "impact": [
   "Imported EVs may be excluded from corporate-fleet incentives",
   "Corporate fleets account for over half of EU new-car sales, so the 'made in EU' test matters widely"
  ],
  "bi": {
   "levelNote": "'Made in EU' subsidy conditions directly affect Chinese EV brands in the fleet market",
   "segments": [
    "Exports to the EU",
    "Plants in the EU"
   ],
   "compliance": [],
   "access": [
    "Imported EVs may lose corporate-fleet incentives"
   ],
   "support": [
    "EVs built in the EU benefit"
   ],
   "actions": [
    "Track the delegated act defining 'made in EU'"
   ]
  },
  "milestones": [
   "Commission proposes the clean corporate vehicles regulation"
  ]
 },
 "procurement-act": {
  "name": "EU Public Procurement Act (with a European preference framework)",
  "short": "EU Public Procurement Act",
  "tags": [
   "Public procurement",
   "European preference",
   "Regulation"
  ],
  "summary": "Proposed on 9 September 2026 (COM(2026) 590), the Act replaces the three procurement directives with a single directly applicable regulation and sets a horizontal framework for European preference (measures listed in Art. 73). Applying European preference is voluntary for buyers, with safeguards against impracticable or disproportionately costly procurement. It works alongside the 'made in EU' rules in the Industrial Accelerator Act.",
  "impact": [
   "Non-European products may be disadvantaged in public tenders for storage, grids and buses"
  ],
  "bi": {
   "levelNote": "European preference in procurement affects storage and e-bus tenders",
   "segments": [
    "Energy storage systems",
    "Exports to the EU"
   ],
   "compliance": [],
   "access": [
    "Public projects may favour European products"
   ],
   "support": [],
   "actions": [
    "Track how European preference fits with the Industrial Accelerator Act"
   ]
  },
  "milestones": [
   "Commission proposes the procurement regulation"
  ]
 },
 "fdi-screening": {
  "name": "Foreign Direct Investment Screening Regulation (revised)",
  "short": "FDI Screening Regulation",
  "tags": [
   "FDI screening",
   "Greenfield",
   "Critical technologies"
  ],
  "summary": "Regulation (EU) 2026/1386 replaces 2019/452 and applies from 17 January 2028: every member state must run a screening mechanism with a minimum scope for sensitive sectors, covering investments by EU firms ultimately controlled from outside the EU; screening greenfield investments is optional; and a Commission case database and information sharing are added. The DiversifyEU proposal would add mandatory screening for firms producing goods with high-risk dependencies.",
  "impact": [
   "Chinese acquisitions and some new investments in Europe face national screening"
  ],
  "bi": {
   "levelNote": "Affects timing and conditions for Chinese battery and materials investment in Europe",
   "segments": [
    "Plants in the EU"
   ],
   "compliance": [
    "Allow time for screening of EU investments"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Build screening time into deal timetables"
   ]
  },
  "milestones": [
   "New FDI screening regulation applies"
  ]
 },
 "auto-omnibus": {
  "name": "Automotive Omnibus (type approval, Euro 7)",
  "short": "Automotive Omnibus",
  "tags": [
   "Type approval",
   "Euro 7",
   "Small EV M1E"
  ],
  "summary": "Proposed on 16 December 2025 in the automotive package, amending type-approval Regulation (EU) 2018/858, Euro 7 Regulation (EU) 2024/1257 and noise rules: a new small-EV subcategory M1E, and the mandatory low-temperature lab test (Type 6) replaced by real-driving emissions testing. Under review in Parliament and Council, with member states still debating N1/N2 weight thresholds for electric vans. DiversifyEU separately proposes further type-approval changes.",
  "impact": [
   "A new M1E small-EV category may ease small EVs into the EU"
  ],
  "bi": {
   "levelNote": "Technical changes affecting vehicle type approval",
   "segments": [
    "Exports to the EU"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the M1E category and e-van weight thresholds"
   ]
  },
  "milestones": [
   "Commission proposes the Automotive Omnibus"
  ],
  "act": {
   "statusNote": "Proposed 16 Dec 2025; before Parliament and Council; procedure number to be confirmed"
  }
 },
 "rfg2": {
  "name": "Revised network code on generator grid connection (RfG 2.0, covering storage)",
  "short": "Grid code RfG 2.0",
  "tags": [
   "Grid connection",
   "Storage",
   "Grid-forming"
  ],
  "summary": "The Commission published a draft revision of the grid-connection network code on 8 July 2026, with feedback until 25 August: electricity storage modules are formally brought into the code, with frequency, voltage and grid-forming requirements. Energy Storage Europe welcomed it but asked for clarity on bidirectional storage. Once adopted it applies directly as a Commission regulation, with transition periods.",
  "impact": [
   "Storage projects in Europe must meet new grid-connection requirements; plan product certification early"
  ],
  "bi": {
   "levelNote": "Affects grid-connection certification for storage products",
   "segments": [
    "Energy storage systems"
   ],
   "compliance": [
    "Storage inverters and systems must meet frequency, voltage and grid-forming requirements"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Assess product compliance with grid-forming and other new requirements"
   ]
  },
  "milestones": [
   "Commission publishes draft grid-code revision",
   "Feedback period closes"
  ],
  "act": {
   "statusNote": "Draft published 8 Jul 2026; feedback closed 25 Aug; awaiting adoption"
  }
 },
 "uk-zev": {
  "name": "UK Zero Emission Vehicle (ZEV) Mandate",
  "short": "UK ZEV mandate",
  "tags": [
   "Zero-emission vehicles",
   "Manufacturer quotas",
   "2030 ICE phase-out",
   "Credit trading"
  ],
  "summary": "The UK ZEV mandate requires each manufacturer to make a set share of its new UK car and van registrations zero-emission each year: cars 22% in 2024 rising to 80% in 2030 and 100% in 2035; vans 10% in 2024, 70% in 2030 and 100% in 2035. Manufacturers can comply through CO2 conversion, borrowing (repaid by 2030 at 3.5% compound interest), banking (up to three years), car–van transfers and trading; shortfalls cost £12,000 per car and £15,000 per van. In April 2025 the government confirmed that new pure-ICE cars end in 2030, with hybrids and plug-in hybrids allowed until 2035.",
  "impact": [
   "No review outcome yet: December 2026 media reports say the government is considering cutting the 2030 zero-emission share from 80% to 53% (others say 60%) while keeping the 2035 end date; the government says no decision has been taken",
   "Unlike the EU's fleet-average CO2 targets, the UK sets a zero-emission sales share and lets manufacturers trade credits",
   "Manufacturers with high BEV sales (including most Chinese brands) generate surplus credits they can sell to legacy carmakers",
   "The 2026 review may change annual targets and flexibilities; the outcome is expected by early 2027 and will drive credit prices",
   "Pay-per-mile taxation of EVs (eVED) from April 2028 may dampen some consumer demand"
  ],
  "bi": {
   "levelNote": "Indirect: the ZEV share sets the growth of UK traction-battery demand",
   "segments": [
    "Traction-battery supply",
    "Exports to the UK"
   ],
   "compliance": [
    "Battery makers have no ZEV quota of their own; the obligation sits with carmakers registering new vehicles in the UK"
   ],
   "access": [
    "UK BEV demand is underpinned by the mandate: 80% of new cars must be zero-emission in 2030"
   ],
   "support": [
    "Rising quotas give demand certainty to battery makers building in the UK or supplying UK carmakers"
   ],
   "actions": [
    "Track the 2026 review conclusions (expected early 2027) and update UK traction-battery demand forecasts"
   ]
  },
  "milestones": [
   "VETS Order applies (cars 22%, vans 10%)",
   "ZEV mandate review consultation closes",
   "Pay-per-mile EV taxation (eVED) starts (related tax measure)",
   "Cars 80% and vans 70% zero-emission; end of new pure-ICE car sales",
   "100% zero-emission cars and vans"
  ],
  "tracking": {
   "source": "GOV.UK",
   "items": [
    "Government changes: new pure-ICE cars end in 2030, hybrids/PHEVs allowed until 2035; borrowing and conversion flexibilities widened, compliance payments lowered",
    "ZEV mandate review consultation published: annual targets, effectiveness of flexibilities, alternatives, and the definition of the 2030 phase-out",
    "Review consultation closes",
    "Government committed to completing the VETS review by early 2027 (date not fixed)"
   ],
   "outlook": "No outcome yet. December 2026 media reports say the government is considering cutting the 2030 zero-emission share from 80% to 53% (other reports say 60%) while keeping the 2035 end date; the government says no decision has been taken. The outcome will drive credit prices"
  },
  "act": {
   "ref": "SI 2023/1394 (VETS Order)",
   "statusNote": "In force since 1 Jan 2024; flexibilities widened in early 2026; review consultation 14 Aug–23 Oct 2026, review to finish by early 2027; no outcome yet, December 2026 media reports say the government is considering cutting the 2030 target from 80% to 53% (others say 60%); the government says no decision has been taken",
   "basis": "Vehicle Emissions Trading Schemes Order, made jointly by the UK, Scottish and Welsh governments and Northern Ireland"
  }
 },
 "uk-ecg": {
  "name": "UK Electric Car Grant",
  "short": "UK car grant",
  "tags": [
   "Purchase grant",
   "Manufacturing emissions",
   "Cell production location",
   "Science-based targets"
  ],
  "summary": "A grant for new battery-electric cars priced at £37,000 or less, banded by the carbon emissions of production: £3,750 for the highest band and £1,500 for the second. Manufacturers must apply for each model: technically it must be an M1 car with zero tailpipe emissions, at least 100 miles WLTP range, and an 8-year/100,000-mile battery warranty with replacement below 70% capacity; environmentally the manufacturer must hold a verified science-based target (SBTi) or a TPI auto-sector score of Level 4 or higher, and emissions at the vehicle-assembly and battery-cell production locations must be below set thresholds. All evidence must be in English.",
  "impact": [
   "Eligibility is tied to emissions at assembly and cell-production sites; sites on coal-heavy grids will struggle to reach the top band",
   "The 2026 application form adds evidence on cell production location, so battery suppliers must provide data",
   "The grant directly affects competitiveness of models under £37,000 and is a key variable in Chinese brands' UK pricing"
  ],
  "bi": {
   "levelNote": "Emissions at the cell production site are one of the eligibility conditions",
   "segments": [
    "Cell/module manufacturing",
    "Traction-battery supply",
    "Exports to the UK"
   ],
   "compliance": [
    "Carmakers must evidence cell production location and its emissions; battery makers need to supply plant location and power-mix data"
   ],
   "access": [
    "Cells made on high-carbon grids may leave the vehicle ineligible or in the lower band, affecting battery orders"
   ],
   "support": [
    "Cells made with green power or on low-carbon grids (including Europe and the UK) become more attractive to carmakers"
   ],
   "actions": [
    "Prepare grid-carbon intensity and green-power evidence for each plant and share it with customers' UK models",
    "Assess supplying UK models from low-carbon sites"
   ]
  },
  "milestones": [
   "Eligibility application form published; scheme starts",
   "Price cap of £42,000 for variants",
   "Application form adds evidence on cell production location"
  ],
  "act": {
   "ref": "Electric Car Grant (OZEV)",
   "statusNote": "Launched July 2025; £42,000 cap for variants from 29 Aug 2025; form updated Mar–Apr 2026 to require cell-production-location evidence; grant levels and criteria may change without notice",
   "basis": "Office for Zero Emission Vehicles grant scheme; technical checks by the VCA"
  }
 },
 "uk-roo": {
  "name": "UK–EU rules of origin for EVs and batteries (tightening in 2027)",
  "short": "UK–EU EV rules of origin",
  "tags": [
   "Rules of origin",
   "Zero tariffs",
   "Battery packs",
   "Cells"
  ],
  "summary": "Under the UK–EU Trade and Cooperation Agreement, EVs and traction batteries trade tariff-free only if they meet the rules of origin. In December 2023 both sides extended the looser transitional rules to the end of 2026: EVs may contain up to 60% non-originating materials (ex-works); battery packs may be assembled from non-originating cells or modules, or contain up to 70% non-originating materials; cells and modules need a change of tariff heading or up to 70% non-originating materials. From 1 January 2027 the final rules in Annex 3 apply, with much higher local-content requirements for vehicles and batteries; the decision states there will be no further postponement and no changes before 2032.",
  "impact": [
   "From 2027, UK-built EVs using imported Asian cells or packs exported to the EU (and EU-built EVs exported to the UK) may lose tariff-free access and pay the 10% car tariff",
   "Final rules from 2027: no more than 45% non-originating content for vehicles (at least 55% local value), 70% local value for battery packs and 65% for cells and modules",
   "Cell and pack production in the UK or EU becomes much more valuable",
   "The Partnership Council reportedly adopted Decision No 2/2026 on 21 Dec 2026: vehicles count as originating if the year's originating batteries at least equal those needed for exported vehicles (accounting segregation, reportedly until end-2029, covering cells, modules, packs and cathode active materials), and some origin statements stay valid longer; the final rules still apply from 1 Jan 2027, official text to be checked"
  ],
  "bi": {
   "levelNote": "Battery origin decides whether the vehicle trades tariff-free between the UK and EU",
   "segments": [
    "Cell/module manufacturing",
    "Pack assembly",
    "EU plants",
    "Exports to the UK"
   ],
   "compliance": [
    "Provide customers with material-origin, cost-structure and processing data for origin declarations",
    "From 2027 calculate pack and cell origin under the final rules"
   ],
   "access": [
    "Cells and packs imported from China will rarely meet the final rules, so vehicles using them face tariffs between the UK and EU",
    "Local battery capacity in the UK and EU becomes key for carmakers to keep zero tariffs"
   ],
   "support": [
    "Companies with cell and pack plants in the UK or EU gain a clear advantage"
   ],
   "actions": [
    "Check origin product by product under the Annex 3 final rules",
    "Assess timelines for UK or EU cell and pack capacity"
   ]
  },
  "milestones": [
   "Partnership Council extends transitional rules to end-2026",
   "Partnership Council adopts Decision No 2/2026: accounting segregation and other transitional flexibilities (reported)",
   "Transitional rules of origin expire",
   "Final Annex 3 rules apply to EVs and batteries",
   "No changes to EV and battery rules of origin before this date"
  ],
  "act": {
   "ref": "TCA Partnership Council Decision No 1/2023",
   "statusNote": "Transitional rules expire 31 Dec 2026; final Annex 3 rules apply from 1 Jan 2027; no amendments before 2032 (except HS updates); the Partnership Council reportedly adopted Decision No 2/2026 on 21 Dec 2026, allowing temporary accounting segregation for batteries and EVs (reportedly until end-2029; the Commission proposed end-2028) and extending some origin statements, while the final rules apply as planned",
   "basis": "UK–EU Trade and Cooperation Agreement, Article 68 and Annexes 3 and 5"
  }
 },
 "uk-cbam": {
  "name": "UK Carbon Border Adjustment Mechanism (UK CBAM)",
  "short": "UK CBAM",
  "tags": [
   "Carbon border tax",
   "Aluminium",
   "Iron & steel",
   "Importers"
  ],
  "summary": "From 1 January 2027 the UK taxes the embodied emissions of specific imported goods in five sectors: aluminium, cement, fertiliser, hydrogen, and iron and steel (glass and ceramics are not included). Importers must keep records from 2027, and registration opens on 1 January 2028. HMRC has published guidance for overseas installations on monitoring emissions, on obtaining emissions intensity, and a commodity-code list of goods in scope. Once the UK–EU ETS link is fully operational, both sides will exempt each other from their CBAMs; the UK has published draft legislation exempting EU, EEA and Swiss-origin goods.",
  "impact": [
   "HMRC has published default values (570 commodity codes, one value for all origins in 2027–2028, 10% mark-up except fertiliser); Q1 2027 rates are reportedly £1.55–10.43 per tCO2e (to be verified with HMRC)",
   "Chinese aluminium (including foil) and steel products exported to the UK need embodied-emissions data, or default values apply",
   "UK CBAM starts close to the EU CBAM's definitive phase (2026), but rules, default values and reporting systems are separate",
   "EU goods will be exempt, widening the cost gap between Chinese and EU products"
  ],
  "bi": {
   "levelNote": "Batteries are not in scope; impact is limited to imported aluminium foil, steel casings and similar inputs",
   "segments": [
    "Material sourcing",
    "UK plants"
   ],
   "compliance": [
    "UK battery plants importing aluminium foil or steel directly are importers: keep emissions records and register once above the threshold (threshold to be verified)"
   ],
   "access": [
    "Higher cost of imported inputs"
   ],
   "support": [],
   "actions": [
    "List CBAM commodity codes among inputs imported by UK plants"
   ]
  },
  "milestones": [
   "HMRC publishes default values: 570 commodity codes, one value for all origins in 2027–2028 (notice still in draft)",
   "UK CBAM starts; importers keep records",
   "CBAM registration opens"
  ],
  "tracking": {
   "source": "GOV.UK / HMRC",
   "items": [
    "HMRC publishes commodity-code lists of goods in scope (aluminium, cement, fertiliser, hydrogen, iron and steel)",
    "CBAM (Emissions and Verification) Regulations 2026 and interest appointed-day order published",
    "Guidance for overseas installations monitoring emissions of CBAM goods exported to the UK",
    "HMRC publishes default values: 570 commodity codes, one value for all origins in 2027–2028, with a 10% mark-up except fertiliser (notice still in draft)",
    "Confirmed: records from 1 Jan 2027, registration opens 1 Jan 2028",
    "Draft legislation exempting EU, EEA and Swiss-origin goods from CBAM",
    "UK CBAM rates for Q1 2027 reportedly published: from £1.55 (fertiliser) to £10.43 (aluminium) per tCO2e"
   ],
   "outlook": "Starts 1 Jan 2027; watch for the default-value notice taking effect, quarterly rates and the first return and payment; country-specific defaults from 2029"
  },
  "act": {
   "ref": "UK CBAM (HMRC)",
   "statusNote": "Applies from 1 Jan 2027 with record-keeping; registration opens 1 Jan 2028; CBAM (Emissions and Verification) Regulations 2026 published Sep 2026; draft exemption for EU, EEA and Swiss goods published 23 Nov 2026; on 16 Oct 2026 HMRC published default values (570 commodity codes, one value for all origins in 2027–2028, 10% mark-up except fertiliser, notice still in draft); Q1 2027 rates of £1.55–10.43 per tCO2e were reportedly published on 18 Dec (to be verified with HMRC)",
   "basis": "Tax legislation administered by HMRC"
  }
 },
 "uk-ets-link": {
  "name": "UK–EU ETS linking agreement",
  "short": "UK–EU ETS link",
  "tags": [
   "Carbon market",
   "Carbon price",
   "CBAM exemption",
   "Dynamic alignment"
  ],
  "summary": "The UK and EU have agreed to link the UK ETS and EU ETS, aiming for the link to operate from 1 January 2028, when allowances from either scheme can be used for compliance in both, including surrender for 2027 emissions. The two systems remain separate; the UK dynamically aligns with the EU ETS legislation listed in the annex (with UK adaptations) and gains decision-shaping rights. Once the link is fully operational both sides will exempt each other from their CBAMs (subject to EU legislative procedures); the UK government estimates this exempts about £6.5 billion of UK exports from the EU CBAM.",
  "impact": [
   "UK goods exported to the EU will be exempt from the EU CBAM, making the UK more attractive as a production base for the EU",
   "UK carbon prices will converge with EU prices, which may raise energy costs for UK production",
   "The EU ETS is being revised; outcomes will extend to the UK through the joint committee"
  ],
  "bi": {
   "levelNote": "Battery manufacturing is usually outside ETS coverage; the main effects are on power prices and exports to the EU",
   "segments": [
    "UK plants",
    "Exports to the EU"
   ],
   "compliance": [],
   "access": [
    "When UK plants export to the EU, CBAM goods such as UK-made aluminium and steel used in the product are exempt from the EU CBAM"
   ],
   "support": [
    "A common carbon price narrows carbon-cost differences between UK and EU plants"
   ],
   "actions": [
    "Compare power prices and carbon costs for UK versus EU plants"
   ]
  },
  "milestones": [
   "UK–EU summit commits to pursue ETS linking",
   "UK government publishes the linking agreement explainer",
   "Target: UK–EU ETS link operational, allowances mutually recognised"
  ],
  "act": {
   "ref": "UK–EU ETS linking agreement",
   "statusNote": "Agreed November 2026; explainer published ahead of the legal text; legal text and ratification pending; target start 1 Jan 2028",
   "basis": "TCA carbon-pricing cooperation; Common Understanding of the May 2025 UK–EU summit"
  }
 },
 "uk-batteries": {
  "name": "UK batteries rules (Great Britain regime and reform)",
  "short": "UK batteries rules",
  "tags": [
   "Batteries",
   "Producer responsibility",
   "Northern Ireland",
   "EU alignment"
  ],
  "summary": "The UK currently runs two regimes: Great Britain still applies the 2008 Placing on the Market Regulations (cadmium, mercury and lead limits, capacity labelling, removability) and the 2009 Waste Batteries Regulations (producer registration, take-back); Northern Ireland has applied the EU Batteries Regulation 2023/1542 directly since 18 February 2024 under the Windsor Framework, and the Batteries (Placing on the Market) (Northern Ireland) Regulations 2026 disapply the old rules there and set up penalties and enforcement. The UK government says it will consult on a UK-wide regime consistent with the EU Batteries Regulation.",
  "impact": [
   "Batteries sold in Great Britain do not yet need EU-style passports or carbon-footprint declarations, but producer registration and take-back apply",
   "Batteries placed on the Northern Ireland market must meet the EU Batteries Regulation, including labelling from 18 Aug 2026 and the passport from 18 Feb 2027",
   "The UK plans to align with the EU Regulation, so compliance systems built to EU standards will likely carry over"
  ],
  "bi": {
   "levelNote": "Directly regulates batteries sold in the UK",
   "segments": [
    "Cell/module manufacturing",
    "Storage integration",
    "Exports to the UK",
    "Recycling"
   ],
   "compliance": [
    "Great Britain: register as a battery producer and meet take-back duties for industrial, automotive or portable batteries; meet substance limits and labelling",
    "Northern Ireland: meet all EU Batteries Regulation duties (CE, labelling, passport, due diligence)"
   ],
   "access": [
    "Supplying both GB and NI means meeting two rulebooks",
    "A future UK-wide regime may add EU-style carbon footprint, passport and due-diligence requirements"
   ],
   "support": [
    "Alignment with the EU Regulation would cut duplicate UK/EU compliance costs"
   ],
   "actions": [
    "Confirm UK producer registration and take-back arrangements",
    "Track publication and content of the UK-wide regime consultation"
   ]
  },
  "milestones": [
   "EU Batteries Regulation applies directly in Northern Ireland",
   "Northern Ireland: EU labelling requirements apply",
   "Northern Ireland: battery passport applies"
  ],
  "tracking": {
   "source": "GOV.UK",
   "items": [
    "Government publishes the UK Battery Strategy",
    "Guidance on the EU Batteries Regulation in Northern Ireland published; consultation on a UK-wide regime promised for autumn",
    "Batteries (Placing on the Market) (Northern Ireland) Regulations 2026 in force: 2008 rules disapplied in NI, penalties and enforcement for the EU Regulation"
   ],
   "outlook": "The UK-wide batteries consultation was due in autumn 2026; watch whether it adds carbon footprint, passport and due-diligence requirements and what transition it allows"
  },
  "act": {
   "ref": "SI 2008/2164 · SI 2009/890",
   "statusNote": "Great Britain still applies rules based on the 2006 EU Batteries Directive; Northern Ireland has applied the EU Batteries Regulation since 18 Feb 2024; the government said it would consult in autumn 2026 on a UK-wide regime aligned with the EU Regulation (not published as of 25 Nov 2026)",
   "basis": "Batteries and Accumulators (Placing on the Market) Regulations 2008; Waste Batteries and Accumulators Regulations 2009; Windsor Framework for Northern Ireland"
  }
 },
 "uk-dpr": {
  "name": "UK digital product record (product passport) policy",
  "short": "UK digital product record",
  "tags": [
   "Digital product passport",
   "Traceability",
   "Northern Ireland"
  ],
  "summary": "The UK government gathered evidence on 'digital product records' (similar to the EU Digital Product Passport, including the battery passport) to decide whether to set up a UK scheme for passing product and sustainability information along supply chains and supporting market surveillance. It asked about impacts on businesses already selling into the EU and Northern Ireland and what UK policy should consider. The EU Digital Product Passport will apply in Northern Ireland under the Windsor Framework.",
  "impact": [
   "Whether the UK builds its own passport and whether it interoperates with the EU format decides whether companies need two data sets",
   "Still at call-for-evidence stage; no obligations yet"
  ],
  "bi": {
   "levelNote": "Interoperability with the EU battery passport drives data-system investment",
   "segments": [
    "Cell/module manufacturing",
    "Exports to the UK"
   ],
   "compliance": [],
   "access": [
    "A separate UK format may need an extra data system"
   ],
   "support": [
    "If the UK recognises the EU passport, EU compliance data can be reused"
   ],
   "actions": [
    "Track the government response and push for interoperability with the EU format"
   ]
  },
  "milestones": [
   "Call for evidence opens",
   "Call for evidence closes"
  ],
  "act": {
   "ref": "Call for evidence: digital product records",
   "statusNote": "Open 27 Jul–21 Sep 2026; no legislative proposal yet",
   "basis": "UK product regulation policy; the EU Digital Product Passport applies in Northern Ireland under the Windsor Framework"
  }
 },
 "uk-product-reg": {
  "name": "UK Product Regulation and Metrology Act and UKCA/CE marking",
  "short": "UK Product Regulation Act",
  "tags": [
   "UKCA",
   "CE recognition",
   "Product safety",
   "Online marketplaces"
  ],
  "summary": "The Product Regulation and Metrology Act 2025 lets the UK government make and update product rules by regulations, including keeping pace with corresponding EU rules and setting duties for supply-chain actors such as online marketplaces. On marking, for the Great Britain market the UK continues to recognise CE marking in most product areas under the Product Safety and Metrology (Amendment) Regulations 2024, alongside or instead of UKCA, and allows 'Fast-Track UKCA' for products meeting EU requirements. Northern Ireland continues to follow EU product rules.",
  "impact": [
   "Most products CE-marked under EU rules can enter Great Britain without re-certification",
   "The Act lets the UK follow EU product rules (such as the Batteries Regulation or ecodesign) quickly, or diverge",
   "Duties on online marketplaces and fulfilment providers may tighten, affecting cross-border e-commerce"
  ],
  "bi": {
   "levelNote": "Sets the certification route for batteries and storage products entering the UK",
   "segments": [
    "Exports to the UK",
    "Storage integration"
   ],
   "compliance": [
    "Check whether CE remains recognised for the product area; where UKCA is needed, use UK designated standards or Fast-Track UKCA"
   ],
   "access": [
    "Continued CE recognition lowers the barrier to Great Britain"
   ],
   "support": [
    "One set of EU compliance files can serve both markets"
   ],
   "actions": [
    "Check the government's sector-by-sector UKCA/CE list for each product"
   ]
  },
  "milestones": [
   "Product Regulation and Metrology Act receives Royal Assent"
  ],
  "act": {
   "ref": "Product Regulation and Metrology Act 2025 (c. 20)",
   "statusNote": "Royal Assent 21 Jul 2025; regulations follow in stages; continued CE recognition in Great Britain under the Product Safety and Metrology (Amendment) Regulations 2024",
   "basis": "Act of the UK Parliament"
  }
 },
 "uk-minerals": {
  "name": "UK Critical Minerals Strategy (Vision 2035)",
  "short": "UK minerals strategy",
  "tags": [
   "Critical minerals",
   "Lithium",
   "Recycling",
   "Supply diversification"
  ],
  "summary": "The UK's ten-year critical minerals strategy focuses on midstream processing and recycling. Targets for 2035: domestic production (extraction, processing, refining) meets at least 10% of annual demand, including at least 50,000 tonnes of lithium (LCE); recycling meets 20% of demand; and no single country supplies more than 60% of demand in aggregate. Support includes a critical minerals fund of up to £50 million, DRIVE35 funding, faster permitting and electricity cost relief.",
  "impact": [
   "The 'no more than 60% from one country' diversification goal mainly targets dependence on China and may shape procurement in government-backed projects",
   "UK lithium projects (such as in Cornwall) receive public funding and may become a European lithium source",
   "The recycling target creates opportunities for battery recyclers"
  ],
  "bi": {
   "levelNote": "Affects raw-material sourcing and policy support for UK battery plants",
   "segments": [
    "Material sourcing",
    "Recycling",
    "UK plants"
   ],
   "compliance": [],
   "access": [
    "Government-backed projects may favour supply diversification"
   ],
   "support": [
    "UK recycling and materials projects can apply to the minerals fund and DRIVE35"
   ],
   "actions": [
    "Watch the minerals fund details due in 2026"
   ]
  },
  "milestones": [
   "Critical Minerals Strategy published",
   "Targets: 10% domestic production, 20% recycling, no country above 60%"
  ],
  "tracking": {
   "source": "GOV.UK",
   "items": [
    "Geothermal Engineering Limited to invest about £43 million in a Cornwall lithium extraction facility, with an offer in principle of nearly £10 million from DRIVE35"
   ],
   "outlook": "Watch the minerals fund details and UK agreements with resource-rich countries"
  },
  "act": {
   "ref": "Vision 2035: Critical Minerals Strategy",
   "statusNote": "Published 22 Nov 2025; technical annex updated 23 Jan 2026; up to £50 million critical minerals fund",
   "basis": "UK government policy paper (not legislation)"
  }
 },
 "uk-drive35": {
  "name": "UK Industrial Strategy and DRIVE35 vehicle-electrification funding",
  "short": "UK DRIVE35",
  "tags": [
   "Industrial strategy",
   "Battery manufacturing",
   "Investment grants",
   "Automotive supply chain"
  ],
  "summary": "DRIVE35 is the vehicle-electrification funding programme under the UK's Modern Industrial Strategy: £2.5 billion to 2035 for zero-emission vehicle manufacturing, battery manufacturing, supply-chain investment and R&D, aiming for UK vehicle output above 1.3 million by 2035 and supporting battery manufacturing capacity. Funds are granted through the Advanced Propulsion Centre (APC) and Innovate UK.",
  "impact": [
   "Investments in UK ZEV supply-chain projects such as batteries, e-drives and materials can apply for DRIVE35 grants",
   "Several awards landed in 2026, including next-generation vehicle projects and the Cornwall lithium project",
   "Together with the ZEV mandate, the car grant and rules of origin, it forms the UK's package to attract local battery capacity"
  ],
  "bi": {
   "levelNote": "UK battery or material capacity can apply for grants",
   "segments": [
    "UK plants",
    "Cell/module manufacturing",
    "R&D"
   ],
   "compliance": [],
   "access": [],
   "support": [
    "Battery manufacturing capacity is an explicit DRIVE35 priority"
   ],
   "actions": [
    "With rules of origin tightening in 2027, assess UK battery projects and apply to DRIVE35"
   ]
  },
  "milestones": [
   "DRIVE35 summary business case published",
   "Target: UK vehicle output above 1.3 million"
  ],
  "tracking": {
   "source": "GOV.UK",
   "items": [
    "Government announces £130 million for next-generation vehicle projects, securing over 1,800 jobs",
    "DRIVE35 offers nearly £10 million in principle to the Cornwall lithium extraction project"
   ],
   "outlook": "Watch future funding rounds and conditions for foreign-owned projects"
  },
  "act": {
   "ref": "DRIVE35 (Industrial Strategy, Advanced Manufacturing Sector Plan)",
   "statusNote": "£2.5 billion to 2035 (a £2 billion core programme for FY2025/26–2029/30 plus £500 million R&D), delivered by APC and Innovate UK",
   "basis": "UK Modern Industrial Strategy (2025) and Advanced Manufacturing Sector Plan"
  }
 },
 "uk-esa": {
  "name": "UK Energy Smart Appliances Regulations (SSES phase 1)",
  "short": "UK smart appliances rules",
  "tags": [
   "Home storage",
   "Chargers",
   "Cybersecurity",
   "Demand response"
  ],
  "summary": "Phase 1 regulations of the UK Smart Secure Electricity Systems (SSES) programme cover domestic EV smart charge points, electric heating appliances, and domestic and small non-domestic battery energy storage systems (BESS), setting minimum requirements for smart functionality, cybersecurity and grid stability. They absorb and amend the Electric Vehicles (Smart Charge Points) Regulations 2021 and set a smart mandate for electric heating; for storage, the draft applies requirements to home batteries sold with smart functionality without yet mandating smart capability for all, and grid-scale storage is out of scope.",
  "impact": [
   "Smart home batteries and chargers sold in the UK must meet UK cybersecurity, smart functionality and grid-stability requirements",
   "Implementation dates await the final regulations; for electric heating, 31 Oct 2028 or two years after the regulations are made",
   "The government may later mandate smart capability for home batteries"
  ],
  "bi": {
   "levelNote": "Home storage systems are directly regulated; cell makers are affected through system customers",
   "segments": [
    "Storage integration",
    "Residential/C&I storage"
   ],
   "compliance": [
    "Home batteries sold with smart functionality must meet UK smart, cybersecurity and grid-stability requirements"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Track storage implementation dates in the final regulations"
   ]
  },
  "milestones": [
   "Consultation on draft regulations closes",
   "Earliest date for electric heating smart requirements (or two years after making)"
  ],
  "tracking": {
   "source": "GOV.UK / DESNZ",
   "items": [
    "Draft Energy Smart Appliances Regulations and impact assessment published for consultation",
    "Interim response: electric heating implementation moved to 31 Oct 2028 or two years after the regulations are made, whichever is later"
   ],
   "outlook": "Watch when the final regulations are laid and the dates for storage and chargers"
  },
  "act": {
   "ref": "Energy Smart Appliances Regulations (draft)",
   "statusNote": "Draft consulted 1 Dec 2025–5 Feb 2026; interim response 17 Sep 2026 moved electric heating to 31 Oct 2028 or two years after making; needs parliamentary approval",
   "basis": "Energy Act 2023, sections 239 and 244"
  }
 },
 "uk-ldes": {
  "name": "UK Long Duration Electricity Storage cap and floor scheme",
  "short": "UK LDES scheme",
  "tags": [
   "Long-duration storage",
   "Revenue floor",
   "Grid"
  ],
  "summary": "The UK has set up a cap-and-floor revenue scheme for long-duration electricity storage (LDES), delivered by Ofgem: if project revenue falls below the floor, consumers top it up; revenue above the cap is returned to consumers, lowering investment risk. In March 2025 the government and Ofgem published a Technical Decision Document setting application windows, eligibility criteria (including minimum duration) and capacity needs. Ofgem issued a minded-to decision in June 2026 and on 4 December 2026 gave final approval to 16 projects from the first window.",
  "impact": [
   "The scheme targets long-duration technologies; typical 2–4 hour lithium-ion storage generally does not meet the criteria (exact duration requirement to be verified)",
   "Gives flow batteries, compressed air and pumped hydro predictable revenue"
  ],
  "bi": {
   "levelNote": "Mainly benefits long-duration technologies; limited for standard lithium-ion storage",
   "segments": [
    "Storage integration"
   ],
   "compliance": [],
   "access": [
    "Eligibility requires a minimum duration; short-duration lithium projects are generally out of scope (to be verified)"
   ],
   "support": [
    "Long-duration lithium or other electrochemical projects may qualify"
   ],
   "actions": [
    "Watch future windows and eligibility rules"
   ]
  },
  "milestones": [
   "Government and Ofgem publish the Technical Decision Document",
   "Ofgem gives final approval to the first 16 LDES projects"
  ],
  "act": {
   "ref": "LDES cap and floor (Ofgem)",
   "statusNote": "Decided October 2024; Technical Decision Document 11 Mar 2025; Ofgem minded-to decision June 2026 and final approval of the first 16 projects on 4 Dec 2026",
   "basis": "Decision of DESNZ, delivered by Ofgem"
  }
 },
 "in-pli-acc": {
  "name": "India PLI scheme for Advanced Chemistry Cell (ACC) batteries",
  "short": "India PLI-ACC",
  "tags": [
   "Cell manufacturing",
   "Production incentive",
   "Domestic value addition"
  ],
  "summary": "India's ₹18,100 crore cell incentive, approved in May 2021, targets 50 GWh of advanced chemistry cell capacity. Incentives are paid per kWh at the rate each firm bid, scaled by domestic value addition on actual sales; firms must reach 25% value addition (at mother-unit level) within 2 years of the appointed date and 60% within 5 years. 40 GWh has been awarded to four firms (Ola 20 GWh, two Reliance entities 15 GWh, ACC Energy Storage 5 GWh). A July 2026 written reply to Parliament says no firm has yet claimed any incentive, with ₹5,180 crore invested; late commissioning is penalised against the performance security.",
  "impact": [
   "The 25% → 60% value-addition thresholds push cell materials and equipment to be sourced or made in India over time",
   "Awardees are well behind schedule, so India will still rely on imported cells for some years, leaving an export window for Chinese cells",
   "The 10 GWh awarded in round 2 runs on a seven-year clock from 1 July 2025"
  ],
  "bi": {
   "levelNote": "Targets cell manufacturing directly and sets who gets support for Indian cell capacity",
   "segments": [
    "Cell manufacturing",
    "Equipment",
    "Technology licensing"
   ],
   "compliance": [],
   "access": [
    "Chinese cell makers can hardly be beneficiaries directly but can join Indian projects through technology licensing, equipment and materials"
   ],
   "support": [],
   "actions": [
    "Assess technology, equipment and materials deals with Indian awardees",
    "Track awardees' commissioning and value-addition audits"
   ]
  },
  "milestones": [
   "Cabinet approves the PLI-ACC scheme (₹18,100 crore, 50 GWh)",
   "Round 2 (10 GWh) appointed date; seven-year scheme period starts",
   "Parliament reply: no incentive claimed yet, ₹5,180 crore invested",
   "Five-year performance period ends for round-1 awardees"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Cabinet approves the PLI-ACC scheme (₹18,100 crore, 50 GWh)",
    "Round 2 (10 GWh) appointed date; seven-year scheme period starts",
    "Parliament reply: no incentive claimed yet, ₹5,180 crore invested"
   ],
   "outlook": "40 GWh awarded; no incentive claimed as of July 2026"
  },
  "act": {
   "ref": "PLI scheme for ACC battery storage (Ministry of Heavy Industries)",
   "statusNote": "40 GWh awarded; no incentive claimed as of July 2026",
   "basis": "Approved by the Union Cabinet in May 2021, outlay ₹18,100 crore"
  }
 },
 "in-pm-edrive": {
  "name": "India PM E-DRIVE EV subsidy scheme (with phased manufacturing)",
  "short": "India PM E-DRIVE",
  "tags": [
   "Purchase subsidy",
   "E-buses",
   "E-trucks",
   "Phased manufacturing"
  ],
  "summary": "PM E-DRIVE is India's current EV demand subsidy, notified on 29 September 2024 with ₹10,900 crore for e-2Ws, e-3Ws, e-buses, e-trucks, e-ambulances and charging. Subsidised models must be certified under the Phased Manufacturing Programme (PMP) by MHI testing agencies, meaning key parts such as batteries, motors and controllers must be made in India on a set timeline. In August 2025 the scheme was extended to 31 March 2028, mainly for e-trucks, e-buses and testing equipment; the e-2W subsidy, first due to end in March 2026, was moved to 31 July 2026 and then in August to 31 March 2028 with an extra ₹1,000 crore, capped at ₹5,000 per vehicle; e-3W support also continues to 2028. The scheme closes early if funds run out.",
  "impact": [
   "Models using imported vehicles or packs get no subsidy, so PMP works as a localisation rule attached to subsidies",
   "E-buses (14,028 units, ₹4,391 crore) and e-trucks are the main subsidy lines left for 2026–2028",
   "The e-2W subsidy was extended twice in 2026 and now runs to 31 Mar 2028, capped at ₹5,000"
  ],
  "bi": {
   "levelNote": "Packs must be assembled locally for vehicles to qualify",
   "segments": [],
   "compliance": [],
   "access": [
    "Exporting cells to Indian OEMs still works; exporting complete packs rarely meets PMP"
   ],
   "support": [],
   "actions": [
    "Partner with Indian OEMs or pack makers to assemble packs in India"
   ]
  },
  "milestones": [
   "PM E-DRIVE notified (₹10,900 crore)",
   "E-2W cut-off set at 31 Jul 2026; e-3Ws continue to 2028",
   "E-2W subsidy extended to 31 Mar 2028 with ₹1,000 crore more",
   "Scheme ends (e-trucks, e-buses, testing agencies)"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "PM E-DRIVE notified (₹10,900 crore)",
    "E-2W cut-off set at 31 Jul 2026; e-3Ws continue to 2028",
    "E-2W subsidy extended to 31 Mar 2028 with ₹1,000 crore more"
   ],
   "outlook": "Runs to 31 Mar 2028; e-2W subsidy extended to 31 Mar 2028 with ₹1,000 crore more"
  },
  "act": {
   "ref": "PM E-DRIVE scheme (Ministry of Heavy Industries)",
   "statusNote": "Runs to 31 Mar 2028; e-2W subsidy extended in August 2026 to 31 Mar 2028 (₹5,000 cap)",
   "basis": "Notified 29 Sep 2024, outlay ₹10,900 crore, fund-limited"
  }
 },
 "in-spmepci": {
  "name": "India SPMEPCI: lower import duty in exchange for EV car investment",
  "short": "India SPMEPCI",
  "tags": [
   "Import duty",
   "Investment commitment",
   "Domestic value addition",
   "Electric cars"
  ],
  "summary": "Approved firms that commit at least ₹4,150 crore (about USD 500 million) within three years to an Indian electric car plant may import up to 8,000 electric cars a year with a CIF value of at least USD 35,000 at 15% duty (normally 70–110%) for five years; total duty forgone is capped at the lower of ₹6,484 crore and the investment made. Domestic value addition must reach 25% within three years and 50% within five, backed by bank guarantees. A July 2026 parliamentary reply says no applications have been received; officials have said the scheme may be revised after the India–EU trade agreement.",
  "impact": [
   "A classic investment-for-access deal: low-duty imports are only a bridge to local production",
   "Chinese carmakers would still need foreign-investment approval (see Press Note 3), which makes participation hard in practice",
   "The USD 35,000 CIF floor targets premium models"
  ],
  "bi": {
   "levelNote": "Indirect: plants under the scheme would need local batteries",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "MHI notifies the SPMEPCI guidelines",
   "Application window originally due to close (may reopen) (to be verified)",
   "Parliament reply: no applications received"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "MHI notifies the SPMEPCI guidelines",
    "Application window originally due to close (may reopen) (to be verified)",
    "Parliament reply: no applications received"
   ],
   "outlook": "No applications received, per a 24 Jul 2026 parliamentary reply"
  },
  "act": {
   "ref": "SPMEPCI guidelines (MHI, June 2025)",
   "statusNote": "No applications received, per a 24 Jul 2026 parliamentary reply",
   "basis": "Scheme approved by the Cabinet in March 2024 to promote electric passenger car manufacturing"
  }
 },
 "in-bess-vgf": {
  "name": "India VGF scheme for grid-scale storage (92 GWh, 40% domestic content)",
  "short": "India storage VGF",
  "tags": [
   "Energy storage",
   "BESS",
   "Domestic content",
   "Tendering"
  ],
  "summary": "On 4 November 2026 India's Cabinet approved a ₹14,500 crore viability gap funding scheme for 92 GWh of new storage: 30 GWh of BESS, 60 GWh of pumped hydro and 2 GWh of other technologies, with total investment of about ₹97,600 crore, towards the 411 GWh of grid storage needed by 2031-32. Capacity is allocated through tariff-based bidding and distribution companies are eligible. Funded BESS projects must meet a minimum 40% domestic content requirement to build local manufacturing and cut import dependence.",
  "impact": [
   "The 30 GWh of funded BESS is one of India's largest storage demand pools for the coming years",
   "40% domestic content means integration, packs and some cells must be made in India; fully imported systems will struggle to win",
   "An earlier VGF round reportedly required 20% domestic content; the new scheme raises the bar"
  ],
  "bi": {
   "levelNote": "Cells may need partial localisation to reach 40%",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Model the cell/pack/system localisation mix needed for 40%"
   ]
  },
  "milestones": [
   "Cabinet approves ₹14,500 crore storage VGF (92 GWh)",
   "Funding period ends (end of FY2030-31)"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Cabinet approves ₹14,500 crore storage VGF (92 GWh)"
   ],
   "outlook": "BESS projects must meet a minimum 40% domestic content requirement"
  },
  "act": {
   "ref": "VGF scheme for grid-scale energy storage (Ministry of Power)",
   "statusNote": "BESS projects must meet a minimum 40% domestic content requirement",
   "basis": "Approved by the Cabinet on 4 Nov 2026; ₹14,500 crore for FY2026-27 to FY2030-31"
  }
 },
 "in-pn3": {
  "name": "India's approval rule for investment from land-border countries incl. China (Press Note 3)",
  "short": "India Press Note 3",
  "tags": [
   "FDI screening",
   "Chinese investment",
   "Prior approval"
  ],
  "summary": "Since April 2020, investment from countries sharing a land border with India (China, Pakistan, Bangladesh, Nepal, Bhutan, Myanmar, Afghanistan), or whose beneficial owner is there, needs prior government approval in every sector and at any size, with long and uncertain reviews. On 10 March 2026 the Cabinet eased this: non-controlling beneficial ownership of up to 10% from these countries may use the automatic route, and proposals in capital goods, electronic components, polysilicon and ingot-wafer manufacturing under majority Indian control are to be decided within 60 days (batteries are not listed) (implemented by DPIIT Press Note 2, 2026 series). Entities registered in China or Hong Kong still need prior approval.",
  "impact": [
   "Chinese plants, joint ventures and capital increases in India still need case-by-case approval, the first hurdle to entering India",
   "Global funds with up to 10% non-controlling Chinese ownership can use the automatic route",
   "The manufacturing sectors covered by the faster track follow the DPIIT notice (whether batteries are included is to be verified)"
  ],
  "bi": {
   "levelNote": "Plants or JVs in India need approval first",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Enter via licensing or minority stakes to reduce approval risk"
   ]
  },
  "milestones": [
   "Press Note 3 (2020) issued",
   "Cabinet eases: ≤10% non-controlling beneficial ownership via automatic route",
   "DPIIT issues Press Note 2 (2026 series)"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Press Note 3 (2020) issued",
    "Cabinet eases: ≤10% non-controlling beneficial ownership via automatic route",
    "DPIIT issues Press Note 2 (2026 series)"
   ],
   "outlook": "Eased by the Cabinet on 10 Mar 2026; investment by Chinese entities still needs prior approval"
  },
  "act": {
   "ref": "Press Note 3 (2020) and Press Note 2 (2026 series)",
   "statusNote": "Eased by the Cabinet on 10 Mar 2026; investment by Chinese entities still needs prior approval",
   "basis": "Para 3.1.1 of India's Consolidated FDI Policy"
  }
 },
 "in-customs": {
  "name": "India import duties on batteries and EVs (Budget 2026-27)",
  "short": "India battery import duties",
  "tags": [
   "Import duty",
   "Capital goods",
   "Cells"
  ],
  "summary": "India uses tariffs to favour local manufacturing: capital goods for making lithium-ion cells are exempt from basic customs duty, and the Budget 2026-27 (1 February 2026) extended this exemption from EV batteries to machinery for storage cells, while removing duty on some critical-mineral processing equipment. Concessional duties on lithium-ion cells and parts used in domestic EV manufacture are reported to run until 31 March 2028 (to be verified). Duties on imported complete vehicles remain high (generally 70–110%).",
  "impact": [
   "Building cell plants in India with imported equipment gets cheaper, helping Chinese equipment and technology suppliers",
   "Finished batteries and vehicles still face high duties"
  ],
  "bi": {
   "levelNote": "Equipment exemption helps local plants; finished imports still face duty",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Offer equipment and turnkey lines to Indian cell projects"
   ]
  },
  "milestones": [
   "Budget 2026-27 announces customs changes",
   "Concessional duty on EV Li-ion cells reportedly expires (to be verified)"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Budget 2026-27 announces customs changes"
   ],
   "outlook": "Duty exemption on Li-ion cell machinery extended to storage cells"
  },
  "act": {
   "ref": "Union Budget 2026-27 customs changes",
   "statusNote": "Duty exemption on Li-ion cell machinery extended to storage cells",
   "basis": "Customs Tariff Act and Finance Ministry notifications"
  }
 },
 "in-bwmr": {
  "name": "India Battery Waste Management Rules (EPR and recycled content)",
  "short": "India battery EPR rules",
  "tags": [
   "EPR",
   "Recycling",
   "Recycled content",
   "Importer obligations"
  ],
  "summary": "India's Battery Waste Management Rules (August 2022) cover portable, EV, industrial and automotive batteries. Producers, including importers, must register on the CPCB EPR portal and meet annual targets for collecting, recycling or refurbishing waste batteries, with only certificates from registered recyclers recognised; missed targets incur environmental compensation. The rules also set minimum domestically recovered content in new batteries, rising for EV batteries from 5% in FY2027-28 to 20% in FY2030-31. A 2025 amendment requires a barcode or QR code showing the EPR registration number on batteries or equipment.",
  "impact": [
   "Firms exporting batteries or battery-containing products to India carry EPR duties through their importer",
   "Recycled content must come from domestic recovery, so from FY2027-28 firms must recycle in India or buy Indian recycled material"
  ],
  "bi": {
   "levelNote": "Imported batteries need EPR registration and recycled content",
   "segments": [],
   "compliance": [
    "Register on the EPR portal and meet annual targets",
    "From FY2027-28, 5% domestic recycled content in EV batteries"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Sign certificate supply deals with registered Indian recyclers"
   ]
  },
  "milestones": [
   "Battery Waste Management Rules, 2022 published",
   "Minimum 5% domestic recycled content for EV batteries applies (FY2027-28)",
   "EV battery recycled content rises to 20% (FY2030-31)"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Battery Waste Management Rules, 2022 published"
   ],
   "outlook": "2025 amendment requires a code showing the EPR registration number"
  },
  "act": {
   "ref": "Battery Waste Management Rules, 2022 (as amended)",
   "statusNote": "2025 amendment requires a code showing the EPR registration number",
   "basis": "Made by MoEFCC under the Environment (Protection) Act, 1986"
  }
 },
 "in-ais156": {
  "name": "India EV traction battery safety standards (AIS-156 / AIS-038 Rev 2)",
  "short": "India AIS-156",
  "tags": [
   "Battery safety",
   "Type approval",
   "Thermal propagation"
  ],
  "summary": "After e-scooter fires in 2022, India's road transport ministry amended EV traction battery standards AIS-156 (L-category two/three-wheelers) and AIS-038 Rev 2 (M and N category vehicles), adding requirements on cells, battery management systems, pack design, on-board chargers and thermal propagation, plus traceability. The amendments became mandatory in two phases, on 1 December 2022 and 31 March 2023, with vehicles certified by testing agencies such as ARAI and ICAT.",
  "impact": [
   "Packs and cells exported to India must support OEM certification at ARAI/ICAT",
   "Thermal-propagation and BMS requirements are close to UN R100, so some tests can be reused"
  ],
  "bi": {
   "levelNote": "Traction batteries must meet Indian certification",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Prepare AIS-156/038 test reports and traceability data"
   ]
  },
  "milestones": [
   "Phase 1 of AIS-156 / AIS-038 Rev 2 amendments applies",
   "Phase 2 applies"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Phase 1 of AIS-156 / AIS-038 Rev 2 amendments applies",
    "Phase 2 applies"
   ],
   "outlook": "Mandatory in two phases from 1 Dec 2022 and 31 Mar 2023"
  },
  "act": {
   "ref": "AIS-156 / AIS-038 Rev 2 (MoRTH)",
   "statusNote": "Mandatory in two phases from 1 Dec 2022 and 31 Mar 2023",
   "basis": "Automotive Industry Standards under the Central Motor Vehicles Rules"
  }
 },
 "in-repm": {
  "name": "India rare earth permanent magnet manufacturing scheme",
  "short": "India REPM scheme",
  "tags": [
   "Rare earth magnets",
   "Critical minerals",
   "Supply security"
  ],
  "summary": "To cut reliance on Chinese magnets, India's Cabinet approved a ₹7,280 crore scheme on 26 November 2025 for 6,000 tonnes a year of integrated capacity (from oxides to finished magnets), awarded to up to five firms through global bidding, with ₹750 crore of capital subsidy and ₹6,450 crore of sales-linked incentives over seven years (two to build, five of incentives). MHI issued the RFP on 20 March 2026 and extended the bid deadline several times to August 2026; awards have not yet been published.",
  "impact": [
   "Indian motor and EV supply chains will gradually add local magnets and import less from China",
   "Awardees may need foreign separation and processing technology, constrained by Chinese export controls"
  ],
  "bi": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Cabinet approves ₹7,280 crore REPM scheme",
   "MHI issues global RFP"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Cabinet approves ₹7,280 crore REPM scheme",
    "MHI issues global RFP"
   ],
   "outlook": "Global RFP issued March 2026, bid deadline extended several times; awards not yet published"
  },
  "act": {
   "ref": "Scheme to promote rare earth permanent magnet manufacturing (MHI)",
   "statusNote": "Global RFP issued March 2026, bid deadline extended several times; awards not yet published",
   "basis": "Approved by the Cabinet on 26 Nov 2025; ₹7,280 crore"
  }
 },
 "in-pli-auto": {
  "name": "India PLI scheme for automobiles and auto components (PLI-Auto)",
  "short": "India PLI-Auto",
  "tags": [
   "Advanced automotive technology",
   "Production incentive",
   "50% value addition"
  ],
  "summary": "India's ₹25,938 crore production incentive for automobiles and components, approved on 23 September 2021, covers 'advanced automotive technology' products including EVs and EV components, paying on incremental sales provided products reach at least 50% domestic value addition. A July 2026 parliamentary reply says that by 31 March 2026 the scheme had drawn ₹44,326 crore of investment and paid ₹2,386 crore across 225 manufacturing units.",
  "impact": [
   "The 50% value-addition threshold keeps key EV parts production in India",
   "Together with PM E-DRIVE's PMP, it is one of India's two main EV localisation tools"
  ],
  "bi": {
   "levelNote": "Packs and similar parts can be eligible products",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Cabinet approves PLI-Auto (₹25,938 crore)",
   "Parliament reply: ₹44,326 crore invested, ₹2,386 crore paid"
  ],
  "tracking": {
   "source": "PIB / Government of India",
   "items": [
    "Cabinet approves PLI-Auto (₹25,938 crore)",
    "Parliament reply: ₹44,326 crore invested, ₹2,386 crore paid"
   ],
   "outlook": "₹2,386 crore disbursed by 31 Mar 2026"
  },
  "act": {
   "ref": "PLI scheme for automobiles and auto components (PLI-Auto)",
   "statusNote": "₹2,386 crore disbursed by 31 Mar 2026",
   "basis": "Approved 23 Sep 2021; ₹25,938 crore"
  }
 },
 "id-tkdn-ev": {
  "name": "Indonesia local content (TKDN) rules for EVs",
  "short": "Indonesia EV TKDN",
  "tags": [
   "Local content",
   "TKDN",
   "EVs",
   "Batteries"
  ],
  "summary": "Indonesia requires EV and EV component makers to prioritise local content and sets minimum local content (TKDN): for four-wheel and larger battery EVs 40% in 2022–2026, 60% in 2027–2029 and 80% from 2030; for two- and three-wheelers 40% until 2026, 60% in 2027–2029 and 80% from 2030. Meeting the TKDN threshold is a precondition for VAT and luxury-sales-tax incentives. Batteries weigh heavily in vehicle local content, so Indonesian-made batteries are the main way carmakers raise TKDN.",
  "impact": [
   "With the threshold rising to 60% in 2027, assembly alone will not suffice; batteries and drive units must be localised",
   "Indonesia's nickel and battery projects make local battery production the core route to TKDN"
  ],
  "bi": {
   "levelNote": "Batteries are key to vehicle TKDN",
   "segments": [],
   "compliance": [],
   "access": [
    "Imported packs lower vehicle TKDN and make 60% hard after 2027"
   ],
   "support": [
    "Local cell and pack production can win long-term OEM orders"
   ],
   "actions": [
    "Time a pack or cell plant in Indonesia before 2027"
   ]
  },
  "milestones": [
   "Presidential Regulation 79/2023 revises the TKDN timeline",
   "Minimum TKDN for four-wheel EVs rises to 60%",
   "Minimum TKDN rises to 80%"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "Presidential Regulation 79/2023 revises the TKDN timeline"
   ],
   "outlook": "Four-wheel EVs need 60% local content from 2027 and 80% from 2030"
  },
  "act": {
   "ref": "Presidential Regulation 55/2019 as amended by 79/2023",
   "statusNote": "Four-wheel EVs need 60% local content from 2027 and 80% from 2030",
   "basis": "Presidential regulation on accelerating battery electric vehicles"
  }
 },
 "id-cbu": {
  "name": "Indonesia CBU EV import incentive and 1:1 local production commitment",
  "short": "Indonesia 1:1 CBU commitment",
  "tags": [
   "CBU imports",
   "Production commitment",
   "Bank guarantee"
  ],
  "summary": "Under Article 19A of Presidential Regulation 79/2023, firms committing to build EVs in Indonesia could import CBUs free of import duty and luxury sales tax during a transition, provided they committed to produce a set volume within a set time at the required TKDN and posted a guarantee equal to the incentive; shortfalls require repaying incentives in proportion. The incentive ended on 31 December 2025, and the six beneficiaries (including BYD, Geely and VinFast) must build in Indonesia, between 1 January 2026 and 31 December 2027, the same number of EVs they imported. From 2026 imported CBUs pay normal duties and taxes.",
  "impact": [
   "Chinese brands that used the incentive must build matching volumes by end-2027 or lose their guarantees",
   "Newcomers can no longer test the market with duty-free CBUs"
  ],
  "bi": {
   "levelNote": "Local production pulls local battery supply",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "CBU EV import incentive ends",
   "BYD Subang plant opens (150,000 units a year)",
   "Deadline to fulfil the 1:1 local production commitment"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "CBU EV import incentive ends",
    "BYD Subang plant opens (150,000 units a year)"
   ],
   "outlook": "CBU import incentives ended 31 Dec 2025; 2026–2027 output must match imports 1:1; BYD Subang plant opened Sep 2026"
  },
  "act": {
   "ref": "Art. 19A of Presidential Regulation 79/2023 and investment ministry rules",
   "statusNote": "CBU import incentives ended 31 Dec 2025; 2026–2027 output must match imports 1:1; BYD Subang plant opened Sep 2026",
   "basis": "CBU import incentives conditional on a local production commitment and guarantee"
  }
 },
 "id-ev-tax": {
  "name": "Indonesia EV VAT incentive (linked to local content)",
  "short": "Indonesia EV VAT incentive",
  "tags": [
   "VAT",
   "TKDN",
   "Nickel-based batteries"
  ],
  "summary": "Indonesia previously covered part of the VAT (PPN DTP) on locally made battery EVs with at least 40% TKDN; the 2025 incentive has lapsed. Proposals under discussion give 40–100% VAT relief by battery type and local content, with nickel-based batteries highest; an August proposal offered a full luxury sales tax exemption plus 40% VAT relief. The package was due in mid-2026 but has been delayed repeatedly; the implementing regulation was reportedly still not issued as of 22 September 2026.",
  "impact": [
   "The new package ties tax relief to nickel-based batteries, disadvantaging LFP models",
   "Uncertain timing weighs on EV pricing and sales in Indonesia"
  ],
  "bi": {
   "levelNote": "Nickel-based batteries may get the top tier, shaping chemistry choices",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track the regulation and compare LFP and NMC economics in Indonesia"
   ]
  },
  "milestones": [
   "2025 EV VAT incentive expires"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "2025 EV VAT incentive expires"
   ],
   "outlook": "The 2025 incentive lapsed; the 2026 package was still not issued as of September 2026"
  },
  "act": {
   "ref": "Finance ministry regulation (government-borne VAT, PPN DTP)",
   "statusNote": "The 2025 incentive lapsed; the 2026 package was still not issued as of September 2026",
   "basis": "EV VAT incentive linked to TKDN"
  }
 },
 "id-nickel-ban": {
  "name": "Indonesia nickel ore export ban (downstreaming policy)",
  "short": "Indonesia nickel ore ban",
  "tags": [
   "Nickel",
   "Export ban",
   "Downstreaming",
   "Smelting"
  ],
  "summary": "Indonesia has banned nickel ore exports since 1 January 2020, requiring ore to be smelted domestically before export, the core of its 'downstreaming' policy. The ban drew large Chinese investment into nickel pig iron, matte and HPAL projects in Sulawesi and North Maluku, making Indonesia the world's largest nickel supplier and a hub for battery-grade intermediates. The government has extended the approach to other minerals such as bauxite.",
  "impact": [
   "Nickel can only be processed in Indonesia, so Chinese battery-materials firms must smelt there",
   "Indonesian policy moves on quotas, royalties and export proceeds directly move global nickel prices"
  ],
  "bi": {
   "levelNote": "NMC raw material costs depend on Indonesian policy",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Nickel ore export ban takes effect"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "Nickel ore export ban takes effect"
   ],
   "outlook": "Nickel ore exports banned since 1 Jan 2020, still in force"
  },
  "act": {
   "ref": "ESDM Regulation 11/2019; Mineral and Coal Mining Law 3/2020",
   "statusNote": "Nickel ore exports banned since 1 Jan 2020, still in force",
   "basis": "Raw ore export ban and domestic processing obligation"
  }
 },
 "id-rkab": {
  "name": "Indonesia tightens nickel mining quotas (RKAB)",
  "short": "Indonesia nickel RKAB",
  "tags": [
   "Nickel",
   "Mining quota",
   "Supply tightening"
  ],
  "summary": "Indonesia controls annual mine output through RKAB approvals. For 2026 the government initially set nickel ore quotas at about 260–270 million wet tonnes, roughly 30% below 379 million in 2025, and switched RKAB to annual approvals. Quotas fell short of smelter demand, so some smelters cut runs and imported Philippine ore; on 29 October the 2026 quota was raised to about 290–300 million wet tonnes. On 1 December the energy ministry said the 2027 quota is planned at 225–250 million wet tonnes. A new ore benchmark (HPM) formula under Ministerial Decision 363.K took effect on 15 September.",
  "impact": [
   "Tighter ore supply raises feedstock costs for smelters in Indonesia",
   "Annual approvals make feedstock security for projects less certain"
  ],
  "bi": {
   "levelNote": "Indirect effect on NMC material costs",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "2026 RKAB quotas (about 260–270 Mwmt) apply; approvals become annual",
   "New ore benchmark formula (Decision 363.K) takes effect",
   "2026 quota raised to about 290–300 Mwmt",
   "2027 quota (planned 225–250 Mwmt)"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "2026 RKAB quotas (about 260–270 Mwmt) apply; approvals become annual",
    "New ore benchmark formula (Decision 363.K) takes effect",
    "2026 quota raised to about 290–300 Mwmt"
   ],
   "outlook": "2026 quota raised in October to about 290–300 Mwmt; 2027 planned at 225–250 Mwmt"
  },
  "act": {
   "ref": "Mining work plan and budget (RKAB) approvals",
   "statusNote": "2026 quota raised in October to about 290–300 Mwmt; 2027 planned at 225–250 Mwmt",
   "basis": "ESDM approval of annual mine output"
  }
 },
 "id-royalty": {
  "name": "Indonesia nickel royalty increase (progressive rates)",
  "short": "Indonesia nickel royalty",
  "tags": [
   "Nickel",
   "Royalty",
   "Fiscal"
  ],
  "summary": "Government Regulation 19/2025, effective 26 April 2025, replaced the flat 10% nickel ore royalty with progressive rates of about 14–19% linked to the reference price (HMA), and raised ferronickel, NPI and other processed products to about 4–7%. In 2026 the government consulted on lowering the price triggering the 19% top band from USD 31,000 to USD 26,000 a tonne; on 11 May it postponed the increase to re-evaluate the formulas.",
  "impact": [
   "Higher ore and intermediate costs squeeze Indonesian smelter margins",
   "Price-linked royalties make project returns more sensitive to nickel prices"
  ],
  "bi": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "GR 19/2025 takes effect (nickel ore 14–19%)",
   "Public consultation on amendment (lower top-band trigger)",
   "Government postpones the increase"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "GR 19/2025 takes effect (nickel ore 14–19%)",
    "Public consultation on amendment (lower top-band trigger)",
    "Government postpones the increase"
   ],
   "outlook": "Nickel ore 14%–19% progressive since 26 Apr 2025; a further 2026 increase was postponed in May"
  },
  "act": {
   "ref": "Government Regulation 19/2025",
   "statusNote": "Nickel ore 14%–19% progressive since 26 Apr 2025; a further 2026 increase was postponed in May",
   "basis": "Non-tax state revenue (royalty) rates on minerals"
  }
 },
 "id-dhe": {
  "name": "Indonesia 100% onshore retention of natural-resource export proceeds",
  "short": "Indonesia export proceeds rule",
  "tags": [
   "FX controls",
   "Export proceeds",
   "Nickel products"
  ],
  "summary": "Government Regulation 8/2025 requires exporters of minerals (including processed nickel), plantation, forestry and fishery products to keep 100% of export FX proceeds in Indonesian accounts for at least 12 months from 1 March 2025 (previously 30% for three months). It was amended twice in 2026: GR 2/2026 limited placement to state-owned banks and capped rupiah conversion, and GR 21/2026, applying from 1 June 2026, keeps 100% for 12 months in state-owned banks for non-oil-and-gas exports, sets 30% for three months for oil and gas, and gives a 30%, three-month carve-out for mining exports under qualifying bilateral trade arrangements.",
  "impact": [
   "Most export revenue of Indonesian nickel and materials projects is locked up for a year, straining working capital",
   "Project financing and dividend plans need redesign"
  ],
  "bi": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "100% retention for 12 months applies",
   "GR 21/2026 applies (30% carve-out for qualifying markets)"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "100% retention for 12 months applies",
    "GR 21/2026 applies (30% carve-out for qualifying markets)"
   ],
   "outlook": "From 1 Mar 2025, 100% of non-oil-and-gas resource export proceeds stay onshore for 12 months; GR 21/2026 from 1 Jun 2026: state banks only, oil and gas 30% for three months, and mining exports under bilateral trade deals may drop to 30% for three months"
  },
  "act": {
   "ref": "Government Regulations 8/2025 and 21/2026",
   "statusNote": "From 1 Mar 2025, 100% of non-oil-and-gas resource export proceeds stay onshore for 12 months; GR 21/2026 from 1 Jun 2026: state banks only, oil and gas 30% for three months, and mining exports under bilateral trade deals may drop to 30% for three months",
   "basis": "Retention of foreign exchange from natural-resource exports"
  }
 },
 "id-eu-cepa": {
  "name": "Indonesia–EU CEPA",
  "short": "Indonesia–EU CEPA",
  "tags": [
   "FTA",
   "Rules of origin",
   "Nickel",
   "EVs"
  ],
  "summary": "Indonesia and the EU concluded CEPA talks in September 2025; the Council authorised signature on 18 November 2026 and the parties signed the agreement and an Investment Protection Agreement in Brussels on 21 November. It removes about 98.5% of tariff lines and covers raw-material trade and investment. For the EU, access to Indonesian nickel and other critical raw materials is a key aim; for investors in Indonesia, battery materials, batteries and EVs meeting the rules of origin could enter the EU at preferential tariffs. The European Parliament gave consent at its December 2026 plenary; next come the Council's formal conclusion and Indonesian ratification, with no entry-into-force date yet.",
  "impact": [
   "Battery materials and batteries made in Indonesia that meet the rules of origin may enter the EU at preferential rates",
   "How rules of origin treat Chinese inputs will decide the real benefit"
  ],
  "bi": {
   "levelNote": "May improve tariff terms for Indonesian-made batteries to the EU",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Council authorises signature and provisional application",
   "Agreement signed in Brussels"
  ],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [
    "Council authorises signature and provisional application",
    "Agreement signed in Brussels"
   ],
   "outlook": "Signed 21 Nov 2026; European Parliament gave consent at its December 2026 plenary; provisional application date not yet announced; full entry into force needs Council conclusion and Indonesian ratification"
  },
  "act": {
   "ref": "Indonesia–EU Comprehensive Economic Partnership Agreement (IEU-CEPA)",
   "statusNote": "Signed 21 Nov 2026; European Parliament gave consent at its December 2026 plenary; provisional application date not yet announced; full entry into force needs Council conclusion and Indonesian ratification",
   "basis": "Bilateral free trade agreement"
  }
 },
 "id-solar-100gw": {
  "name": "Indonesia 100 GW solar programme (incl. village solar-plus-storage)",
  "short": "Indonesia 100 GW solar",
  "tags": [
   "Solar",
   "Storage",
   "Village cooperatives",
   "Grid"
  ],
  "summary": "Indonesia plans about 100 GW of solar by around 2029: roughly 80 GW of distributed village solar with battery storage (run by Merah Putih cooperatives, reportedly with about 320 GWh of batteries) and about 20 GW of utility-scale solar. In December 2026 the energy minister reportedly signed the draft presidential regulation, pending the President's signature. Rules for standalone storage remain incomplete.",
  "impact": [
   "If implemented, it would be one of Southeast Asia's largest solar-plus-storage demand pools",
   "Funding, local-content rules and procurement methods remain unclear"
  ],
  "bi": {
   "levelNote": "Large potential storage-cell demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [],
  "tracking": {
   "source": "Government of Indonesia (JDIH / ESDM)",
   "items": [],
   "outlook": "The energy minister reportedly signed the draft in December 2026, pending presidential sign-off (exact date to be verified)"
  },
  "act": {
   "ref": "Draft presidential regulation on the 100 GW solar programme",
   "statusNote": "The energy minister reportedly signed the draft in December 2026, pending presidential sign-off (exact date to be verified)",
   "basis": "Government village solar-plus-storage programme"
  }
 },
 "vn-auto-parts": {
  "name": "Vietnam 0% import duty on auto parts for local production",
  "short": "Vietnam auto parts 0% duty",
  "tags": [
   "Import duty",
   "Local assembly",
   "Parts"
  ],
  "summary": "Vietnam grants 0% import duty (heading 98.49) on parts not yet made domestically to firms that produce or assemble cars in Vietnam, subject to minimum output and other conditions, until 31 December 2027. The finance ministry has drafted an amendment to extend this to 2032, not yet adopted. With high duties on complete vehicles, Vietnam uses parts duty relief to encourage local CKD assembly.",
  "impact": [
   "Assembling EVs in Vietnam lowers parts import costs if volume thresholds are met",
   "Whether the programme is extended beyond 2027 affects long-term costs of local assembly"
  ],
  "bi": {
   "levelNote": "Affects duties on packs imported as parts",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Decree 199/2025 in force: refunds by actual output",
   "0% auto parts duty programme expires (extension to 2032 proposed)"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "Decree 199/2025 in force: refunds by actual output"
   ],
   "outlook": "0% duty on parts for local carmakers meeting output conditions, to 31 Dec 2027; refunds by actual output since 8 Jul 2025; extension to 2032 proposed"
  },
  "act": {
   "ref": "Decree 26/2023/ND-CP (auto parts preferential duty)",
   "statusNote": "0% duty on parts for local carmakers meeting output conditions, to 31 Dec 2027; refunds by actual output since 8 Jul 2025; extension to 2032 proposed",
   "basis": "Import tariff schedule and 0% duty programme for auto parts"
  }
 },
 "vn-reg-fee": {
  "name": "Vietnam registration fee exemption for battery EVs",
  "short": "Vietnam EV registration fee",
  "tags": [
   "Registration fee",
   "Purchase incentive",
   "BEVs"
  ],
  "summary": "Vietnam waives the first-time registration fee for battery EVs (ICE cars generally pay 10–12% of the price). Decree 51/2025 kept the 0% rate until 28 February 2027; Decree 202/2026, issued on 8 June 2026 and effective 1 March 2027, continues 0% until 31 December 2030. The relief applies to both imported and locally built EVs.",
  "impact": [
   "EVs keep a purchase-cost edge in Vietnam until 2030",
   "It does not distinguish imports from local production, so imported Chinese models benefit too"
  ],
  "bi": {
   "levelNote": "Indirectly supports battery demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Decree 202/2026 takes effect",
   "0% EV registration fee ends"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [],
   "outlook": "0% first registration fee for battery EVs extended to 31 Dec 2030"
  },
  "act": {
   "ref": "Decrees 51/2025/ND-CP and 202/2026/ND-CP",
   "statusNote": "0% first registration fee for battery EVs extended to 31 Dec 2030",
   "basis": "First-time vehicle registration fee"
  }
 },
 "vn-sct": {
  "name": "Vietnam special consumption tax on EVs",
  "short": "Vietnam EV excise",
  "tags": [
   "Special consumption tax",
   "EVs",
   "Rate extension"
  ],
  "summary": "Vietnam levies 3% special consumption tax on battery EVs with up to nine seats (ICE cars pay 35–150% by engine size). On 24 April 2026 the National Assembly passed Law 09/2026/QH16, extending the low rate from end-February 2027 to 31 December 2030; it rises to 11% from 1 January 2031 (10 to under 16 seats: 2% to 7%).",
  "impact": [
   "The planned March 2027 increase is cancelled; 3% stays until end-2030",
   "EVs still keep a clear tax edge over ICE cars"
  ],
  "bi": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "EV excise for up to 9 seats rises from 3% to 11%"
  ],
  "tracking": {
   "source": "Vietnam National Assembly Law 09/2026/QH16 (reported by VnExpress)",
   "items": [],
   "outlook": "EVs up to 9 seats pay 3% until 31 Dec 2030, 11% from 2031"
  },
  "act": {
   "ref": "Special Consumption Tax Law (as amended by Laws 03/2022/QH15 and 09/2026/QH16)",
   "statusNote": "Law 09/2026/QH16 keeps 3% for EVs up to 9 seats until 31 Dec 2030; 11% from 2031",
   "basis": "Lower special consumption tax rates for EVs by seat count"
  }
 },
 "vn-hanoi": {
  "name": "Hanoi restrictions on fuel motorbikes (Directive 20/CT-TTg)",
  "short": "Hanoi motorbike curbs",
  "tags": [
   "E-two-wheelers",
   "Urban restrictions",
   "Air pollution"
  ],
  "summary": "Vietnam's Prime Minister issued Directive 20/CT-TTg in July 2025, requiring Hanoi to ban petrol motorbikes inside Ring Road 1 from 1 July 2026, extend to Ring Road 2 with curbs on petrol cars in 2028, and to Ring Road 3 by 2030. Given livelihood concerns, Hanoi switched in December 2025 to phased low-emission zone pilots: from 1 July 2026 petrol motorbikes are restricted at set times in some wards inside Ring Road 1, with free buses and replacement subsidies. Vietnam has one of the world's largest motorbike fleets, so the curbs will keep driving demand for electric two-wheelers and battery swapping.",
  "impact": [
   "Demand for e-two-wheelers and small traction batteries could grow fast",
   "Demand for swapping and charging infrastructure rises"
  ],
  "bi": {
   "levelNote": "Drives two-wheeler battery demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Time-based petrol motorbike curbs piloted in parts of Ring Road 1"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "Time-based petrol motorbike curbs piloted in parts of Ring Road 1"
   ],
   "outlook": "Time-based curbs piloted in parts of Ring Road 1 from 1 Jul 2026; no blanket ban"
  },
  "act": {
   "ref": "Prime Minister's Directive 20/CT-TTg",
   "statusNote": "Time-based curbs piloted in parts of Ring Road 1 from 1 Jul 2026; no blanket ban",
   "basis": "Urgent measures on urban air pollution"
  }
 },
 "vn-pdp8": {
  "name": "Vietnam revised Power Development Plan VIII (storage targets)",
  "short": "Vietnam PDP8",
  "tags": [
   "Storage",
   "Power planning",
   "Solar-plus-storage"
  ],
  "summary": "In April 2025 Decision 768/QD-TTg approved the revised PDP8, raising the 2030 battery storage target from 300 MW to 10,000–16,300 MW and requiring utility-scale solar to add storage of at least 10% of capacity for at least two hours. Vietnam had under 100 MW of storage in operation in early 2025, and several projects have moved slowly.",
  "impact": [
   "Vietnam's storage needs could reach well over 10 GW by 2030",
   "The solar storage requirement creates steady system demand"
  ],
  "bi": {
   "levelNote": "Rising storage cell demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Decision 768/QD-TTg approves revised PDP8",
   "Storage target of 10–16.3 GW"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "Decision 768/QD-TTg approves revised PDP8"
   ],
   "outlook": "2030 storage target 10–16.3 GW; utility solar must add 10%/2-hour storage"
  },
  "act": {
   "ref": "Decision 768/QD-TTg (revised Power Development Plan VIII)",
   "statusNote": "2030 storage target 10–16.3 GW; utility solar must add 10%/2-hour storage",
   "basis": "National power development plan"
  }
 },
 "vn-bess-tariff": {
  "name": "Vietnam two-part tariff for standalone storage (Circular 62/2025)",
  "short": "Vietnam storage tariff",
  "tags": [
   "Standalone storage",
   "Two-part tariff",
   "Revenue model"
  ],
  "summary": "MOIT Circular 62/2025/TT-BCT, in force from 26 January 2026, sets the pricing method for standalone BESS of 10 MW or more connected at 110 kV and above, using a two-part tariff of capacity plus energy charges and making Vietnam an early ASEAN mover on formal storage revenue. Prices are approved annually, and dispatch and ancillary-service rules remain incomplete.",
  "impact": [
   "Standalone storage gets a bankable revenue stream",
   "Annual price approvals add uncertainty"
  ],
  "bi": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Circular 62/2025/TT-BCT takes effect"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "Circular 62/2025/TT-BCT takes effect"
   ],
   "outlook": "In force 26 Jan 2026; two-part tariff for standalone storage"
  },
  "act": {
   "ref": "MOIT Circular 62/2025/TT-BCT",
   "statusNote": "In force 26 Jan 2026; two-part tariff for standalone storage",
   "basis": "Pricing method for standalone storage"
  }
 },
 "vn-dppa": {
  "name": "Vietnam DPPA and rooftop solar self-consumption rules",
  "short": "Vietnam DPPA",
  "tags": [
   "DPPA",
   "Rooftop solar",
   "C&I storage"
  ],
  "summary": "Decree 57/2025/ND-CP (3 March 2025) created a DPPA mechanism letting renewable generators sell directly to large users via private lines or the national grid; Decree 58/2025/ND-CP governs rooftop solar self-consumption with a 20% surplus cap. Decree 243/2026/ND-CP of 26 June 2026, effective immediately, raised the surplus cap to 50% of actual generation, let discharge from solar-charged storage count as surplus, and freed DPPA prices for negotiation. The mechanism favours solar-plus-storage in industrial parks.",
  "impact": [
   "Foreign plants in industrial parks, including Chinese ones, can buy green power directly",
   "Rooftop solar-plus-storage demand grows"
  ],
  "bi": {
   "levelNote": "Plants in Vietnam can cut carbon footprint with green power",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Decree 57/2025 issued",
   "Decree 243/2026 in force (50% surplus cap)"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "Decree 57/2025 issued",
    "Decree 243/2026 in force (50% surplus cap)"
   ],
   "outlook": "Decree 243/2026 in force 26 Jun 2026: rooftop surplus cap raised to 50%, DPPA prices negotiable"
  },
  "act": {
   "ref": "Decrees 57/2025/ND-CP and 58/2025/ND-CP",
   "statusNote": "Decree 243/2026 in force 26 Jun 2026: rooftop surplus cap raised to 50%, DPPA prices negotiable",
   "basis": "Direct power purchase (DPPA) and rooftop self-consumption"
  }
 },
 "vn-epr": {
  "name": "Vietnam EPR (including battery recycling obligations)",
  "short": "Vietnam battery EPR",
  "tags": [
   "EPR",
   "Battery recycling",
   "Importer obligations"
  ],
  "summary": "Under the Law on Environmental Protection 2020, producers and importers of batteries and other products in Vietnam must recycle at statutory rates or pay contributions to the Vietnam Environmental Protection Fund, with battery obligations applying since 2024. Decree 110/2026/ND-CP, issued on 1 April 2026 and in force from 25 May, consolidates EPR and sets mandatory rates: 12% for lead-acid batteries, 8% for other accumulators and rechargeable batteries, and 0% for now for vehicle lithium and NiMH batteries. Firms with annual covered revenue under VND 30 billion may be exempt.",
  "impact": [
   "Batteries and battery-containing products exported to Vietnam carry recycling duties through the importer",
   "Battery makers in Vietnam need recycling or fund-payment arrangements"
  ],
  "bi": {
   "levelNote": "Battery imports and production carry EPR",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Recycling obligations for batteries apply",
   "Decree 05/2025 amendment",
   "Decree 110/2026 in force with recycling rates"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "Recycling obligations for batteries apply",
    "Decree 05/2025 amendment",
    "Decree 110/2026 in force with recycling rates"
   ],
   "outlook": "Decree 110/2026 in force 25 May 2026: 8% for other rechargeable batteries, 0% for vehicle lithium batteries for now"
  },
  "act": {
   "ref": "Law on Environmental Protection 2020 and Decree 110/2026/ND-CP",
   "statusNote": "Decree 110/2026 in force 25 May 2026: 8% for other rechargeable batteries, 0% for vehicle lithium batteries for now",
   "basis": "EPR under the Law on Environmental Protection 2020"
  }
 },
 "vn-rare-earth": {
  "name": "Vietnam ban on raw rare earth exports",
  "short": "Vietnam rare earth ban",
  "tags": [
   "Rare earths",
   "Export ban",
   "Downstream processing"
  ],
  "summary": "Vietnam's National Assembly amended the Law on Geology and Minerals on 11 December 2025, banning raw rare earth ore exports from 1 January 2026 under strict state control. MOIT's draft decree would allow only separated oxides, metals, alloys, alloy powders and permanent magnets to be exported; the November 2026 draft requires separated oxides of generally at least 99% total rare earth oxide (cerium oxide 98%), with ore, concentrate and intermediates still banned. The decree has not been issued. Vietnam lacks plants able to produce high-purity oxides at scale.",
  "impact": [
   "Sourcing rare earths from Vietnam now means buying processed products or investing in local separation",
   "Vietnam may emerge as a new rare earth processing competitor"
  ],
  "bi": {
   "levelNote": "No direct impact",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "National Assembly adopts amended mineral law",
   "Raw rare earth export ban takes effect",
   "Draft rare earth export decree sets purity thresholds"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "National Assembly adopts amended mineral law",
    "Raw rare earth export ban takes effect",
    "Draft rare earth export decree sets purity thresholds"
   ],
   "outlook": "Raw ore exports banned from 1 Jan 2026; draft decree allowing processed exports sets purity thresholds, not yet issued"
  },
  "act": {
   "ref": "Amended Law on Geology and Minerals (adopted Dec 2025)",
   "statusNote": "Raw ore exports banned from 1 Jan 2026; draft decree allowing processed exports sets purity thresholds, not yet issued",
   "basis": "Rare earths placed under strict state control as strategic minerals"
  }
 },
 "vn-isf": {
  "name": "Vietnam Investment Support Fund (cash support for high-tech projects)",
  "short": "Vietnam Investment Support Fund",
  "tags": [
   "Investment subsidy",
   "High-tech",
   "Global minimum tax"
  ],
  "summary": "After adopting the global minimum tax, Vietnam set up an Investment Support Fund by Decree 182/2024 (31 December 2024) to give cash support for R&D, training and fixed assets of qualifying high-tech firms and projects. Thresholds are high: high-tech projects generally need at least VND 12 trillion (about USD 470 million) of capital or VND 20 trillion (about USD 790 million) of annual revenue. Public guidance focuses on semiconductors and AI; whether battery projects qualify needs case-by-case confirmation.",
  "impact": [
   "Large battery or materials projects can seek cash support that offsets part of the global minimum tax",
   "High thresholds suit only large investments"
  ],
  "bi": {
   "levelNote": "Large cell projects may consider applying",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Decree 182/2024 issued"
  ],
  "tracking": {
   "source": "Government of Vietnam (chinhphu.vn)",
   "items": [
    "Decree 182/2024 issued"
   ],
   "outlook": "High-tech projects with ≥VND 12 trillion capital or ≥VND 20 trillion revenue may apply"
  },
  "act": {
   "ref": "Decree 182/2024/ND-CP (Investment Support Fund)",
   "statusNote": "High-tech projects with ≥VND 12 trillion capital or ≥VND 20 trillion revenue may apply",
   "basis": "Investment support tool after the global minimum tax"
  }
 },
 "th-ev35": {
  "name": "Thailand EV 3.5 subsidies and local production obligations",
  "short": "Thailand EV 3.5",
  "tags": [
   "Purchase subsidy",
   "Local production obligation",
   "Excise",
   "Import quota"
  ],
  "summary": "EV 3.5 is Thailand's 2024–2027 EV programme: eligible BEVs get purchase subsidies, 2% excise and import duty cuts on CBUs (up to 40% in 2024–2025), provided makers build EVs in Thailand to offset imports, at twice the imported volume in 2026 and three times in 2027. In November 2025 the policy board extended the EV 3.5 registration deadline for locally built vehicles to January 2028, tied subsidy payments to local production progress (withheld if output falls short), counted each exported EV as 1.5 units towards obligations and allowed partnerships to meet them.",
  "impact": [
   "Chinese carmakers with Thai plants (BYD, GWM, SAIC, GAC Aion, Changan and others) must meet the 2x and 3x local output",
   "Counting exports at 1.5x pushes Thailand to become an export base for ASEAN, Australia and beyond",
   "Linking subsidies to output adds pressure in an oversupplied, price-war market"
  ],
  "bi": {
   "levelNote": "Local vehicle output drives battery localisation (see the cell rule)",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "EV 3.5 starts",
   "Policy board revises EV 3/3.5 (1.5x export credit, output-linked subsidy)",
   "Local output must equal twice imports",
   "Local output must equal three times imports",
   "Registration deadline for locally built EV 3.5 vehicles"
  ],
  "tracking": {
   "source": "Thailand BOI / government",
   "items": [
    "EV 3.5 starts",
    "Policy board revises EV 3/3.5 (1.5x export credit, output-linked subsidy)",
    "Local output must equal twice imports"
   ],
   "outlook": "From 2026 local output must be twice imports, three times in 2027; exports count 1.5x"
  },
  "act": {
   "ref": "EV 3.5 measures (National EV Policy Board)",
   "statusNote": "From 2026 local output must be twice imports, three times in 2027; exports count 1.5x",
   "basis": "2024–2027 EV subsidies, tax cuts and local production obligations"
  }
 },
 "th-cells": {
  "name": "Thailand transition rule on counting imported battery cells",
  "short": "Thailand cell localisation rule",
  "tags": [
   "Cells",
   "Local content",
   "Transition"
  ],
  "summary": "Thailand's EV incentives require local content and had let imported cells count towards it as a transition. On 25 November 2025 the policy board extended this by six months to 30 June 2026, but from 1 January 2026 the imported-cell value that can count fell from 15% to 10% of the vehicle's factory price, and applicants must submit a clear domestic sourcing plan. After the transition, carmakers must use Thai-made cells to meet the requirement; later arrangements follow official policy-board and Excise Department notices.",
  "impact": [
   "From the second half of 2026 Thai carmakers need far more local cells",
   "Chinese battery makers with Thai cell plants (such as Sunwoda) gain an edge"
  ],
  "bi": {
   "levelNote": "Directly sets demand for Thai-made cells",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [
    "BOI data show cell and pack projects are the largest share of approved EV-chain investment (USD 2.64 billion)"
   ],
   "actions": [
    "Check whether Thai cell capacity can meet carmakers' post-2026 needs"
   ]
  },
  "milestones": [
   "Countable imported-cell value capped at 10% of factory price",
   "Transition for counting imported cells ends"
  ],
  "tracking": {
   "source": "Thailand BOI / government",
   "items": [
    "Countable imported-cell value capped at 10% of factory price",
    "Transition for counting imported cells ends"
   ],
   "outlook": "The transition counting imported cells as local content ended on 30 Jun 2026; no further extension reported"
  },
  "act": {
   "ref": "National EV Policy Board resolution on counting imported cells",
   "statusNote": "The transition counting imported cells as local content ended on 30 Jun 2026; no further extension reported",
   "basis": "Rule under EV 3 / EV 3.5 local content requirements"
  }
 },
 "th-excise": {
  "name": "Thailand vehicle excise overhaul tiered by local value added",
  "short": "Thailand excise overhaul",
  "tags": [
   "Excise",
   "Local value added",
   "Imported vehicles"
  ],
  "summary": "BEVs, hybrids and plug-ins took 55% of Thai new car sales in January–July 2026. On 10 September 2026 the EV Policy Committee agreed in principle to tier vehicle excise by the economic value carmakers create in Thailand. On 3 November the Cabinet approved the first step: from 1 January 2027, imported BEVs with no Thai production or local parts go from 10% to 35% excise, and EREVs from 15% to 35%; EVs made in Thailand stay at 2%. Import quotas for carmakers with Thai plants and the remaining tier rates are not final.",
  "impact": [
   "Brands without Thai plants will face higher import costs",
   "Localising critical electronics (battery, drive unit, controls) decides access to the lowest rate",
   "Hybrids and PHEVs are included, reflecting Thailand's multi-technology stance"
  ],
  "bi": {
   "levelNote": "Local batteries help carmakers reach the lowest tier",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Policy committee agrees excise overhaul in principle",
   "Cabinet approves 35% excise on imported EVs",
   "35% excise on imported EVs without local production takes effect"
  ],
  "tracking": {
   "source": "Thailand BOI / government",
   "items": [
    "Policy committee agrees excise overhaul in principle",
    "Cabinet approves 35% excise on imported EVs"
   ],
   "outlook": "Cabinet approved on 3 Nov 2026: imported BEVs/EREVs without local production pay 35% excise from 1 Jan 2027; tier details pending"
  },
  "act": {
   "ref": "Vehicle excise restructuring (agreed in principle)",
   "statusNote": "Cabinet approved on 3 Nov 2026: imported BEVs/EREVs without local production pay 35% excise from 1 Jan 2027; tier details pending",
   "basis": "National EV Policy Committee meeting of 10 Sep 2026"
  }
 },
 "th-boi": {
  "name": "Thailand BOI incentives for batteries and the EV chain",
  "short": "Thailand BOI battery incentives",
  "tags": [
   "Investment promotion",
   "CIT exemption",
   "Cells",
   "Storage"
  ],
  "summary": "Thailand's Board of Investment (BOI) gives battery, EV and key component projects corporate income tax exemptions, import duty relief on machinery and materials, and non-tax benefits such as foreign staff and land rights; high-value steps such as cells can get the top tier (reportedly up to eight years of CIT exemption (to be verified)). BOI data released in September 2026 show 189 EV-chain projects worth USD 4.59 billion approved by 31 August 2026, including USD 2.64 billion for cells and packs, USD 1.17 billion for BEV assembly and USD 380.5 million for core components.",
  "impact": [
   "Thailand is open to Chinese battery and vehicle investment, with relatively transparent approvals",
   "Cells and packs are now the largest approved segment"
  ],
  "bi": {
   "levelNote": "Thai cell and pack projects can get top-tier incentives",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess Thai cell projects alongside the EV 3.5 cell rule"
   ]
  },
  "milestones": [
   "BOI data: USD 4.59 billion EV-chain approvals"
  ],
  "tracking": {
   "source": "Thailand BOI / government",
   "items": [
    "BOI data: USD 4.59 billion EV-chain approvals"
   ],
   "outlook": "189 EV-chain projects worth USD 4.59 billion approved by 31 Aug 2026; cells and packs USD 2.64 billion"
  },
  "act": {
   "ref": "BOI investment promotion for batteries and the EV chain",
   "statusNote": "189 EV-chain projects worth USD 4.59 billion approved by 31 Aug 2026; cells and packs USD 2.64 billion",
   "basis": "Tax and non-tax incentives under the Investment Promotion Act"
  }
 },
 "th-acfta": {
  "name": "Zero tariff on Chinese EVs into Thailand under ACFTA",
  "short": "ACFTA (Thailand)",
  "tags": [
   "FTA",
   "Zero tariff",
   "Rules of origin"
  ],
  "summary": "Under ACFTA, Chinese-made BEVs that meet the rules of origin (generally at least 40% regional value content) with a Form E certificate enter Thailand duty-free, which underpinned Chinese brands' rapid rise there. Thailand layers EV 3.0/3.5 local production obligations and the coming excise overhaul on top to steer carmakers from imports to local production.",
  "impact": [
   "Tariffs are not the barrier; the constraints come from production obligations and excise",
   "Thai-built EVs exported to other ASEAN countries also get intra-ASEAN zero tariffs"
  ],
  "bi": {
   "levelNote": "Battery imports can also use preferential rates",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "ACFTA fully in place; most goods duty-free"
  ],
  "tracking": {
   "source": "Thailand BOI / government",
   "items": [
    "ACFTA fully in place; most goods duty-free"
   ],
   "outlook": "Chinese-made EVs meeting the rules of origin enter Thailand duty-free"
  },
  "act": {
   "ref": "ASEAN–China Free Trade Agreement (ACFTA)",
   "statusNote": "Chinese-made EVs meeting the rules of origin enter Thailand duty-free",
   "basis": "Regional FTA; Form E certificate of origin"
  }
 },
 "th-pdp": {
  "name": "Thailand draft Power Development Plan (storage targets)",
  "short": "Thailand PDP",
  "tags": [
   "Storage",
   "Power planning",
   "Renewables"
  ],
  "summary": "Thailand's new PDP draft (PDP 2026, covering 2026–2050) went to public consultation on 8 September 2026; its first phase (2026–2037) adds about 50.9 GW, including 14,500 MW of battery storage, up from 10,485 MW/26,010 MWh in the earlier PDP 2024 draft. It still needs National Energy Policy Council and Cabinet approval. Thailand lacks a full standalone storage framework; storage is mainly procured via EGAT tenders or renewable-plus-storage PPAs.",
  "impact": [
   "Approval would bring storage demand of over 10 GW",
   "With weak revenue rules, near-term demand centres on solar-plus-storage PPAs"
  ],
  "bi": {
   "levelNote": "Indirect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "PDP 2026 draft public consultation"
  ],
  "tracking": {
   "source": "Thailand BOI / government",
   "items": [
    "PDP 2026 draft public consultation"
   ],
   "outlook": "PDP 2026 draft consulted in Sep 2026, planning 14.5 GW of battery storage by 2037; not yet finally approved"
  },
  "act": {
   "ref": "Thailand Power Development Plan (PDP 2026) draft",
   "statusNote": "PDP 2026 draft consulted in Sep 2026, planning 14.5 GW of battery storage by 2037; not yet finally approved",
   "basis": "Long-term power plan prepared by EPPO"
  }
 },
 "th-dppa": {
  "name": "Thailand expands Direct PPAs",
  "short": "Thailand Direct PPA",
  "tags": [
   "Direct PPA",
   "Green power",
   "Industrial users"
  ],
  "summary": "On 15 July 2026 Thailand's National Energy Policy Council approved in principle extending Direct PPAs via third-party grid access from data centres to other industries needing clean power. Implementation still depends on regulatory and grid-access rules. For export manufacturers in Thailand, direct green power helps cut product carbon footprints for requirements such as the EU Batteries Regulation.",
  "impact": [
   "Battery and vehicle plants in Thailand can buy green power more easily",
   "Helps meet export requirements such as EU carbon footprint declarations"
  ],
  "bi": {
   "levelNote": "Cuts the carbon footprint of Thai battery production",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "NEPC approves Direct PPA expansion in principle"
  ],
  "tracking": {
   "source": "Thailand BOI / government",
   "items": [
    "NEPC approves Direct PPA expansion in principle"
   ],
   "outlook": "Approved in principle on 15 Jul 2026 to extend beyond data centres; rules pending"
  },
  "act": {
   "ref": "Expanded Direct PPA pilot",
   "statusNote": "Approved in principle on 15 Jul 2026 to extend beyond data centres; rules pending",
   "basis": "National Energy Policy Council resolution, via third-party grid access"
  }
 },
 "us-feoc-45x": {
  "name": "US §45X advanced manufacturing credit: prohibited foreign entity (FEOC) limits",
  "short": "US §45X FEOC limits",
  "tags": [
   "Tax credit",
   "Prohibited foreign entity",
   "Battery components",
   "Material assistance"
  ],
  "summary": "§45X pays a per-unit credit for cells (USD 35/kWh), modules (USD 10/kWh) and electrode active materials (10% of cost) made in the US. The 2025 One Big Beautiful Bill Act bars 'specified foreign entities' (including Chinese state-controlled or listed firms) from claiming from tax year 2026, and also 'foreign-influenced entities' (including firms effectively controlled by a Chinese entity, or licensing technology from one on terms that cede key control). Battery components must also keep prohibited-foreign-entity material costs below a threshold: the material assistance cost ratio must be at least 60% in 2026, rising each year to 85% from 2030 (check the statute for intermediate years). IRS Notice 2026-15 sets out the calculation and interim safe harbours.",
  "impact": [
   "Chinese-owned or controlled US plants can largely no longer claim §45X",
   "Licensing models (such as Chinese firms licensing LFP cell technology to US carmakers) must pass the effective-control test; contract design decides eligibility",
   "Chinese cathode and anode content lowers the cost ratio, squeezing Chinese materials suppliers to US cell plants"
  ],
  "bi": {
   "levelNote": "Decides whether US cell plants receive the USD 35/kWh credit",
   "segments": [
    "Cells",
    "Modules",
    "Electrode materials"
   ],
   "compliance": [
    "Licensing contracts must avoid ceding 'effective control' over supply, technology or operations",
    "Calculate and document the material assistance cost ratio per IRS Notice 2026-15"
   ],
   "access": [
    "Chinese-controlled US plants cannot claim",
    "Components with high Chinese material content cannot claim"
   ],
   "support": [],
   "actions": [
    "Review equity and licensing structures of US partnerships",
    "Track the forthcoming FEOC regulations"
   ]
  },
  "milestones": [
   "One Big Beautiful Bill Act signed, adding prohibited-foreign-entity limits to §45X",
   "Prohibited-entity limits and material-assistance thresholds apply (60% for battery components)",
   "IRS Notice 2026-15: cost-ratio method and safe harbours",
   "Battery component threshold rises to 85%"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "One Big Beautiful Bill Act signed, adding prohibited-foreign-entity limits to §45X",
    "Prohibited-entity limits and material-assistance thresholds apply (60% for battery components)",
    "IRS Notice 2026-15: cost-ratio method and safe harbours"
   ],
   "outlook": "IRS Notice 2026-15 (12 Feb 2026) sets the material-assistance cost ratio method; proposed regulations still pending"
  },
  "act": {
   "ref": "Internal Revenue Code §45X as amended by the One Big Beautiful Bill Act (2025)",
   "statusNote": "IRS Notice 2026-15 (12 Feb 2026) sets the material-assistance cost ratio method; proposed regulations still pending",
   "basis": "Advanced manufacturing production credit; prohibited-foreign-entity limits added by the 4 July 2025 act"
  }
 },
 "us-48e-storage": {
  "name": "US storage investment tax credit (§48E): limits on Chinese supply chains",
  "short": "US §48E storage credit",
  "tags": [
   "Storage",
   "Investment credit",
   "Material assistance"
  ],
  "summary": "The 2025 act removed most wind and solar credits but kept the §48E investment credit for storage (30% base, phasing down after 2033). The price is a supply-chain test: for storage starting construction from 2026, the material assistance cost ratio must be at least 55% in 2026, rising 5 points a year to 75% from 2030, and the owner itself cannot be a prohibited foreign entity. IRS Notice 2026-15 sets out the calculation; proposed regulations are pending.",
  "impact": [
   "US storage projects using Chinese cells and systems will find the 30% credit ever harder to claim",
   "Chinese storage exporters' price edge is offset by the lost credit",
   "Assembly in the US or third countries with non-Chinese cells becomes the norm for US projects"
  ],
  "bi": {
   "levelNote": "Storage cells are the largest share of the cost ratio",
   "segments": [
    "Storage cells"
   ],
   "compliance": [],
   "access": [
    "Chinese cells in US storage projects sharply lower the ratio"
   ],
   "support": [],
   "actions": [
    "Assess supplying the US from non-prohibited-owned capacity outside China"
   ]
  },
  "milestones": [
   "One Big Beautiful Bill Act signed, adding prohibited-entity limits to §48E",
   "Storage starting construction in 2026 must meet a 55% threshold",
   "IRS Notice 2026-15",
   "Storage threshold reaches 75%"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "One Big Beautiful Bill Act signed, adding prohibited-entity limits to §48E",
    "Storage starting construction in 2026 must meet a 55% threshold",
    "IRS Notice 2026-15"
   ],
   "outlook": "Storage starting construction in 2026 needs a 55% cost ratio, rising 5 points a year to 75%"
  },
  "act": {
   "ref": "Internal Revenue Code §48E (clean electricity investment credit, including storage)",
   "statusNote": "Storage starting construction in 2026 needs a 55% cost ratio, rising 5 points a year to 75%",
   "basis": "Storage ITC kept until it phases down after 2033, with prohibited-entity and material-assistance rules added"
  }
 },
 "us-30d-end": {
  "name": "US EV purchase tax credit (§30D) terminated",
  "short": "US §30D credit ended",
  "tags": [
   "Purchase incentive",
   "EV demand"
  ],
  "summary": "§30D gave up to USD 7,500 for new EVs assembled in North America that met critical-mineral and battery-component rules, excluding vehicles with components or minerals from 'foreign entities of concern'. The 2025 act ended it early: vehicles acquired after 30 September 2025 no longer qualify. The used-EV (§25E) and commercial (§45W) credits ended on the same date.",
  "impact": [
   "US EV demand growth slows, and carmakers slow battery sourcing and plant investment",
   "The FEOC exclusion ended with §30D, but §45X limits remain"
  ],
  "bi": {
   "levelNote": "US EV battery demand expectations fall",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Lower North American EV battery demand forecasts"
   ]
  },
  "milestones": [
   "One Big Beautiful Bill Act ends §30D early",
   "Last acquisition date"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "One Big Beautiful Bill Act ends §30D early",
    "Last acquisition date"
   ],
   "outlook": "No credit for vehicles acquired after 30 Sep 2025"
  },
  "act": {
   "ref": "Internal Revenue Code §30D (terminated)",
   "statusNote": "No credit for vehicles acquired after 30 Sep 2025",
   "basis": "Clean vehicle purchase credit"
  }
 },
 "us-301-china": {
  "name": "US Section 301 tariffs on China: EVs, batteries, graphite and critical minerals",
  "short": "US Section 301 on China",
  "tags": [
   "Tariffs",
   "EVs",
   "Lithium-ion batteries",
   "Graphite"
  ],
  "summary": "After the 2024 four-year review, Section 301 rates on China are: EVs 100% (from 2024), EV lithium-ion batteries 25% (from 2024), battery parts 25% (from 2024), non-EV lithium-ion batteries including storage raised from 7.5% to 25% (from 1 January 2026), natural graphite and permanent magnets 25% (from 2026), and other critical minerals 25% (from 2024). These stack on earlier 301 duties and other measures; since July 2026 a 12.5% forced-labour Section 301 duty also applies (see 'US new Section 301 actions'). The second four-year review opened on 6 May 2026 (Federal Register 2026-08806), and on 7 October the 2018 actions were continued (2026-20510).",
  "impact": [
   "Chinese storage batteries face markedly higher US costs from 2026",
   "Chinese EVs are effectively shut out of the US",
   "Graphite and critical-mineral duties raise US cell plants' cost of Chinese inputs"
  ],
  "bi": {
   "levelNote": "Much higher duties on cells and battery parts shipped to the US",
   "segments": [
    "Cells",
    "Packs",
    "Storage systems"
   ],
   "compliance": [],
   "access": [
    "25% on storage batteries from 2026, plus other duties"
   ],
   "support": [],
   "actions": [
    "Model total US duty burden",
    "Assess third-country capacity in Southeast Asia or Mexico, minding origin and anti-circumvention"
   ]
  },
  "milestones": [
   "USTR finalises the four-year review",
   "100% on EVs and 25% on EV batteries take effect",
   "Non-EV lithium-ion batteries, natural graphite and magnets rise to 25%",
   "Second four-year review opens",
   "2018 China Section 301 actions continued"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "USTR finalises the four-year review",
    "100% on EVs and 25% on EV batteries take effect",
    "Non-EV lithium-ion batteries, natural graphite and magnets rise to 25%",
    "Second four-year review opens",
    "2018 China Section 301 actions continued"
   ],
   "outlook": "Non-EV lithium-ion batteries and natural graphite rose to 25% on 1 Jan 2026; the second four-year review opened on 6 May 2026, and the 2018 actions were continued on 7 Oct 2026"
  },
  "act": {
   "ref": "Section 301 tariffs on China (since 2018, raised in the 2024 four-year review)",
   "statusNote": "Non-EV lithium-ion batteries and natural graphite rose to 25% on 1 Jan 2026; the second four-year review opened on 6 May 2026, and the 2018 actions were continued on 7 Oct 2026",
   "basis": "USTR Section 301 action on China"
  }
 },
 "us-301-global": {
  "name": "US new Section 301 actions: forced labour and 'structural excess capacity'",
  "short": "US new Section 301 actions",
  "tags": [
   "Tariffs",
   "Excess capacity",
   "Forced labour",
   "IEEPA"
  ],
  "summary": "On 20 February 2026 the US Supreme Court ruled that IEEPA does not authorise tariffs, voiding the 'reciprocal' and fentanyl duties. The administration imposed a temporary Section 122 import surcharge (from 24 February 2026, expiring after 150 days in July) and opened two sets of Section 301 investigations. The forced-labour cases on 60 economies led to duties of 10% or 12.5% from 24 July 2026, with China at 12.5%. The 'structural excess capacity' cases on 14 economies produced a proposed action on China on 3 December 2026: up to 20% on most Chinese goods (net of the forced-labour duty), up to 10% on Annex A goods, Annex B exempt, and up to 40% if engagement with China is judged inadequate. The new rates stack on existing China Section 301 duties (announced by USTR on 25 November, Federal Register 2026-24549 on 3 December); comments are due 5 January 2027 and hearings start on 25 January. A determination on Mexico followed on 11 December.",
  "impact": [
   "Chinese batteries and storage could face another 12.5%–40% on top of existing Section 301 duties",
   "Mexico, Vietnam, Thailand and other third countries are also under excess-capacity investigation, narrowing third-country routes",
   "The January 2027 hearings and final decision are the key milestones"
  ],
  "bi": {
   "levelNote": "Up to another 40% could stack on Chinese battery products",
   "segments": [
    "Cells",
    "Storage systems"
   ],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Decide by 5 Jan 2027 whether to comment via associations or customers",
    "Model US export costs under each rate scenario"
   ]
  },
  "milestones": [
   "Supreme Court rules IEEPA does not authorise tariffs",
   "Section 122 temporary import surcharge takes effect",
   "Forced-labour Section 301 duties take effect (China 12.5%)",
   "Proposed excess-capacity action on China published",
   "Deadline for comments and hearing requests",
   "Excess-capacity Section 301 hearings begin"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "Supreme Court rules IEEPA does not authorise tariffs",
    "Section 122 temporary import surcharge takes effect",
    "Forced-labour Section 301 duties take effect (China 12.5%)",
    "Proposed excess-capacity action on China published"
   ],
   "outlook": "Proposed excess-capacity duty on China up to 20% (alternative up to 40%), stacking on existing China Section 301 duties; comments and hearing requests due 5 Jan 2027, hearings from 25 Jan 2027"
  },
  "act": {
   "ref": "Forced-labour Section 301 duties (from 24 Jul 2026) and excess-capacity Section 301 investigations (proposed action, 3 Dec 2026)",
   "statusNote": "Proposed excess-capacity duty on China up to 20% (alternative up to 40%), stacking on existing China Section 301 duties; comments and hearing requests due 5 Jan 2027, hearings from 25 Jan 2027",
   "basis": "After the Supreme Court ruled on 20 Feb 2026 that IEEPA does not authorise tariffs, the US moved to Section 122 and Section 301"
  }
 },
 "us-232-battery": {
  "name": "US Section 232 national security investigation of imported batteries and storage",
  "short": "US battery Section 232 probe",
  "tags": [
   "Section 232",
   "Tariffs",
   "Energy storage",
   "Inverters"
  ],
  "summary": "The US Commerce Department is investigating under Section 232 of the Trade Expansion Act of 1962 whether imports of batteries and their derivatives threaten national security. It was initiated on 3 November 2026, announced on 11 December and published in the Federal Register for comment on 16 December. The scope covers the whole battery chain: materials such as cathodes, anodes and electrolytes, cells and finished batteries, energy storage systems, and grid equipment such as inverters, power conversion systems and battery management systems, for grid, EV and defence uses. The findings could lead to tariffs, quotas or other import restrictions; no new duty has been imposed yet. Section 232 measures usually apply regardless of origin, unlike the China-only Section 301 duties.",
  "impact": [
   "Any measures would stack on existing China Section 301 duties (25% on lithium-ion batteries since 2026) and the newly proposed Section 301 action",
   "Section 232 measures usually cover all origins, so production in South-East Asia or Mexico for export to the US could also be affected",
   "Inverters, power conversion systems and battery management systems are in scope, so whole storage systems are covered",
   "Written comments close on 6 Jan 2027, the only formal window for companies and associations"
  ],
  "bi": {
   "levelNote": "Covers cells, materials and storage systems; tariffs or quotas could apply to all origins",
   "segments": [
    "Cells",
    "Cathode and anode materials",
    "Storage systems"
   ],
   "compliance": [],
   "access": [
    "Tariffs or quotas would raise costs and cap volumes of batteries and storage exported to the US"
   ],
   "support": [],
   "actions": [
    "Decide by 6 Jan 2027 whether to comment via US customers, subsidiaries or associations",
    "Model US export costs under tariff and quota scenarios",
    "Assess US assembly or sourcing options"
   ]
  },
  "milestones": [
   "Commerce initiates the Section 232 investigation",
   "Federal Register notice and request for comments",
   "Deadline for written comments",
   "Statutory latest date for Commerce's report to the President (270 days after initiation)"
  ],
  "tracking": {
   "source": "Federal Register / Bureau of Industry and Security",
   "items": [
    "Commerce initiates a Section 232 investigation of imported batteries and their derivatives",
    "Investigation announced",
    "Federal Register notice requesting comments (due 6 Jan 2027)"
   ],
   "outlook": "Watch for Commerce's report and the President's decision; recent Section 232 cases often finished before the 270-day limit"
  },
  "act": {
   "ref": "Section 232 national security investigation: imports of batteries and their derivatives (Federal Register 2026-25552, docket BIS-2026-0199)",
   "statusNote": "Initiated 3 Nov 2026, announced 11 Dec, published for comment 16 Dec; written comments due 6 Jan 2027; Commerce must report to the President by 31 Jul 2027 at the latest and may recommend tariffs or quotas",
   "basis": "Section 232 of the Trade Expansion Act of 1962 (national security)"
  }
 },
 "us-icts-cv": {
  "name": "US connected vehicles rule: ban on Chinese and Russian connectivity and automated-driving software and hardware",
  "short": "US connected vehicles ban",
  "tags": [
   "Connected vehicles",
   "Data security",
   "Automated driving"
  ],
  "summary": "The final rule of 16 January 2025 bars importing and selling connected passenger vehicles with vehicle connectivity system (VCS) or automated driving system (ADS) software linked to China or Russia from model year 2027, and VCS hardware from model year 2030 (1 January 2029 for parts without a model year). Manufacturers controlled by China or Russia may not sell connected vehicles with VCS or ADS in the US from model year 2027. It covers passenger vehicles under 10,001 lb; BIS plans a separate rule for commercial vehicles.",
  "impact": [
   "Chinese carmakers effectively cannot sell connected vehicles in the US",
   "Chinese connectivity modules and software in US vehicles must be replaced before model year 2027",
   "Battery management systems are outside the definitions, but parts with remote communication need case-by-case review"
  ],
  "bi": {
   "levelNote": "Batteries are out of scope; BMS parts with communication functions need review",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check whether US-bound battery products contain telematics modules"
   ]
  },
  "milestones": [
   "BIS publishes the connected vehicles final rule",
   "Rule takes effect",
   "Model-year 2027 software ban begins to apply (expected)",
   "Hardware ban applies to parts without a model year",
   "Model-year 2030 hardware ban applies (expected)"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "BIS publishes the connected vehicles final rule",
    "Rule takes effect",
    "Model-year 2027 software ban begins to apply (expected)"
   ],
   "outlook": "Software ban from model year 2027, hardware from model year 2030; commercial-vehicle rule not yet issued"
  },
  "act": {
   "ref": "BIS connected vehicles rule (15 CFR part 791, subpart D)",
   "statusNote": "Software ban from model year 2027, hardware from model year 2030; commercial-vehicle rule not yet issued",
   "basis": "Securing the ICTS supply chain"
  }
 },
 "us-uflpa": {
  "name": "US Uyghur Forced Labor Prevention Act (UFLPA) and battery supply chains",
  "short": "US UFLPA",
  "tags": [
   "Forced labour",
   "Import detention",
   "Supply-chain tracing"
  ],
  "summary": "Since 21 June 2022 UFLPA presumes that goods made wholly or partly in Xinjiang, or by listed entities, use forced labour; CBP can detain them and importers must rebut with 'clear and convincing evidence'. The list grew by 37 entities in January 2026 (to 144), by 43 on 3 August (to 187), including producers of battery aluminium foil and lithium salts, and by three more in October. DHS lists lithium as a high-priority enforcement sector.",
  "impact": [
   "Battery and storage exports need proof that lithium, aluminium and graphite are not from Xinjiang or listed entities",
   "A listed upstream supplier can block an entire chain's US exports",
   "The EU Forced Labour Regulation applies from December 2027, so compliance systems can be shared"
  ],
  "bi": {
   "levelNote": "Raw-material traceability decides US market access",
   "segments": [
    "Cells",
    "Materials"
   ],
   "compliance": [
    "Trace origin of lithium, aluminium foil, graphite and copper foil"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Screen suppliers against the UFLPA list regularly"
   ]
  },
  "milestones": [
   "UFLPA takes effect",
   "37 entities added (144 in total)",
   "43 entities added (187 in total), including lithium-salt and battery-foil producers",
   "Three more entities added"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "UFLPA takes effect",
    "37 entities added (144 in total)",
    "43 entities added (187 in total), including lithium-salt and battery-foil producers",
    "Three more entities added"
   ],
   "outlook": "List expanded three times in 2026, with lithium and aluminium among high-priority sectors"
  },
  "act": {
   "ref": "Uyghur Forced Labor Prevention Act (UFLPA) and Entity List",
   "statusNote": "List expanded three times in 2026, with lithium and aluminium among high-priority sectors",
   "basis": "Rebuttable presumption that Xinjiang-linked goods use forced labour; imports barred"
  }
 },
 "us-bps-eo": {
  "name": "US bulk-power system executive order: limits on Chinese storage and inverters",
  "short": "US grid equipment EO",
  "tags": [
   "Storage",
   "Inverters",
   "Grid security"
  ],
  "summary": "Executive Order 14421, signed on 26 August 2026, declares a national emergency over bulk-power equipment and bars acquiring, importing, transferring or installing such equipment designed, made or supplied by 'Covered Foreign Entities' (countries under US arms embargo or sanctions, including China) where DOE finds undue risk. The scope expressly includes battery energy storage systems and grid-connected inverters, alongside transformers and control systems; DOE may also require isolating, monitoring, disconnecting or replacing equipment installed before the order, and may set up a pre-qualified vendor list. DOE's implementing rules are due by 24 December; DOE published a request for information on 9 September (FR 2026-18370), and no final rule had appeared as of 18 December.",
  "impact": [
   "Chinese storage systems and inverters may be barred from US grid projects outright",
   "Installed Chinese storage may need monitoring or replacement",
   "DOE's rules and pre-qualified list will decide the real scope"
  ],
  "bi": {
   "levelNote": "Storage cells are affected through systems",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Track whether DOE rules reach cell level"
   ]
  },
  "milestones": [
   "Executive Order 14421 signed",
   "Order published in the Federal Register (91 FR 55995)",
   "Deadline for DOE implementing rules",
   "DOE publishes request for information (RIN 1901-AB79)"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "Executive Order 14421 signed",
    "Order published in the Federal Register (91 FR 55995)",
    "DOE publishes request for information (RIN 1901-AB79)"
   ],
   "outlook": "DOE issued a request for information on 9 Sep 2026 (RIN 1901-AB79); no final implementing rule seen as of 18 Dec, statutory deadline 24 Dec 2026"
  },
  "act": {
   "ref": "Executive Order 14421: Declaring a National Emergency to Secure the United States Bulk-Power System",
   "statusNote": "DOE issued a request for information on 9 Sep 2026 (RIN 1901-AB79); no final implementing rule seen as of 18 Dec, statutory deadline 24 Dec 2026",
   "basis": "Under IEEPA, authorises DOE to bar or condition grid-equipment transactions involving 'Covered Foreign Entities'"
  }
 },
 "us-ndaa-battery": {
  "name": "US Defense Department ban on batteries from six Chinese companies",
  "short": "US DoD battery procurement ban",
  "tags": [
   "Government procurement",
   "Defense",
   "Named companies"
  ],
  "summary": "Section 154 of the FY2024 NDAA bars the Defense Department from using funds to buy batteries made by CATL, BYD, Envision, EVE, Gotion or Hithium, or their affiliates, from 1 October 2027. It was the first US statute to name Chinese battery makers. CATL was also added to DoD's 1260H list of 'Chinese military companies' in January 2025.",
  "impact": [
   "Named firms lose the US defense and related procurement market",
   "Partners and customers may scale back ties with named firms for reputational and compliance reasons"
  ],
  "bi": {
   "levelNote": "Named firms are directly affected",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess knock-on effects with customers in other markets"
   ]
  },
  "milestones": [
   "FY2024 NDAA signed",
   "DoD battery procurement ban applies"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "FY2024 NDAA signed"
   ],
   "outlook": "From 1 Oct 2027 DoD may not buy batteries from CATL, BYD, Envision, EVE, Gotion or Hithium"
  },
  "act": {
   "ref": "FY2024 National Defense Authorization Act, Section 154",
   "statusNote": "From 1 Oct 2027 DoD may not buy batteries from CATL, BYD, Envision, EVE, Gotion or Hithium",
   "basis": "Defense procurement restriction"
  }
 },
 "us-epa-ghg": {
  "name": "US repeal of motor vehicle greenhouse gas standards",
  "short": "US vehicle GHG standards repealed",
  "tags": [
   "Emission standards",
   "EV demand"
  ],
  "summary": "On 18 February 2026 EPA published a final rule rescinding the 2009 greenhouse-gas endangerment finding and repealing all GHG standards for light-, medium- and heavy-duty vehicles and engines. The federal regulatory pressure on carmakers to raise EV shares is gone; California's zero-emission vehicle rules had already been overturned by Congress in 2025 under the Congressional Review Act.",
  "impact": [
   "US EV uptake now depends on the market rather than regulation",
   "North American EV battery demand expectations fall further, leaving storage as the main growth driver"
  ],
  "bi": {
   "levelNote": "North American EV battery demand falls",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Tilt North American capacity plans towards storage"
   ]
  },
  "milestones": [
   "EPA publishes the rescission rule"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "EPA publishes the rescission rule"
   ],
   "outlook": "Published 18 Feb 2026, repealing all GHG standards for light, medium and heavy vehicles; litigation expected"
  },
  "act": {
   "ref": "EPA rescission of the endangerment finding and motor vehicle GHG standards",
   "statusNote": "Published 18 Feb 2026, repealing all GHG standards for light, medium and heavy vehicles; litigation expected",
   "basis": "Clean Air Act section 202(a)(1)"
  }
 },
 "us-states-storage": {
  "name": "US state energy storage targets and procurement",
  "short": "US state storage policy",
  "tags": [
   "Storage",
   "State policy",
   "Procurement targets"
  ],
  "summary": "As federal credits tighten, state policy remains the main driver of US storage demand. California set the first procurement target in 2010 and now has over 21 GW installed; New York's PSC raised its target to 6 GW by 2030 in 2024; Illinois' Clean and Reliable Grid Affordability Act of January 2026 requires 3 GW of utility-scale storage by 2030; Virginia raised its 2040 short-duration target to about 16.8 GW in 2026. Texas has no target but its wholesale market makes it the fastest-growing state. Thirteen states have procurement targets.",
  "impact": [
   "State targets underpin storage demand, but federal FEOC rules and the grid EO decide whether Chinese products can take part",
   "Some state utility procurements may cite the DoD named list or grid EO to exclude Chinese suppliers"
  ],
  "bi": {
   "levelNote": "US storage cell demand comes mainly from state targets",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Join state procurements with compliant supply chains"
   ]
  },
  "milestones": [
   "New York raises its 2030 target to 6 GW",
   "Illinois enacts the Clean and Reliable Grid Affordability Act (3 GW storage)",
   "Target year for New York's 6 GW and Illinois' 3 GW"
  ],
  "tracking": {
   "source": "Federal Register / White House / USTR",
   "items": [
    "New York raises its 2030 target to 6 GW",
    "Illinois enacts the Clean and Reliable Grid Affordability Act (3 GW storage)"
   ],
   "outlook": "13 states have storage procurement targets; Illinois and Virginia set or raised targets in 2026"
  },
  "act": {
   "ref": "State storage procurement targets and market mechanisms",
   "statusNote": "13 states have storage procurement targets; Illinois and Virginia set or raised targets in 2026",
   "basis": "State legislation and utility commission orders"
  }
 },
 "tr-ev-duty": {
  "name": "Türkiye's additional duty and import licensing on Chinese EVs",
  "short": "Türkiye duty on Chinese EVs",
  "tags": [
   "Tariffs",
   "EVs",
   "WTO dispute"
  ],
  "summary": "Since 2024 Türkiye has added a 40% duty on Chinese-made EVs on top of the 10% standard tariff, and attached import-licence conditions such as an after-sales service network; for combustion and hybrid cars the extra duty rose from 40% to 50% in January 2025. In September 2025 the extra duty was reportedly recast to cover cars from outside the EU and FTA partners, at 30% of customs value or at least USD 8,500 per vehicle (to be verified). China took the case to the WTO (DS629); the panel report of 28 July 2026 found the duty exceeded Türkiye's bound rates and the licensing discriminated against Chinese cars. On 14 September 2026 the parties agreed a timeline for adopting the report; whether it has been adopted or appealed is unconfirmed.",
  "impact": [
   "Chinese EV brands lost much of their price edge in Türkiye, and sales fell sharply in 2025–2026",
   "Once the WTO report is adopted Türkiye must bring its measures into line, which could lower duties",
   "Türkiye uses 'investment for exemption' to steer Chinese carmakers into local plants"
  ],
  "bi": {
   "levelNote": "Indirect effect on Chinese EV battery demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "40% additional duty on Chinese-made vehicles applies (reported)",
   "Extra duty on combustion and hybrid cars rises to 50%",
   "WTO panel finds the measures inconsistent (DS629)",
   "China and Türkiye agree a timeline for adopting the panel report (WTO)"
  ],
  "tracking": {
   "source": "Turkish Official Gazette / Ministry of Trade",
   "items": [
    "40% additional duty on Chinese-made vehicles applies (reported)",
    "Extra duty on combustion and hybrid cars rises to 50%",
    "WTO panel finds the measures inconsistent (DS629)",
    "China and Türkiye agree a timeline for adopting the panel report (WTO)"
   ],
   "outlook": "WTO panel report of 28 Jul 2026 found the measures inconsistent; on 14 Sep 2026 the parties agreed a timeline for adoption, and whether it has been adopted or appealed is unconfirmed"
  },
  "act": {
   "ref": "Additional duty and import-licensing rules on Chinese-made EVs",
   "statusNote": "WTO panel report of 28 Jul 2026 found the measures inconsistent; on 14 Sep 2026 the parties agreed a timeline for adoption, and whether it has been adopted or appealed is unconfirmed",
   "basis": "Presidential tariff decisions; WTO dispute DS629"
  }
 },
 "tr-invest-exempt": {
  "name": "Türkiye's investment-for-exemption deals: the BYD Manisa case",
  "short": "Türkiye investment exemption",
  "tags": [
   "Local production",
   "Investment incentive",
   "Duty exemption"
  ],
  "summary": "In July 2024 BYD agreed to invest about USD 1 billion in a 150,000-unit plant in Manisa, in exchange for exemption from the additional duty and related import levies. In 2026 BYD put the project on hold to prioritise its Szeged plant in Hungary; Türkiye reportedly suspended the exemptions from early 2026 and warned that benefits must be repaid if the investment is not made. The case shows that investment-for-exemption commitments are enforced.",
  "impact": [
   "Duty exemptions tied to investment pledges must be honoured on time or clawed back",
   "Other Chinese carmakers weighing Turkish plants can use BYD's terms to gauge risk"
  ],
  "bi": {
   "levelNote": "Local battery demand depends on vehicle plants going ahead",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "BYD signs the Manisa plant investment agreement",
   "Exemptions for BYD reportedly suspended",
   "BYD says the Turkish plant is on hold, prioritising Hungary"
  ],
  "tracking": {
   "source": "Turkish Official Gazette / Ministry of Trade",
   "items": [
    "BYD signs the Manisa plant investment agreement",
    "Exemptions for BYD reportedly suspended",
    "BYD says the Turkish plant is on hold, prioritising Hungary"
   ],
   "outlook": "Exemptions for BYD suspended from early 2026 as the plant stalled, with a repayment warning"
  },
  "act": {
   "ref": "Investment incentive certificate and duty exemption (BYD Manisa project)",
   "statusNote": "Exemptions for BYD suspended from early 2026 as the plant stalled, with a repayment warning",
   "basis": "Duty exemption in exchange for investment"
  }
 },
 "br-ev-tariff": {
  "name": "Brazil's phased EV import duty and kit quotas",
  "short": "Brazil EV import duty",
  "tags": [
   "Tariffs",
   "Local assembly",
   "CKD/SKD"
  ],
  "summary": "Brazil reinstated EV import duties from January 2024, raising the BEV rate from 10% each year until built-up vehicles reached the 35% ceiling on 1 July 2026, with hybrids rising in step. To favour local assembly, CKD kits stay at 14% until end-2026 and rise to 35% from January 2027. On 23 June 2026 Gecex granted another six-month, USD 463 million duty-free quota for CKD/SKD kits from 1 July, mainly benefiting BYD's Camaçari plant; the carmakers' association Anfavea said it would go to court.",
  "impact": [
   "Built-up EVs now pay 35%, making local assembly the norm",
   "Kit duty also rises to 35% from 2027, so parts localisation must speed up",
   "Quota policy keeps shifting; watch whether it is renewed for 2027"
  ],
  "bi": {
   "levelNote": "Local assembly creates demand for pack assembly in Brazil",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess pack assembly in Brazil"
   ]
  },
  "milestones": [
   "EV import duty reinstated (10% for BEVs)",
   "Gecex renews USD 463m duty-free kit quota (July–December)",
   "Built-up vehicle duty reaches 35%",
   "CKD kit duty rises to 35%"
  ],
  "tracking": {
   "source": "Gecex / MDIC (Brazil)",
   "items": [
    "EV import duty reinstated (10% for BEVs)",
    "Gecex renews USD 463m duty-free kit quota (July–December)",
    "Built-up vehicle duty reaches 35%"
   ],
   "outlook": "Built-up vehicles 35% since July 2026; CKD kits 14% to end-2026 then 35% from January 2027; duty-free kit quota extended to end-2026"
  },
  "act": {
   "ref": "Gecex resolutions phasing import duties back on electric and hybrid vehicles",
   "statusNote": "Built-up vehicles 35% since July 2026; CKD kits 14% to end-2026 then 35% from January 2027; duty-free kit quota extended to end-2026",
   "basis": "Rising yearly since 2024 to encourage local assembly"
  }
 },
 "br-mover": {
  "name": "Brazil's Mover programme: auto R&D incentives and 'green IPI'",
  "short": "Brazil Mover programme",
  "tags": [
   "R&D incentive",
   "Efficiency",
   "IPI tax"
  ],
  "summary": "Law 14.902/2024, in force since 27 June 2024, created Mover to replace Rota 2030: qualifying carmakers earn financial credits for R&D and production in Brazil, totalling about BRL 19.3bn in 2024–2028 (BRL 3.9bn cap in 2026). The IPI tax varies by efficiency, emissions and recyclability ('green IPI'), and new vehicles face mandatory efficiency, CO2 and safety requirements.",
  "impact": [
   "Carmakers producing and doing R&D in Brazil earn credits that importers cannot",
   "EVs and efficient models pay lower IPI"
  ],
  "bi": {
   "levelNote": "Indirect pull for local battery supply",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Law 14.902/2024 in force",
   "Current incentive period ends"
  ],
  "tracking": {
   "source": "Gecex / MDIC (Brazil)",
   "items": [
    "Law 14.902/2024 in force"
   ],
   "outlook": "About BRL 19.3bn in incentives for 2024–2028, capped at BRL 3.9bn in 2026"
  },
  "act": {
   "ref": "Law 14.902/2024 (Green Mobility and Innovation Programme, Mover)",
   "statusNote": "About BRL 19.3bn in incentives for 2024–2028, capped at BRL 3.9bn in 2026",
   "basis": "Auto industry policy: R&D and production incentives, IPI rates by efficiency"
  }
 },
 "mx-tariff-2026": {
  "name": "Mexico's higher tariffs on China and other non-FTA partners (50% on cars)",
  "short": "Mexico 2026 tariff increase",
  "tags": [
   "Tariffs",
   "Vehicles",
   "Parts"
  ],
  "summary": "Mexico's Senate passed a tariff amendment on 10 December 2025 covering 1,463 lines; from 1 January 2026 light vehicles from non-FTA countries, including China, pay 50%, with auto parts at 5–50% depending on the line and steep increases on steel and textiles too. A decree of 13 October 2026 (in force 14 October) exempts assembly parts under heading 9803.00.01 from the 10% duty for five years for 11 established carmakers; newcomers do not qualify. Mexico had been one of the fastest-growing overseas markets for Chinese car brands. The US is also running an excess-capacity Section 301 case on Mexico and, in the USMCA review, seeks to strip preferences from goods with Chinese core content.",
  "impact": [
   "Chinese vehicle exports to Mexico cost much more",
   "Assembling in Mexico for the US is squeezed by both Mexican duties and US origin scrutiny"
  ],
  "bi": {
   "levelNote": "Higher duties on batteries and parts",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check new rates for battery and storage tariff lines"
   ]
  },
  "milestones": [
   "Senate passes the tariff amendment",
   "New tariffs apply (50% on light vehicles)",
   "US finds Mexico's 'structural excess capacity' actionable (Section 301)",
   "Five-year exemption from the 10% duty on assembly parts for 11 established carmakers"
  ],
  "tracking": {
   "source": "Diario Oficial / Secretaría de Economía",
   "items": [
    "Senate passes the tariff amendment",
    "New tariffs apply (50% on light vehicles)",
    "US finds Mexico's 'structural excess capacity' actionable (Section 301)",
    "Five-year exemption from the 10% duty on assembly parts for 11 established carmakers"
   ],
   "outlook": "Light vehicles 50%; parts 5–50% depending on the line; from 14 Oct 2026, assembly parts under heading 9803.00.01 for 11 established carmakers are exempt from the 10% duty for five years"
  },
  "act": {
   "ref": "Amendment to the General Import and Export Tax Law (1,463 tariff lines, from 1 Jan 2026)",
   "statusNote": "Light vehicles 50%; parts 5–50% depending on the line; from 14 Oct 2026, assembly parts under heading 9803.00.01 for 11 established carmakers are exempt from the 10% duty for five years",
   "basis": "Higher duties on countries without a trade agreement, including China"
  }
 },
 "mx-usmca": {
  "name": "USMCA auto rules of origin and the 2026 review",
  "short": "USMCA rules of origin",
  "tags": [
   "Rules of origin",
   "North America",
   "EV batteries"
  ],
  "summary": "USMCA requires 75% regional value content for cars, originating core parts including engines, transmissions and advanced batteries, 40–45% of value from workers earning at least USD 16 an hour, and 70% North American steel and aluminium purchases. The joint review began on 1 July 2026; the US is pressing to remove preferences from finished goods built on Chinese core parts, and auto rules of origin are a central issue. The review did not agree a 16-year extension, so the agreement moves to annual reviews; as of December 2026 the rules of origin are unchanged and the US proposal to exclude Chinese content was not adopted.",
  "impact": [
   "Packs assembled in Mexico with Chinese cells struggle to meet advanced-battery origin rules",
   "The review may tighten limits on Chinese parts further"
  ],
  "bi": {
   "levelNote": "Advanced batteries must originate in North America for preferences",
   "segments": [],
   "compliance": [],
   "access": [
    "Chinese cells' share in North American supply chains is limited"
   ],
   "support": [],
   "actions": [
    "Track review changes to battery origin rules"
   ]
  },
  "milestones": [
   "USMCA enters into force",
   "Joint review begins",
   "USITC rules-of-origin report due"
  ],
  "tracking": {
   "source": "Diario Oficial / Secretaría de Economía",
   "items": [
    "USMCA enters into force",
    "Joint review begins"
   ],
   "outlook": "The July 2026 joint review did not agree a 16-year extension, so annual reviews follow; auto rules of origin unchanged as of December 2026 (75% RVC), and the US proposal to exclude Chinese content was not adopted"
  },
  "act": {
   "ref": "USMCA automotive rules of origin and the 2026 joint review",
   "statusNote": "The July 2026 joint review did not agree a 16-year extension, so annual reviews follow; auto rules of origin unchanged as of December 2026 (75% RVC), and the US proposal to exclude Chinese content was not adopted",
   "basis": "75% regional value content, originating core parts (including advanced batteries), 40–45% labour value content"
  }
 },
 "ca-ev-quota": {
  "name": "Canada on Chinese EVs: 100% surtax replaced by a quota",
  "short": "Canada Chinese EV quota",
  "tags": [
   "Tariff quota",
   "EVs",
   "China–Canada"
  ],
  "summary": "Canada imposed a 100% surtax on Chinese-made EVs from 1 October 2024. In January 2026 the two countries agreed that Canada would replace the surtax with a quota while China cut duties on Canadian canola. SOR/2026-32, in force on 1 March 2026, lifted the 100% surtax for in-quota vehicles and added Chinese EVs to the Import Control List: in the first quota year (March 2026 to February 2027) 49,000 vehicles enter at the 6.1% MFN rate in two six-month periods, rising to 70,000 over five years with half reserved for vehicles under CAD 35,000; over-quota imports still pay the 100% surtax. Global Affairs Canada consulted on quota allocation in April 2026.",
  "impact": [
   "Chinese EVs can re-enter Canada, but volumes are capped",
   "Allocation rules decide each brand's share",
   "USTR criticised the deal, which may colour the USMCA review"
  ],
  "bi": {
   "levelNote": "Indirect lift for EV battery exports",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "100% surtax on Chinese EVs applies",
   "China and Canada announce the EV and canola arrangement",
   "SOR/2026-32 in force; quota replaces surtax",
   "End of first quota year"
  ],
  "tracking": {
   "source": "Canada Gazette / Global Affairs Canada",
   "items": [
    "100% surtax on Chinese EVs applies",
    "China and Canada announce the EV and canola arrangement",
    "SOR/2026-32 in force; quota replaces surtax"
   ],
   "outlook": "From 1 Mar 2026 in-quota imports pay 6.1%: 49,000 vehicles in year one, rising to 70,000 over five years, half reserved for vehicles under CAD 35,000; over-quota imports still pay the 100% surtax"
  },
  "act": {
   "ref": "Order Amending the Import Control List (2026-1), SOR/2026-32, and amendment of the China Surtax Order (2024)",
   "statusNote": "From 1 Mar 2026 in-quota imports pay 6.1%: 49,000 vehicles in year one, rising to 70,000 over five years, half reserved for vehicles under CAD 35,000; over-quota imports still pay the 100% surtax",
   "basis": "China–Canada EV and canola arrangement of January 2026"
  }
 },
 "ca-evas": {
  "name": "Canada drops its EV sales mandate for technology-neutral emission standards",
  "short": "Canada EV mandate change",
  "tags": [
   "Zero-emission vehicles",
   "Emission standards"
  ],
  "summary": "Canada's EVAS required 20% of new light vehicles to be zero-emission in model year 2026. The government paused the 2026 target in September 2025; its February 2026 auto strategy proposed technology-neutral GHG standards instead, and draft amendments repealing EVAS were published on 15 August 2026, with long-run goals of about 75% EV sales by 2035 and 90% by 2040.",
  "impact": [
   "Near-term pressure for EV sales eases",
   "Long-run goals remain, so battery demand slows rather than disappears"
  ],
  "bi": {
   "levelNote": "Canadian EV battery demand expectations slow",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "2026 ZEV target paused",
   "Draft amendments repealing EVAS published"
  ],
  "tracking": {
   "source": "Canada Gazette / Global Affairs Canada",
   "items": [
    "2026 ZEV target paused",
    "Draft amendments repealing EVAS published"
   ],
   "outlook": "Draft amendments published 15 Aug 2026 repeal EVAS in favour of technology-neutral standards (about 75% EVs by 2035, 90% by 2040)"
  },
  "act": {
   "ref": "Proposed repeal of the Electric Vehicle Availability Standard (EVAS) and new emission standards",
   "statusNote": "Draft amendments published 15 Aug 2026 repeal EVAS in favour of technology-neutral standards (about 75% EVs by 2035, 90% by 2040)",
   "basis": "Amendments to the Passenger Automobile and Light Truck GHG Emission Regulations"
  }
 },
 "ca-ica-minerals": {
  "name": "Canada's limits on state-owned investment in critical minerals",
  "short": "Canada critical minerals review",
  "tags": [
   "FDI screening",
   "Critical minerals",
   "Lithium"
  ],
  "summary": "Canada's policy of 28 October 2022 says acquisitions and investments by foreign state-owned or state-influenced investors in Canadian critical minerals, including lithium, nickel, cobalt and graphite, will be approved only 'on an exceptional basis', with national security review applying to deals of any size. In November 2022 the government ordered three Chinese firms to divest stakes in Canadian lithium companies.",
  "impact": [
   "Chinese firms can hardly invest in Canadian lithium, nickel and other critical minerals",
   "Offtake deals used instead of equity may also be scrutinised"
  ],
  "bi": {
   "levelNote": "Indirect effect on battery raw-material sourcing",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Critical minerals SOE investment policy issued",
   "Three Chinese firms ordered to divest lithium stakes"
  ],
  "tracking": {
   "source": "Canada Gazette / Global Affairs Canada",
   "items": [
    "Critical minerals SOE investment policy issued",
    "Three Chinese firms ordered to divest lithium stakes"
   ],
   "outlook": "Investments by foreign state-owned or state-influenced firms in critical minerals approved only in exceptional cases"
  },
  "act": {
   "ref": "Investment Canada Act policy on state-owned investment in critical minerals (2022)",
   "statusNote": "Investments by foreign state-owned or state-influenced firms in critical minerals approved only in exceptional cases",
   "basis": "National security review"
  }
 },
 "jp-cev": {
  "name": "Japan CEV subsidy: scored on economic security and battery sourcing",
  "short": "Japan CEV subsidy",
  "tags": [
   "Purchase subsidy",
   "Economic security",
   "Battery sourcing"
  ],
  "summary": "Since 2024 Japan's CEV subsidy has been scored on charging networks, after-sales and cybersecurity; the April 2026 revision ties about half the score to economic security, including sourcing from certified battery makers. In FY2026 BYD models get about ¥150,000 per vehicle against ¥1.3 million for Toyota's bZ4X. On 21 October 2026 METI announced lower amounts across models from 2027 (the bZ4X falls from ¥1.3 million to ¥780,000).",
  "impact": [
   "Chinese EV brands lose price competitiveness in Japan",
   "Japanese carmakers buying Chinese batteries risk lower subsidies, raising pressure to diversify away from China"
  ],
  "bi": {
   "levelNote": "Battery origin directly affects vehicle subsidies",
   "segments": [],
   "compliance": [],
   "access": [
    "Chinese batteries in Japanese models may lower their subsidies"
   ],
   "support": [],
   "actions": [
    "Watch the certified battery maker list and scoring rules"
   ]
  },
  "milestones": [
   "Revised CEV scoring applies",
   "METI announces lower subsidy amounts from 2027"
  ],
  "tracking": {
   "source": "METI (Japan)",
   "items": [
    "Revised CEV scoring applies"
   ],
   "outlook": "Since April 2026 about half the score relates to economic security, leaving BYD models at about ¥150,000; METI announced on 21 Oct 2026 lower amounts from 2027"
  },
  "act": {
   "ref": "Clean Energy Vehicle (CEV) purchase subsidy (revised April 2026)",
   "statusNote": "Since April 2026 about half the score relates to economic security, leaving BYD models at about ¥150,000; METI announced on 21 Oct 2026 lower amounts from 2027",
   "basis": "METI subsidy whose scoring includes battery supply-chain stability under the Economic Security Promotion Act"
  }
 },
 "jp-storage-sec": {
  "name": "Japan storage grid cybersecurity rules and subsidies",
  "short": "Japan storage cybersecurity",
  "tags": [
   "Storage",
   "Cybersecurity",
   "Subsidy"
  ],
  "summary": "Japan supports grid storage through the long-term decarbonisation auction and METI and Tokyo subsidies. METI has reportedly decided that solar and storage newly connected from April 2027 must meet grid-code cybersecurity requirements (October 2027 for low-voltage connections, to be verified), and its battery strategy revised in June 2026 stresses differentiating domestic from overseas batteries. There is no explicit official rule yet restricting Chinese cells.",
  "impact": [
   "Chinese storage systems entering Japan must pass cybersecurity certification",
   "Subsidies and auctions may favour domestic or allied batteries"
  ],
  "bi": {
   "levelNote": "Storage cell origin may affect subsidy eligibility",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Newly connected storage must meet cybersecurity rules (reported)"
  ],
  "tracking": {
   "source": "METI (Japan)",
   "items": [],
   "outlook": "Reportedly, solar and storage newly connected from April 2027 must meet grid-code cybersecurity requirements"
  },
  "act": {
   "ref": "Grid-connected storage cybersecurity requirements and storage subsidies (METI)",
   "statusNote": "Reportedly, solar and storage newly connected from April 2027 must meet grid-code cybersecurity requirements",
   "basis": "Grid code and subsidy conditions"
  }
 },
 "kr-ev-subsidy": {
  "name": "South Korea EV subsidies: energy density and industrial contribution scoring",
  "short": "Korea EV subsidy",
  "tags": [
   "Purchase subsidy",
   "LFP",
   "E-buses"
  ],
  "summary": "Korea's EV subsidies have long varied with range, efficiency, battery energy density and recyclability, which disadvantages LFP models. In 2026 e-bus subsidies added an energy-density coefficient, cutting support for low-density models; Chinese buses' subsidies are estimated to be more than halved. Passenger-car subsidies now score carmakers on technology, supply-chain contribution, environmental policy, after-sales and safety, and BYD's passenger cars lost eligibility over weak supply-chain contribution; the government plans to raise the weight of industrial contribution in the first half of 2027, and the full-subsidy price cap falls from KRW 53m to 50m; from July 2026 carmakers must show EV fire insurance to stay eligible.",
  "impact": [
   "Chinese buses and cars with LFP batteries get markedly less",
   "Local sourcing and technology cooperation will affect subsidy levels"
  ],
  "bi": {
   "levelNote": "LFP batteries are disadvantaged",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess higher-density products for Korea"
   ]
  },
  "milestones": [
   "2026 subsidy scheme applies (e-bus energy-density coefficient)",
   "EV fire insurance proof required"
  ],
  "tracking": {
   "source": "Korean climate-energy and industry ministries",
   "items": [
    "2026 subsidy scheme applies (e-bus energy-density coefficient)",
    "EV fire insurance proof required"
   ],
   "outlook": "Passenger cars now scored on supply-chain contribution, and BYD's passenger cars lost eligibility; the 2027 full-subsidy price cap falls to KRW 50m, with industrial contribution set to weigh more"
  },
  "act": {
   "ref": "2026 EV purchase subsidy scheme",
   "statusNote": "Passenger cars now scored on supply-chain contribution, and BYD's passenger cars lost eligibility; the 2027 full-subsidy price cap falls to KRW 50m, with industrial contribution set to weigh more",
   "basis": "Paid according to energy density, industrial contribution and other scores"
  }
 },
 "kr-ess-ccm": {
  "name": "South Korea ESS central contract market: non-price scoring favours domestic industry",
  "short": "Korea ESS tenders",
  "tags": [
   "Storage",
   "Tenders",
   "Localisation"
  ],
  "summary": "Korea tenders storage centrally through the Korea Power Exchange, awarding 15-year contracts. Round two shifted the price/non-price split from 60:40 to 50:50, making domestic industrial contribution, including local cells, decisive as Samsung SDI, LG Energy Solution and SK On competed; in round three (1,194 MW), announced in November 2026, Samsung SDI won 62.9% (751 MW) and SK On 37.1%, while LG Energy Solution did not bid.",
  "impact": [
   "Chinese storage batteries can hardly win directly",
   "Korean makers' LFP storage products still rely mostly on Chinese cathode materials"
  ],
  "bi": {
   "levelNote": "Domestic cell makers are favoured",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Round two moves to a 50:50 price/non-price split"
  ],
  "tracking": {
   "source": "Korean climate-energy and industry ministries",
   "items": [
    "Round two moves to a 50:50 price/non-price split"
   ],
   "outlook": "50:50 price/non-price weighting; round three (1,194 MW) announced November 2026: Samsung SDI won 62.9% (751 MW), SK On 37.1%, LG Energy Solution did not bid"
  },
  "act": {
   "ref": "ESS central contract market (15-year Korea Power Exchange contracts)",
   "statusNote": "50:50 price/non-price weighting; round three (1,194 MW) announced November 2026: Samsung SDI won 62.9% (751 MW), SK On 37.1%, LG Energy Solution did not bid",
   "basis": "Centralised government tenders for storage capacity"
  }
 },
 "au-chbp": {
  "name": "Australia Cheaper Home Batteries Program",
  "short": "Australia home battery rebate",
  "tags": [
   "Home storage",
   "Subsidy",
   "STCs"
  ],
  "summary": "Since 1 July 2025 Australia has given about 30% off home and small-business battery installs through STCs. In December 2025 funding grew from AUD 2.3bn to AUD 7.2bn, aiming for over 2 million systems by 2030; from 1 May 2026 the STC factor fell to 6.8 with size tiers tapering above 14 kWh. The December 2026 MYEFO cut AUD 3.2bn: discounts fall from 1 April 2027 (a 10 kWh battery from about AUD 2,516 to 1,850), and the programme closes a year early at the end of 2029. There are no rules on battery origin.",
  "impact": [
   "Australia is a major market for Chinese home storage, and tapering will slow demand",
   "There are no origin limits, so Chinese products compete on equal terms"
  ],
  "bi": {
   "levelNote": "Home storage cell demand follows subsidy timing",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Programme starts",
   "STC factor cut to 6.8 with size tiers",
   "Mid-year update cuts AUD 3.2bn",
   "Discounts cut (10 kWh about AUD 2,516→1,850)",
   "Programme closes early"
  ],
  "tracking": {
   "source": "DCCEEW (Australia)",
   "items": [
    "Programme starts",
    "STC factor cut to 6.8 with size tiers",
    "Mid-year update cuts AUD 3.2bn"
   ],
   "outlook": "December 2026 mid-year update cut AUD 3.2bn: discounts fall from 1 Apr 2027 (a 10 kWh battery from about AUD 2,516 to 1,850), and the programme closes a year early at end-2029"
  },
  "act": {
   "ref": "Cheaper Home Batteries Program",
   "statusNote": "December 2026 mid-year update cut AUD 3.2bn: discounts fall from 1 Apr 2027 (a 10 kWh battery from about AUD 2,516 to 1,850), and the programme closes a year early at end-2029",
   "basis": "About 30% off home and small-business batteries via small-scale technology certificates (STCs)"
  }
 },
 "au-cmpti": {
  "name": "Australia critical minerals processing tax incentive",
  "short": "Australia critical minerals incentive",
  "tags": [
   "Critical minerals",
   "Lithium",
   "Processing"
  ],
  "summary": "Under Future Made in Australia, the Critical Minerals Production Tax Incentive gives a 10% refundable offset on eligible processing and refining costs for 31 critical minerals, including lithium, nickel and rare earths, from 2027–28 to 2039–40, for up to 10 years per project. The aim is to keep processing of spodumene and other feedstock in Australia and reduce reliance on Chinese refining.",
  "impact": [
   "The pattern of shipping Australian spodumene to China may gradually change",
   "Chinese participation in Australian processing faces foreign investment review"
  ],
  "bi": {
   "levelNote": "Indirect effect on raw-material sourcing",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Incentive applies (2027–28)"
  ],
  "tracking": {
   "source": "DCCEEW (Australia)",
   "items": [],
   "outlook": "Applies from 2027–28 to 2039–40"
  },
  "act": {
   "ref": "Critical Minerals Production Tax Incentive (Future Made in Australia)",
   "statusNote": "Applies from 2027–28 to 2039–40",
   "basis": "10% refundable tax offset on processing and refining costs for critical minerals in Australia"
  }
 },
 "sa-localisation": {
  "name": "Saudi Arabia local content and EV and storage localisation",
  "short": "Saudi localisation",
  "tags": [
   "Local content",
   "Government procurement",
   "Storage"
  ],
  "summary": "Saudi Arabia sets local-content rules in government and state-owned procurement through the LCGPA and uses sovereign-fund projects to localise EVs and storage: national EV brand Ceer signed SAR 5.5bn in supply deals, 80% with Saudi firms, and Lucid builds locally. LCGPA–Ceer agreements set a 45% local-content target (2034 according to analysts); no sector-wide statutory percentage has been found. Large storage tenders are mostly supplied by Chinese firms, and from 2026 Chinese storage companies have formed joint ventures with local partners to build system factories. Local content is scored on value added in the Kingdom rather than cell origin.",
  "impact": [
   "System integration or assembly plants in Saudi Arabia help meet local-content rules",
   "Chinese storage firms are the main suppliers to large Saudi projects"
  ],
  "bi": {
   "levelNote": "Local cell capacity is not yet in place",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Ceer signs about USD 986m in localisation deals (reported)"
  ],
  "tracking": {
   "source": "LCGPA and other Saudi agencies",
   "items": [
    "Ceer signs about USD 986m in localisation deals (reported)"
   ],
   "outlook": "No sector-wide 2030 local-content percentage for EVs or storage found from LCGPA; LCGPA–Ceer agreements set a 45% local-content target (2034 according to analysts)"
  },
  "act": {
   "ref": "Local content in government procurement and localisation of EVs and storage",
   "statusNote": "No sector-wide 2030 local-content percentage for EVs or storage found from LCGPA; LCGPA–Ceer agreements set a 45% local-content target (2034 according to analysts)",
   "basis": "Saudi Vision 2030; Local Content and Government Procurement Authority (LCGPA)"
  }
 },
 "ae-icv": {
  "name": "UAE In-Country Value (ICV) procurement programme",
  "short": "UAE ICV programme",
  "tags": [
   "Localisation",
   "Government procurement",
   "Storage"
  ],
  "summary": "The UAE's ICV programme scores suppliers on local spending, hiring and investment for government and state-owned procurement such as ADNOC's, which plans to buy AED 90bn of locally made products by 2030. The current framework is Cabinet Resolution No. 72 of 2021; a 2026 Cabinet resolution reportedly updates the programme with firmer requirements, but its number and content could not be confirmed from official sources. Masdar's round-the-clock project (5.2 GW of solar with 19 GWh of storage) is supplied by Chinese firms including BYD and Sungrow.",
  "impact": [
   "Local entities and capacity in the UAE raise ICV scores",
   "Chinese storage firms already supply the UAE's largest projects"
  ],
  "bi": {
   "levelNote": "Indirect effect",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Cabinet reportedly approves a new national ICV programme resolution (number and date to be verified)"
  ],
  "tracking": {
   "source": "MoIAT (UAE)",
   "items": [
    "Cabinet reportedly approves a new national ICV programme resolution (number and date to be verified)"
   ],
   "outlook": "A 2026 Cabinet resolution reportedly updates the national ICV programme with firmer requirements; number and content not confirmed from official sources (to be verified)"
  },
  "act": {
   "ref": "National In-Country Value (ICV) Programme (Cabinet Resolution No. 72 of 2021; 2026 update to be verified)",
   "statusNote": "A 2026 Cabinet resolution reportedly updates the national ICV programme with firmer requirements; number and content not confirmed from official sources (to be verified)",
   "basis": "Government and state-owned procurement scored on in-country value"
  }
 },
 "ma-battery-hub": {
  "name": "Morocco battery investment incentives and Chinese projects",
  "short": "Morocco battery incentives",
  "tags": [
   "Investment incentive",
   "Battery plant",
   "Exports to Europe"
  ],
  "summary": "Morocco draws battery projects with Investment Charter grants (2022), five-year corporate tax holidays in industrial acceleration zones and free-zone benefits, and has set aside a 283-hectare battery park at Jorf Lasfar. Gotion is building Africa's first battery gigafactory in Kenitra, with a 10 GWh first phase (the 2024 agreement said 20 GWh); production planned for Q3 2026 has slipped with no new date, and the African Development Bank approved a €100m loan on 24 July 2026; BTR, CNGR and other Chinese firms are developing anode, precursor and recycling projects. Morocco has FTAs with both the EU and the US, but US FEOC rules keep products from Chinese-controlled plants out of US tax credits.",
  "impact": [
   "Morocco is a key base for Chinese battery supply chains serving Europe",
   "US exports can hardly use the US–Morocco FTA because of FEOC and Section 301 rules"
  ],
  "bi": {
   "levelNote": "Chinese cell makers build in Morocco to serve Europe",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Check origin and carbon footprint for EU exports"
   ]
  },
  "milestones": [
   "AfDB approves €100m loan for the Gotion project"
  ],
  "tracking": {
   "source": "Morocco Ministry of Investment / AMDIE",
   "items": [
    "AfDB approves €100m loan for the Gotion project"
   ],
   "outlook": "AfDB approved a €100m loan on 24 Jul 2026; Gotion's phase one is 10 GWh, and production planned for Q3 2026 has slipped with no new date"
  },
  "act": {
   "ref": "Investment Charter (2022) and battery industrial zone incentives",
   "statusNote": "AfDB approved a €100m loan on 24 Jul 2026; Gotion's phase one is 10 GWh, and production planned for Q3 2026 has slipped with no new date",
   "basis": "Investment grants and industrial acceleration zone tax benefits"
  }
 },
 "my-ev-duty": {
  "name": "Malaysia EV duty changes: CBU tightened, CKD extended",
  "short": "Malaysia EV duties",
  "tags": [
   "Tariffs",
   "Local assembly",
   "CKD"
  ],
  "summary": "Malaysia's full tax exemption on CBU EVs ended on 31 December 2025; Chinese CBUs pay a lower ACFTA import duty plus excise and sales tax. From January 2026 MITI required new CBU EV models to be priced above RM250,000 with at least 200 kW; from 1 July this became a declared CIF value of at least RM200,000 plus a minimum power. CKD EVs remain exempt from import duty, excise and sales tax until 31 December 2027. MITI says it has no plans to reverse the policy.",
  "impact": [
   "Chinese brands shift to local assembly in Malaysia",
   "End-2027 is the CKD tax-free window"
  ],
  "bi": {
   "levelNote": "Local assembly creates pack demand",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "CBU EV exemption ends",
   "MITI sets RM250,000 minimum price for new CBU EVs",
   "Switch to CIF ≥ RM200,000 plus power threshold",
   "CKD EV exemption ends"
  ],
  "tracking": {
   "source": "MITI (Malaysia)",
   "items": [
    "CBU EV exemption ends",
    "MITI sets RM250,000 minimum price for new CBU EVs",
    "Switch to CIF ≥ RM200,000 plus power threshold"
   ],
   "outlook": "CBU exemption ended 31 Dec 2025; from 1 Jul 2026 CBU EVs need CIF ≥ RM200,000 and a power threshold; CKD exemption to 31 Dec 2027"
  },
  "act": {
   "ref": "End of CBU EV import exemptions and continued CKD exemptions",
   "statusNote": "CBU exemption ended 31 Dec 2025; from 1 Jul 2026 CBU EVs need CIF ≥ RM200,000 and a power threshold; CKD exemption to 31 Dec 2027",
   "basis": "MITI EV incentive policy"
  }
 },
 "za-12v": {
  "name": "South Africa 150% tax allowance for EV production",
  "short": "South Africa EV allowance",
  "tags": [
   "Investment incentive",
   "EV production",
   "Batteries"
  ],
  "summary": "Section 12V, announced in the 2023 Budget and legislated in 2025, lets carmakers deduct 150% of new plant and equipment investment for producing battery-electric and hydrogen vehicles and parts such as batteries from 1 March 2026. South Africa's auto industry is export-led, mainly to Europe, and the allowance aims to protect those exports as Europe electrifies. As of September 2026 no carmaker had announced an investment under it; imported EVs pay a higher duty (reportedly 25%) than combustion cars, and tariffs on Chinese vehicles are under discussion.",
  "impact": [
   "EV and battery production in South Africa gets tax relief, but the market is small",
   "Duties on Chinese vehicles may change"
  ],
  "bi": {
   "levelNote": "Battery production investment also qualifies",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": [
    "Assess pack supply for export-oriented carmakers in South Africa"
   ]
  },
  "milestones": [
   "Section 12V allowance applies"
  ],
  "tracking": {
   "source": "SARS / DTIC (South Africa)",
   "items": [
    "Section 12V allowance applies"
   ],
   "outlook": "Applies from 1 Mar 2026; the Automotive Production and Development Programme is under review"
  },
  "act": {
   "ref": "Income Tax Act section 12V: 150% allowance for electric and hydrogen vehicle production",
   "statusNote": "Applies from 1 Mar 2026; the Automotive Production and Development Programme is under review",
   "basis": "150% deduction for new investment in producing battery-electric and hydrogen vehicles and parts, including batteries"
  }
 },
 "cl-lithium": {
  "name": "Chile's national lithium strategy and value-added processing",
  "short": "Chile lithium policy",
  "tags": [
   "Lithium",
   "State control",
   "Preferential supply"
  ],
  "summary": "Chile's National Lithium Strategy of April 2023 puts the state in charge: the Codelco–SQM joint venture (NovaAndino) was formed in late December 2025, giving Codelco control of Salar de Atacama from 2031; Tianqi's litigation is ongoing. CORFO requires producers to sell discounted lithium carbonate to 'specialised producers' that invest in cathode, battery and other value-added projects in Chile; BYD and Tsingshan (Yongqing) qualified but withdrew amid falling prices, and CORFO revoked BYD's status in January 2026 while preparing a new tender. The Kast government, in office since March 2026, has largely kept the framework.",
  "impact": [
   "Access to Chilean lithium runs through state-company partnerships",
   "Discounted lithium comes with value-added obligations in Chile; Chinese firms have already withdrawn"
  ],
  "bi": {
   "levelNote": "Indirect effect on lithium supply",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "National Lithium Strategy announced",
   "CORFO revokes BYD's specialised producer status (date to be verified)",
   "Kast government takes office",
   "Codelco–SQM joint venture NovaAndino formed"
  ],
  "tracking": {
   "source": "CORFO / Government of Chile",
   "items": [
    "National Lithium Strategy announced",
    "CORFO revokes BYD's specialised producer status (date to be verified)",
    "Kast government takes office",
    "Codelco–SQM joint venture NovaAndino formed"
   ],
   "outlook": "Codelco–SQM joint venture NovaAndino formed in late December 2025, with new terms from 2031 and Tianqi's litigation ongoing; BYD and Tsingshan withdrew from Chilean processing projects"
  },
  "act": {
   "ref": "National Lithium Strategy (2023) and CORFO preferential-price lithium mechanism",
   "statusNote": "Codelco–SQM joint venture NovaAndino formed in late December 2025, with new terms from 2031 and Tianqi's litigation ongoing; BYD and Tsingshan withdrew from Chilean processing projects",
   "basis": "State-led lithium development; discounted lithium carbonate for firms adding value in Chile"
  }
 },
 "ar-rigi": {
  "name": "Argentina's RIGI regime and lithium projects",
  "short": "Argentina RIGI",
  "tags": [
   "Lithium",
   "Investment incentive",
   "Export duties"
  ],
  "summary": "Law 27.742 of 2024 created RIGI, giving large investments a lower corporate tax rate, duty-free capital goods, export-duty exemption three years after approval, FX freedom and 30-year legal stability. Lithium belongs to the provinces, so projects still pay provincial royalties. Cauchari-Olaroz stage 2, a Ganfeng–Lithium Argentina project, was approved in May 2026, when 16 projects had been approved; the Ganfeng-led PPG project in Salta has applied.",
  "impact": [
   "Chinese lithium firms expanding in Argentina gain long-term tax and legal stability",
   "Argentina is one of the main overseas resource bases for Chinese lithium firms"
  ],
  "bi": {
   "levelNote": "Indirect effect on lithium supply",
   "segments": [],
   "compliance": [],
   "access": [],
   "support": [],
   "actions": []
  },
  "milestones": [
   "Law 27.742 enacted (including RIGI)",
   "Cauchari-Olaroz stage 2 approved under RIGI"
  ],
  "tracking": {
   "source": "Ministry of Economy (Argentina)",
   "items": [
    "Law 27.742 enacted (including RIGI)",
    "Cauchari-Olaroz stage 2 approved under RIGI"
   ],
   "outlook": "Lithium projects get duty-free capital goods and export-duty exemption three years after approval; Ganfeng-backed Cauchari-Olaroz stage 2 approved May 2026"
  },
  "act": {
   "ref": "Large Investment Incentive Regime (RIGI, Law 27.742)",
   "statusNote": "Lithium projects get duty-free capital goods and export-duty exemption three years after approval; Ganfeng-backed Cauchari-Olaroz stage 2 approved May 2026",
   "basis": "Tax, customs, FX and legal-stability guarantees for large investments"
  }
 },
 "in-bis-crs": {
  "name": "India BIS compulsory registration and capacity verification for lithium batteries",
  "short": "India BIS battery certification",
  "tags": [
   "Certification",
   "BIS",
   "Lithium batteries"
  ],
  "summary": "Portable sealed lithium cells and batteries sold in or imported into India must be registered with BIS under IS 16046 (Part 2), and customs clears imports against the registration. After cases of misdeclared capacity, a MeitY order of 3 February 2026 added rated-capacity verification to testing; under BIS guidelines new licence applications must include it from 1 May 2027, while existing licences stay valid until expiry. EV and storage batteries are outside this scheme and follow AIS-156 and other standards. BIS registration timelines are long and are one of the main compliance hurdles for Chinese battery makers entering India.",
  "impact": [
   "Lithium cells and batteries for India need BIS registration and capacity testing in advance",
   "Registration timelines shape product launch schedules"
  ],
  "bi": {
   "levelNote": "A precondition for exporting cells and batteries to India",
   "segments": [],
   "compliance": [
    "Complete IS 16046 registration and rated-capacity testing"
   ],
   "access": [],
   "support": [],
   "actions": [
    "Allow time for registration and testing"
   ]
  },
  "milestones": [
   "MeitY orders compulsory rated-capacity verification",
   "New BIS licences require rated-capacity verification"
  ],
  "tracking": {
   "source": "MeitY / BIS (India)",
   "items": [
    "MeitY orders compulsory rated-capacity verification"
   ],
   "outlook": "From 1 May 2027 new licences need rated-capacity verification (transition ends 30 Apr); existing licences valid until expiry"
  },
  "act": {
   "ref": "Electronics and IT Goods (Requirement of Compulsory Registration) Order, 2021, and IS 16046 lithium battery standard",
   "statusNote": "From 1 May 2027 new licence applications need rated-capacity verification",
   "basis": "BIS Compulsory Registration Scheme (CRS)"
  }
 },
 "us-adcvd-sea4": {
  "name": "US antidumping and countervailing duties on solar cells and modules from four South-East Asian countries",
  "short": "US solar AD/CVD on SE Asia four",
  "tags": [
   "AD/CVD",
   "Solar modules",
   "South-East Asia"
  ],
  "summary": "The US imposes antidumping and countervailing duties on crystalline silicon PV cells, including those assembled into modules, from Cambodia, Malaysia, Thailand and Vietnam. Commerce issued final determinations in April 2025 and orders took effect in June; combined rates for some Cambodian producers exceed 3,500%. The four countries had been the main production base for Chinese solar companies exporting to the US.",
  "impact": [
   "Chinese-owned cell and module capacity in the four countries is largely shut out of the US; most companies have cut output or relocated",
   "Rates are set per producer-exporter pair and vary widely within a country",
   "After capacity moved to Indonesia, Laos, the Middle East and elsewhere, the US opened new AD/CVD cases on India, Indonesia and Laos"
  ],
  "milestones": [
   "Commerce final determinations published in the Federal Register",
   "ITC final injury determinations",
   "Antidumping and countervailing duty orders published"
  ],
  "tracking": {
   "source": "Federal Register / International Trade Administration",
   "items": [
    "Commerce publishes final rates",
    "ITC final injury determinations",
    "Orders published, with some rates amended for ministerial errors"
   ],
   "outlook": "Annual administrative reviews can be requested after each anniversary, which may change rates; watch for anti-circumvention inquiries"
  },
  "act": {
   "ref": "US antidumping and countervailing duty orders on crystalline silicon PV cells (including modules) from Cambodia, Malaysia, Thailand and Vietnam",
   "statusNote": "Commerce final determinations in April 2025, ITC final injury determinations on 9 June 2025, orders published in the Federal Register on 24 June 2025",
   "basis": "Tariff Act of 1930, sections 701 and 731 (countervailing and antidumping duties)"
  }
 },
 "us-adcvd-iil": {
  "name": "US antidumping and countervailing duties on solar cells and modules from India, Indonesia and Laos",
  "short": "US solar AD/CVD on India, Indonesia, Laos",
  "tags": [
   "AD/CVD",
   "Solar modules",
   "Indonesia"
  ],
  "summary": "After the orders on the four South-East Asian countries, the US opened new AD/CVD cases on solar cells and modules from India, Indonesia and Laos. Commerce's September 2026 finals set an Indian dumping margin of 123.04% and subsidy rate of 126.09% (a reported combined maximum of about 249%), Indonesian dumping of 94.36% and subsidies of 73.20%–173.70%, and Laotian dumping of about 65%. The ITC found injury on 14 October and orders were issued on 9 November.",
  "impact": [
   "New Chinese-owned cell and module capacity in Indonesia and Laos is shut out of the US",
   "Indian module exports to the US are also restricted, pushing Indian makers back to their home market",
   "US solar imports shift further to uninvestigated origins such as the Middle East and Africa, and to US domestic capacity"
  ],
  "milestones": [
   "Commerce final determinations published in the Federal Register",
   "ITC votes affirmatively on injury",
   "Antidumping and countervailing duty orders published"
  ],
  "tracking": {
   "source": "Federal Register",
   "items": [
    "Commerce final determinations published",
    "ITC affirmative injury vote",
    "Orders published"
   ],
   "outlook": "Watch annual reviews and any new cases against other countries"
  },
  "act": {
   "ref": "US antidumping and countervailing duty orders on crystalline silicon PV cells (including modules) from India, Indonesia and Laos",
   "statusNote": "Commerce final determinations in September 2026, ITC affirmative injury vote on 14 October 2026, orders published on 9 November 2026",
   "basis": "Tariff Act of 1930, sections 701 and 731"
  }
 },
 "us-232-poly": {
  "name": "US Section 232 action on polysilicon and derivatives: minimum import prices plus a 15% tariff",
  "short": "US polysilicon Section 232",
  "tags": [
   "Section 232",
   "Polysilicon",
   "Minimum import price"
  ],
  "summary": "Proclamation 11052 of 6 August 2026 sets minimum import prices and a 15% tariff on polysilicon and its derivatives from 4 December 2026: USD 21/kg for polysilicon, USD 100/kg for ingots and wafers, USD 0.22/W for cells and USD 0.38/W for modules; ingots, wafers, cells and modules also pay a 15% tariff (15% combined with the normal duty for the EU, Japan, Korea and others; 10% for the UK). It replaces the Section 201 safeguard that expired in February 2026.",
  "impact": [
   "Applies to all origins, so products from South-East Asia, the Middle East and India also face the price floors",
   "Importers must show the first arm's-length US sale was at or above the minimum import price",
   "Companies investing in US polysilicon, ingot, wafer and cell capacity can apply for waivers"
  ],
  "milestones": [
   "Section 201 solar safeguard expires",
   "President signs Proclamation 11052",
   "Minimum import prices and 15% tariff take effect"
  ],
  "tracking": {
   "source": "Presidential proclamation / US Customs",
   "items": [
    "Proclamation 11052 signed",
    "CBP issues filing guidance CSMS #70580692",
    "Measures take effect"
   ],
   "outlook": "Watch the waiver programme rules and how the measure stacks with Section 301 and AD/CVD duties"
  },
  "act": {
   "ref": "Proclamation 11052: Adjusting Imports of Polysilicon and Its Derivatives (Section 232)",
   "statusNote": "Signed 6 August 2026, in effect from 4 December 2026; replaces the Section 201 safeguard that expired in February 2026",
   "basis": "Trade Expansion Act of 1962, Section 232 (national security)"
  }
 },
 "eu-inverter-security": {
  "name": "EU measures against high-risk solar inverters",
  "short": "EU inverter security measures",
  "tags": [
   "Inverters",
   "Cybersecurity",
   "High-risk suppliers"
  ],
  "summary": "The EU is restricting solar inverters from high-risk suppliers along several tracks: the Commission's April 2026 interim guidance bars EU funding, including EIB and EBRD finance, for projects using inverters from high-risk countries; the Cybersecurity Act revision (COM(2026) 11) would let the Commission designate high-risk suppliers; and in October 2026 an expert group recommended making inverters Class II important products under the Cyber Resilience Act. Lithuania legislated in 2024 to block remote access from high-risk countries to solar, wind and storage installations above 100 kW.",
  "impact": [
   "Projects using Chinese inverters will struggle to get EU funds and development-bank finance",
   "The Cybersecurity Act revision and national measures could extend restrictions to projects without public money",
   "Storage power conversion systems are affected too"
  ],
  "milestones": [
   "Lithuanian parliament adopts law blocking remote access to energy installations from high-risk countries",
   "Commission proposes the Cybersecurity Act revision COM(2026) 11",
   "Commission interim guidance restricts EU funding for projects with high-risk inverters (press reports)",
   "Reported deadline for pipeline projects to be submitted for decision under the previous framework",
   "Reported end of the transition for projects outside the EU or not grid-connected"
  ],
  "tracking": {
   "source": "Commission spokesperson / industry associations / press reports",
   "items": [
    "EU economic security doctrine flags PV inverters as a high-risk dependency",
    "Commission interim guidance issued",
    "Smart Energy Expert Group recommends curbs on high-risk suppliers"
   ],
   "outlook": "Watch the Commission's solar cybersecurity risk assessment, the Cybersecurity Act negotiations and further national measures"
  },
  "act": {
   "ref": "Commission interim guidance restricting EU funding for projects using inverters from high-risk suppliers (April 2026)",
   "statusNote": "Adopted April 2026 and reportedly extended to storage power conversion systems; the full text has not been published, so details come from Commission statements and press reports",
   "basis": "EU economic security strategy; conditions for EU funding"
  }
 },
 "eu-pv-ecodesign": {
  "name": "EU ecodesign and energy labelling for PV modules and inverters (in preparation)",
  "short": "EU PV ecodesign and energy label",
  "tags": [
   "Ecodesign",
   "Energy label",
   "Carbon footprint"
  ],
  "summary": "The Commission has been studying ecodesign and energy-labelling requirements for PV modules and inverters since 2019; 2022 working drafts covered efficiency, degradation, durability, repairability and information requirements (they were not adopted by the Commission). The Commission planned to adopt the energy-labelling delegated act in Q2 2026, but it had not been adopted by December 2026. Under transitional arrangements, the general ESPR framework does not apply to PV products until the end of 2026.",
  "impact": [
   "Once adopted, modules and inverters sold in the EU must meet minimum performance requirements and carry an energy label",
   "Carbon-footprint requirements, if introduced, could disadvantage polysilicon and modules made with high-carbon power",
   "European PV manufacturers back mandatory rules, while some companies oppose an energy label for modules"
  ],
  "milestones": [
   "Planned adoption of the energy-labelling act (Q2; not met)",
   "Transitional exclusion of PV products from the general ESPR framework ends"
  ],
  "tracking": {
   "source": "Commission Have Your Say",
   "items": [
    "Energy-labelling act planned for Q2 adoption; not met"
   ],
   "outlook": "Watch for the formal draft, WTO notification and whether the file moves under ESPR"
  },
  "act": {
   "ref": "Ecodesign regulation and energy-labelling delegated regulation for PV modules and inverters (in preparation)",
   "statusNote": "The Commission's Have Your Say page planned adoption of the energy-labelling act in Q2 2026; it had not been adopted by December 2026",
   "basis": "Ecodesign Directive 2009/125/EC and Energy Labelling Framework Regulation (EU) 2017/1369"
  }
 },
 "id-tkdn-solar": {
  "name": "Indonesia's local content (TKDN) requirements for solar plants and modules",
  "short": "Indonesia solar TKDN",
  "tags": [
   "Local content",
   "Solar modules"
  ],
  "summary": "Indonesia requires electricity infrastructure projects, including solar plants, to use domestic goods that meet TKDN local-content thresholds. MEMR Regulation 11 of 2024 moved enforcement from the Ministry of Industry to the Energy Ministry, while the Ministry of Industry still certifies TKDN values for individual products. According to the IEA policy database, the minimum module TKDN has been 60% since January 2025; the Energy Ministry proposed cutting it to 40%, but no adoption has been confirmed. The temporary relaxation for solar plants (imported modules until 30 June 2025) has lapsed.",
  "impact": [
   "Government and PLN projects must use TKDN-compliant modules, effectively excluding imports",
   "Domestic modules reportedly reach 33%–59% TKDN, making the 60% threshold hard to meet",
   "Chinese-owned module plants in Indonesia can use TKDN to access the local market, but US exports face AD/CVD duties"
  ],
  "milestones": [
   "Minimum 60% module TKDN applies (per IEA)",
   "Temporary relaxation for imported modules in solar plants expires"
  ],
  "tracking": {
   "source": "Indonesian Energy Ministry / IEA policy database",
   "items": [
    "Temporary relaxation expires"
   ],
   "outlook": "Watch whether the module TKDN threshold is cut and the procurement rules for the 100 GW solar plan"
  },
  "act": {
   "ref": "MEMR Regulation 11 of 2024 (domestic goods in electricity infrastructure) and MOI Regulation 34 of 2024 (TKDN calculation for PV modules)",
   "statusNote": "The transitional relaxation has lapsed; no official text confirms whether the module threshold was lowered",
   "basis": "Indonesia's local content (TKDN) regime"
  }
 },
 "vn-rooftop-solar": {
  "name": "Vietnam's self-consumption rooftop solar rules",
  "short": "Vietnam rooftop solar rules",
  "tags": [
   "Rooftop solar",
   "Self-consumption"
  ],
  "summary": "Vietnam's Decree 58/2025 sets the self-consumption rooftop solar regime, with or without grid connection. Decree 243/2026 of 26 June 2026 amended both Decree 57/2025 (DPPA) and Decree 58/2025, raising the surplus that can be sold to the grid from 20% to 50% of output, allowing more than 50% until end-2030 where the grid permits, and widening the eligible buyers.",
  "impact": [
   "Rooftop solar demand at industrial parks and exporters rises, driving module and inverter sales",
   "The higher surplus cap improves project economics",
   "Vietnam still has large solar capacity after the US AD/CVD orders, intensifying local competition"
  ],
  "milestones": [
   "Decree 58/2025 issued (March 2025)",
   "Decree 243/2026 issued and in force; surplus-sale cap raised to 50%"
  ],
  "tracking": {
   "source": "Law-firm briefings (Baker McKenzie, VTN Partners and others)",
   "items": [
    "Decree 243/2026 issued"
   ],
   "outlook": "Watch EVN's implementing rules for buying surplus power"
  },
  "act": {
   "ref": "Decree 58/2025/ND-CP (self-consumption rooftop solar), as amended by Decree 243/2026/ND-CP",
   "statusNote": "Decree 58/2025 took effect in March 2025, replacing Decree 135/2024; Decree 243/2026 was issued on 26 June 2026 with immediate effect and raised the surplus-sale cap from 20% to 50%",
   "basis": "Electricity Law 2024"
  }
 },
 "my-lss6": {
  "name": "Malaysia's sixth Large Scale Solar tender (LSS6)",
  "short": "Malaysia LSS6 tender",
  "tags": [
   "Tender",
   "Solar plus storage",
   "Local modules"
  ],
  "summary": "Malaysia's Energy Commission launched the sixth Large Scale Solar tender in July 2026 for 2,650 MW, paired with 1,250 MW of battery storage (sources give 5,000 or 6,000 MWh). Evaluation reportedly favours bids using locally made modules, and bidders must be Malaysian-incorporated companies or consortium members with at least 51% local equity.",
  "impact": [
   "Local-module preference and local-equity rules favour module makers with Malaysian plants and local partners",
   "Storage is mandatory in the main packages for the first time, driving storage demand",
   "With Malaysian solar capacity hit by US AD/CVD duties, the home market matters more"
  ],
  "milestones": [
   "Tender documents go on sale",
   "Tender document sales close"
  ],
  "tracking": {
   "source": "Energy Commission of Malaysia / trade press",
   "items": [
    "LSS6 tender launched"
   ],
   "outlook": "Shortlist and awards expected in Q1 2027"
  },
  "act": {
   "ref": "Malaysia's sixth Large Scale Solar tender (LSS6)",
   "statusNote": "Launched July 2026, with tender documents sold 27 July–28 August; no award published by mid-December 2026, expected Q1 2027",
   "basis": "Energy Commission of Malaysia tender"
  }
 }
};
