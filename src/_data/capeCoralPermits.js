/**
 * Verified City of Cape Coral Marine Improvement permit summary.
 * Source: ArcGIS OpenData_Table FeatureServer/11 (Permit_Type = Marine Improvement).
 * Do not invent or alter these figures without re-querying the open data API.
 */
module.exports = {
  title: 'Cape Coral Dock & Boat-Lift Permit Leaderboard (2025-2026)',
  h1: 'Cape Coral dock & boat-lift permit leaderboard',
  description:
    'Cape Coral dock and boat-lift permit leaderboard from 1,849 Marine Improvement permits issued Dec 24, 2025 through Dec 17, 2026. Top contractors by volume, declared value and how to verify filings.',
  path: '/cape-coral-dock-permits/',
  dateStart: '2025-12-24',
  dateEnd: '2026-12-17',
  dateLabel: 'December 24, 2025 through December 17, 2026',
  totalPermits: 1849,
  source: {
    name: 'City of Cape Coral Open Data: Building Permits',
    layer: 'ArcGIS FeatureServer/11',
    apiUrl:
      'https://services1.arcgis.com/MZl3VrkZJOk1VhY4/arcgis/rest/services/OpenData_Table/FeatureServer/11',
    filter: "Permit_Type = 'Marine Improvement'",
    enerGovUrl:
      'https://energovweb.capecoral.gov/EnerGovProd/SelfService#/search',
    dbprUrl: 'https://www.myfloridalicense.com/wl11.asp'
  },
  categories: [
    {
      id: 'dock-lift',
      label: 'Dock & boat-lift construction / repair',
      permits: 830,
      pct: '44.9%',
      totalValue: 33770493,
      totalValueLabel: '$33,770,493',
      median: 30000,
      medianLabel: '$30,000',
      iqr: '$16,250 to $52,593',
      note: '13 of these 830 permits were owner-builder / unlisted contractor.'
    },
    {
      id: 'canopy',
      label: 'Removable boat-lift canopies & covers only',
      permits: 460,
      pct: '24.9%',
      totalValue: 4211313,
      totalValueLabel: '$4,211,313',
      median: 2490,
      medianLabel: '$2,490',
      iqr: null,
      note: 'Tracked separately: removable covers average far below dock/lift construction values.'
    },
    {
      id: 'seawall',
      label: 'Seawall / bulkhead / riprap only',
      permits: 524,
      pct: '28.3%',
      totalValue: 17620844,
      totalValueLabel: '$17,620,844',
      median: 14800,
      medianLabel: '$14,800',
      iqr: null,
      note: null
    },
    {
      id: 'other',
      label: 'Other / general marine improvement',
      permits: 35,
      pct: '1.9%',
      totalValue: null,
      totalValueLabel: null,
      median: null,
      medianLabel: null,
      iqr: null,
      note: null
    }
  ],
  dockContractors: [
    {
      rank: 1,
      name: 'HONC DOCKS LIFTS INC',
      permits: 133,
      medianLabel: '$46,052',
      totalLabel: '$6,654,674',
      latest: '2026-12-17',
      listing: '/listing/honc-docks-lifts-cape-coral/'
    },
    {
      rank: 2,
      name: 'WB WILLIAMSON BROS INC',
      permits: 131,
      medianLabel: '$39,966',
      totalLabel: '$5,729,932',
      latest: '2026-12-16',
      listing: '/listing/wb-williamson-bros-fort-myers/'
    },
    {
      rank: 3,
      name: 'STOKES MARINE INC',
      permits: 63,
      medianLabel: '$41,500',
      totalLabel: '$2,885,900',
      latest: '2026-12-10',
      listing: '/listing/stokes-marine-inc-fort-myers/'
    },
    {
      rank: 4,
      name: 'RUSNELL MARINE CONSTRUCTION INC',
      permits: 55,
      medianLabel: '$22,525',
      totalLabel: '$1,657,800',
      latest: '2026-12-17',
      listing: null
    },
    {
      rank: 5,
      name: 'EQUITY MARINE CONSTRUCTION LLC DBA HICKCOX BROTHERS MARINE',
      permits: 41,
      medianLabel: '$22,000',
      totalLabel: '$1,072,190',
      latest: '2026-12-15',
      listing: null
    },
    {
      rank: 6,
      name: 'AQUAMARINE CONSTRUCTION INC',
      permits: 36,
      medianLabel: '$32,350',
      totalLabel: '$1,414,540',
      latest: '2026-12-15',
      listing: '/listing/aquamarine-construction-inc-cape-coral/'
    },
    {
      rank: 7,
      name: 'CROCKER MARINE SERVICES INC',
      permits: 36,
      medianLabel: '$45,000',
      totalLabel: '$1,634,727',
      latest: '2026-12-03',
      listing: '/listing/crocker-marine-services-fort-myers/'
    },
    {
      rank: 8,
      name: 'COASTAL MARINE 18 LLC DBA COSTAL MARINE GROUP',
      permits: 31,
      medianLabel: '$32,050',
      totalLabel: '$1,211,528',
      latest: '2026-12-14',
      listing: null
    },
    {
      rank: 9,
      name: 'HOOKER MARINE CONSTRUCTION LLC',
      permits: 30,
      medianLabel: '$32,700',
      totalLabel: '$1,314,655',
      latest: '2026-12-17',
      listing: null
    },
    {
      rank: 10,
      name: 'H C CARPENTRY INC DBA HAWLEY CONSTRUCTION',
      permits: 29,
      medianLabel: '$26,515',
      totalLabel: '$852,509',
      latest: '2026-12-08',
      listing: null
    },
    {
      rank: 11,
      name: 'MAUNEY MARINE CONSTRUCTION LLC',
      permits: 21,
      medianLabel: '$27,000',
      totalLabel: '$496,725',
      latest: '2026-12-14',
      listing: null
    },
    {
      rank: 12,
      name: 'JORDANS CONSTRUCTION SERVICES INC',
      permits: 14,
      medianLabel: '$10,000',
      totalLabel: '$231,000',
      latest: '2026-12-10',
      listing: null
    },
    {
      rank: 13,
      name: 'Phoenix Marine Construction LLC',
      permits: 14,
      medianLabel: '$29,707',
      totalLabel: '$540,589',
      latest: '2026-11-18',
      listing: null
    },
    {
      rank: 14,
      name: 'WILLIAMSON AND SONS MARINE CONSTRUCTION INC',
      permits: 13,
      medianLabel: '$19,000',
      totalLabel: '$230,550',
      latest: '2026-12-03',
      listing: null
    },
    {
      rank: 15,
      name: 'FABRI TECH SCREEN ENCLOSURES LLC',
      permits: 13,
      medianLabel: '$30,000',
      totalLabel: '$411,000',
      latest: '2026-09-16',
      listing: null
    }
  ],
  canopyInstallers: [
    {
      rank: 1,
      name: 'COASTLINE MARCO LLC',
      permits: 239,
      medianLabel: '$2,285',
      totalLabel: '$579,710',
      latest: '2026-12-11'
    },
    {
      rank: 2,
      name: 'WATERWAY CANOPIES',
      permits: 130,
      medianLabel: '$7,137',
      totalLabel: '$991,099',
      latest: '2026-12-14'
    },
    {
      rank: 3,
      name: 'EQUITY MARINE CONSTRUCTION LLC DBA HICKCOX BROTHERS MARINE',
      permits: 34,
      medianLabel: '$19,000',
      totalLabel: '$1,035,228',
      latest: '2026-11-18'
    },
    {
      rank: 4,
      name: 'STOKES MARINE INC',
      permits: 26,
      medianLabel: '$10,000',
      totalLabel: '$1,121,925',
      latest: '2026-12-10'
    },
    {
      rank: 5,
      name: 'brandon Townsend',
      permits: 22,
      medianLabel: '$6,200',
      totalLabel: '$238,400',
      latest: '2026-05-05'
    }
  ],
  faq: [
    {
      q: 'What is a typical Cape Coral dock and boat-lift permit declared value?',
      a: 'Among 830 dock and boat-lift construction or repair permits issued in the past 12 months, the median declared value was $30,000. The interquartile range (25th to 75th percentile) ran from $16,250 to $52,593. Declared value is what the contractor reported on the permit, not a quote you will receive.'
    },
    {
      q: 'Do I need a Cape Coral permit for a boat lift or a removable canopy?',
      a: 'Cape Coral files boat-lift and removable canopy work under Marine Improvement permits. Removable boat-lift canopies and covers alone accounted for 460 of the 1,849 Marine Improvement permits in this window, with a median declared value of $2,490. Confirm current requirements with the city before work starts.'
    },
    {
      q: "How do I look up a contractor's Cape Coral permit history?",
      a: 'Search the City of Cape Coral EnerGov Citizen Self Service portal by contractor name or property address. Cross-check the contractor\'s Florida DBPR Marine Specialty or General Contractor license at myfloridalicense.com, then compare the permit work description (dock and pilings vs lift-only vs canopy cover).'
    },
    {
      q: 'How are dock permits different from seawall permits in Cape Coral?',
      a: 'Both appear under Marine Improvement in the open data. This page separates dock and boat-lift construction (830 permits) from seawall, bulkhead or riprap-only work (524 permits) and from removable canopy or cover-only permits (460). Scope on the permit matters when you compare contractors.'
    },
    {
      q: 'Does more Cape Coral dock permits mean a better contractor?',
      a: 'No. Permit counts show how often a contractor filed Marine Improvement work with the city in this date window. Volume is not an endorsement, rating or quality score. Verify license status, talk to references and compare written scopes before you hire.'
    }
  ]
};
