/**
 * Florida residential dock exemption & ERP path summary for homeowners.
 * Facts only from F.S. 403.813(1), Fla. Admin. Code R. 62-330.051(5),
 * and FDEP "Dock Permitting in Florida" fact sheet. Do not invent numbers.
 */
module.exports = {
  title: 'Florida Dock Permit Rules: When a Residential Dock Is Exempt (FDEP 62-330.051 & F.S. 403.813)',
  h1: 'Florida dock permit rules: when a residential dock is exempt',
  description:
    'Plain-language Florida residential dock exemption and ERP paths under F.S. 403.813 and FDEP rule 62-330.051, plus fees from the FDEP dock permitting fact sheet. Not legal advice.',
  path: '/fl/dock-permit-rules/',
  sources: {
    statute: {
      label: 'Florida Statutes § 403.813(1)',
      url: 'https://www.flsenate.gov/Laws/Statutes/2025/403.813'
    },
    rule: {
      label: 'Fla. Admin. Code R. 62-330.051',
      url: 'https://www.flrules.org/gateway/ruleNo.asp?id=62-330.051',
      mirrorUrl: 'https://regulations.justia.com/states/florida/62/62/chapter-62-330/section-62-330-051/'
    },
    factSheet: {
      label: 'FDEP Dock Permitting in Florida fact sheet',
      url: 'https://floridadep.gov/sites/default/files/Dock%20Permitting%20in%20Florida%20d10_1.pdf'
    },
    depPortal: {
      label: 'DEP Business Portal',
      url: 'https://www.fldepportal.com/go/'
    },
    mapDirect: {
      label: 'FDEP Map Direct (ERP focus)',
      url: 'https://ca.dep.state.fl.us/mapdirect/?focus=erp'
    },
    dbprUrl: 'https://www.myfloridalicense.com/portalsearches/VerifyLicensee?mode=0'
  },
  paths: [
    {
      label: 'Exempt in Outstanding Florida Waters (OFW)',
      size: '500 sq ft or less over-water',
      fee: 'Self-Certification free*; Exemption Verification $100'
    },
    {
      label: 'Exempt outside OFW',
      size: '1,000 sq ft or less over-water',
      fee: 'Self-Certification free*; Exemption Verification $100'
    },
    {
      label: 'Artificial canal / artificially created waterway',
      size: '1,000 sq ft or less (roofs & lifts counted in)',
      fee: 'Self-Certification free*; Exemption Verification $100'
    },
    {
      label: 'General Permit',
      size: 'Up to 2,000 sq ft; one private noncommercial dock; no more than two vessels',
      fee: '$250'
    },
    {
      label: 'Individual ERP',
      size: 'No fixed size limit; multiple or commercial docks',
      fee: '$420 (higher for 10+ slips)'
    }
  ],
  faq: [
    {
      q: 'How large can an exempt private residential dock be?',
      a: 'Under F.S. 403.813(1)(b), private docks, piers, or pilings are generally limited to 500 square feet or less of over-water surface area in Outstanding Florida Waters, or 1,000 square feet or less outside OFW. Other conditions also apply (pilings or floating, recreational noncommercial use, and the sole-exempt-dock spacing rules). Confirm with FDEP and your city or county.'
    },
    {
      q: 'Do boat lifts, roofs, and canopies count toward the square footage?',
      a: 'Yes for the exemption limits that include associated structures. Fla. Admin. Code R. 62-330.051(5)(b) and (5)(c) count boat shelters, lifts, and roofs in the cumulative over-water square footage. The FDEP fact sheet also states that over-water area includes roofs, boat-cover canopies, elevated platforms, and decking.'
    },
    {
      q: 'When can I repair or replace an existing dock under the exemption?',
      a: 'F.S. 403.813(1)(d) allows replacement or repair with no fill, within 5 feet of the same location, no larger than the existing structure, and without added permanent aquatic-resource impact (different materials or minor deviations for current standards are allowed). Rule 62-330.051(5)(d) further limits repair/replacement to structures that are still functional, or that became non-functional within the last year from a discrete event such as a storm, flood, accident, or fire.'
    },
    {
      q: 'What about floating vessel platforms or floating boat lifts?',
      a: 'F.S. 403.813(1)(s) covers floating vessel platforms and floating boat lifts that are noncommercial and either within a previously permitted slip, or not exceeding a combined 500 square feet (200 square feet in OFW) when associated with an exempt dock, a permitted dock with no defined slip, or attached to a bulkhead with no other docking structure.'
    },
    {
      q: 'What does FDEP charge for exemption verification versus permits?',
      a: 'Per the FDEP Dock Permitting in Florida fact sheet: online Self-Certification of exemption is free (not available in aquatic preserves); Exemption Verification is $100; a General Permit is $250; an Individual ERP is $420 (higher for 10 or more slips).'
    },
    {
      q: 'If my dock is exempt from an ERP, do I still need other approvals?',
      a: 'Yes. F.S. 403.813 says the exemptions do not relieve the need for state-owned submerged land authorization or local government requirements. You still need to confirm with FDEP and your city or county, and a local building permit is typically still required.'
    }
  ]
};
