// Photo registry. Components reference photos by key, so swapping a select for
// its Drive original is one import here.
//
// Captions name the job type from the Drive folder name only. The town is
// never guessed: it renders as a CONFIRM slot until Ricardo supplies it
// (design/DESIGN-DEBT.md, "Photo gaps").
import type { ImageMetadata } from 'astro';
import twoStory from '@/assets/photos/rc-select-02-two-story-front.jpg';
import underlayment from '@/assets/photos/rc-select-03-underlayment.jpg';
import mansard from '@/assets/photos/rc-select-04-mansard-yard-sign.jpg';
import flat from '@/assets/photos/rc-select-05-flat-roof-membrane.jpg';
// 2026-10-19: originals from Ricardo's phone, sorted on Sam's Mac (MANIFEST.csv there).
import colonial from '@/assets/photos/rc-colonial-street.jpg';
import colonialHero from '@/assets/photos/rc-colonial-street-hero.jpg';
import colonialFront from '@/assets/photos/rc-colonial-front-porch.jpg';
import colonialGarage from '@/assets/photos/rc-colonial-garage-truck.jpg';
import colonialChimney from '@/assets/photos/rc-colonial-chimney-side.jpg';
import tanRidge from '@/assets/photos/rc-tan-townhouse-ridge-aerial.jpg';
import flatTpo from '@/assets/photos/rc-flat-tpo-membrane.jpg';
import proFlatRoof from '@/assets/photos/rc-ricardo-flat-roof.jpg';
import flatParapet from '@/assets/photos/rc-flat-tpo-parapet-corner.jpg';
import flatPipeBoots from '@/assets/photos/rc-flat-membrane-pipe-boots.jpg';
// 2026-12-06: Ricardo's Washington, DC flat roof edge repair (ADR-027 addendum).
// Phone photos from the "Roof repairs" folder Mario shared, EXIF and GPS stripped.
import flatDcEdgeBefore from '@/assets/photos/rc-flat-dc-edge-before.jpg';
import flatDcEdgeAfter from '@/assets/photos/rc-flat-dc-edge-after.jpg';
import proOnRoof from '@/assets/photos/rc-ricardo-on-roof.jpg';
import proYardSign from '@/assets/photos/rc-ricardo-front-yard-sign.jpg';
import redRidge from '@/assets/photos/rc-red-shingle-ridge-aerial.jpg';
import twoStoryWalk from '@/assets/photos/rc-two-story-front-walkway.jpg';
import newVsOld1 from '@/assets/photos/rc-new-roof-next-to-old-01.jpg';
import newVsOld2 from '@/assets/photos/rc-new-roof-next-to-old-02.jpg';
import crewRopes from '@/assets/photos/rc-crew-ropes.jpg';
import crewRidgeCap from '@/assets/photos/rc-crew-ridge-cap.jpg';
import crewSelfie from '@/assets/photos/rc-crew-selfie.jpg';
import underlaymentYardSign from '@/assets/photos/rc-underlayment-crew-yard-sign.jpg';
import underlaymentCertainteed from '@/assets/photos/rc-underlayment-certainteed.jpg';
import newDecking from '@/assets/photos/rc-new-decking.jpg';
import deckingCrew from '@/assets/photos/rc-decking-crew.jpg';
import shakeInstall from '@/assets/photos/rc-shake-shingle-install.jpg';
import mansardShakeFront from '@/assets/photos/rc-mansard-shake-front.jpg';
import mansardShakeYardSign from '@/assets/photos/rc-mansard-shake-front-yard-sign.jpg';
import mansardBrownYardSign from '@/assets/photos/rc-mansard-brown-corner-yard-sign.jpg';
import chimneyFlashing from '@/assets/photos/rc-chimney-flashing.jpg';
// 2026-10-30: Ricardo's Fairfax Station skylight job (ADR-021 addendum).
import fsSkylightBefore from '@/assets/photos/rc-fairfax-station-skylight-old-deck.jpg';
import fsSkylightAfter from '@/assets/photos/rc-fairfax-station-skylights-finished.jpg';
// 2026-12-29: Ricardo's Montclair skylight leak repair, sent through the job form (ADR-033).
import mcSkylightBefore from '@/assets/photos/rc-montclair-skylight-old-vent.jpg';
import mcSkylightDuring from '@/assets/photos/rc-montclair-skylight-curb-membrane.jpg';
import mcSkylightAfter from '@/assets/photos/rc-montclair-skylight-finished.jpg';
// 2026-12-16: Ricardo's Woodbridge job photos (Drive Media > Woodbridge, VA, uploaded Dec 4; ADR-029).
// Compass Circle is dated July 17, 2026 and Southgate Court Nov 20, 2023 in the camera data. No house numbers.
import wbCompassTruck from '@/assets/photos/rc-woodbridge-compass-circle-new-roof-truck.jpg';
import wbSouthgateRidge from '@/assets/photos/rc-woodbridge-southgate-court-new-ridge.jpg';
// 2026-12-30: February 2027 pages (ADR-034). Ricardo's Lake Ridge job (June 2023),
// his McLean TPO job (Shipman Lane, Sept 19 2026) and his Fairfax Hardie gables
// (Nov 2026, cropped so no house number shows). Metadata stripped.
import lrDecking from '@/assets/photos/rc-lake-ridge-roof-decking.jpg';
import lrFinished from '@/assets/photos/rc-lake-ridge-roof-finished.jpg';
import lrVents from '@/assets/photos/rc-lake-ridge-roof-new-vents.jpg';
import mcCrew from '@/assets/photos/rc-mclean-shipman-lane-crew-insulation.jpg';
import mcTrees from '@/assets/photos/rc-mclean-shipman-lane-insulation-trees.jpg';
import mcRoll from '@/assets/photos/rc-mclean-shipman-lane-tpo-roll.jpg';
import mcDrain from '@/assets/photos/rc-mclean-shipman-lane-tpo-finished-drain.jpg';
import ffxHardieWrap from '@/assets/photos/rc-fairfax-hardie-gables-house-wrap.jpg';
import ffxHardieDone from '@/assets/photos/rc-fairfax-hardie-gable-finished-trim.jpg';
// 2026-11-12: AI illustrations for the guide bodies (ADR-023 addendum). Never an
// RC job: captions end "(illustration)", job 'Illustration', out of the pool and
// the gallery. Swap for Ricardo's job photos as they arrive.
import guideCostTearoff from '@/assets/photos/guide-cost-tearoff.webp';
import guideCostDecking from '@/assets/photos/guide-cost-decking.webp';
import guideStormHail from '@/assets/photos/guide-storm-hail.webp';
import guideStormTarp from '@/assets/photos/guide-storm-tarp.webp';
import guideStormWind from '@/assets/photos/guide-storm-wind.webp';
import guideGuttersSagging from '@/assets/photos/guide-gutters-sagging.webp';
import guideGuttersInstall from '@/assets/photos/guide-gutters-install.webp';
import guideGuardsCover from '@/assets/photos/guide-guards-cover.webp';
import guideGuardsOverflow from '@/assets/photos/guide-guards-overflow.webp';
import guideRepairAging from '@/assets/photos/guide-repair-aging.webp';
import guideRepairFlashing from '@/assets/photos/guide-repair-flashing.webp';
import guideRepairMismatch from '@/assets/photos/guide-repair-mismatch.webp';
import guideInsuranceAdjuster from '@/assets/photos/guide-insurance-adjuster.webp';
import guideInsurancePhotos from '@/assets/photos/guide-insurance-photos.webp';
import guideLandmarkShingles from '@/assets/photos/guide-landmark-shingles.webp';
import guideLandmarkAlgae from '@/assets/photos/guide-landmark-algae.webp';
import guideGuttersCorner from '@/assets/photos/guide-gutters-corner.webp';
import guideGuardsCleaning from '@/assets/photos/guide-guards-cleaning.webp';
import guideInsuranceTree from '@/assets/photos/guide-insurance-tree.webp';
import guideSidingRepair from '@/assets/photos/guide-siding-repair-panels.webp';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  caption: string;
  /** Job type used by the projects gallery filter. */
  job: string;
  /** object-position for CSS cover crops (hero, service cards). */
  position: string;
  /**
   * Where the image service anchors a cropped derivative. Sharp only takes
   * keywords here, and the default 'centre' cuts through a standing person at
   * the chest in a landscape frame. Every photo with a person in it names
   * 'top' (or whichever edge the faces are nearest) so no crop ratio can take
   * a head off (master prompt v1.4 section 13).
   */
  focus?: 'top' | 'bottom' | 'left' | 'right';
  /**
   * A pre-cut 16:9 file for the desktop hero band. The image service only
   * takes keyword positions, so a portrait source would otherwise be cropped
   * through its middle (siding, not roof). The portrait stays for the 3:4
   * mobile crop.
   */
  heroSrc?: ImageMetadata;
  /** Town, once Ricardo confirms it. Null renders the CONFIRM slot. */
  town: string | null;
  /** False keeps a process or people shot out of the opening-photo pool (src/lib/rhythm.ts). */
  pool?: boolean;
  /** False keeps a photo out of the projects gallery (a before photo is not finished work). */
  gallery?: boolean;
}

export const photos = {
  colonial: {
    src: colonial,
    alt: 'New gray architectural shingle roof on a tan colonial home, seen from the street, a roof replacement by RC All Exteriors',
    caption: 'Shingle roof replacement, colonial home',
    job: 'Roof replacement',
    position: 'center 28%',
    heroSrc: colonialHero,
    town: null,
  },
  colonialFront: {
    src: colonialFront,
    alt: 'Front of a tan colonial home with a new gray architectural shingle roof and a covered porch',
    caption: 'Shingle roof replacement, colonial home, front',
    job: 'Roof replacement',
    position: 'center 35%',
    town: null,
  },
  colonialGarage: {
    src: colonialGarage,
    alt: 'Detached garage with a new gray shingle roof beside a white pickup truck',
    caption: 'Shingle roof replacement, garage',
    job: 'Roof replacement',
    position: 'center',
    town: null,
  },
  colonialChimney: {
    src: colonialChimney,
    alt: 'Side of a colonial home with a new gray shingle roof and brick chimney',
    caption: 'Shingle roof replacement, chimney side',
    job: 'Roof replacement',
    position: 'center 35%',
    town: null,
  },
  tanRidge: {
    src: tanRidge,
    alt: 'New tan architectural shingle roof on a brick townhouse, looking down the ridge',
    caption: 'Shingle roof replacement, townhouse',
    job: 'Roof replacement',
    position: 'center',
    town: null,
  },
  flatTpo: {
    src: flatTpo,
    alt: 'New white TPO membrane on a flat roof with a drain, installed by RC All Exteriors',
    caption: 'Flat roof, white TPO membrane',
    job: 'Commercial',
    position: 'center 60%',
    town: null,
  },
  flatParapet: {
    src: flatParapet,
    alt: 'White TPO membrane turned up and fastened at a parapet wall corner, installed by RC All Exteriors',
    caption: 'Flat roof, TPO flashed up a parapet wall',
    job: 'Commercial',
    position: 'center 55%',
    town: null,
  },
  flatPipeBoots: {
    src: flatPipeBoots,
    alt: 'Flat roof membrane with flashed pipe boots and a roof vent, beside a shingle roof, installed by RC All Exteriors',
    caption: 'Flat roof, pipe boots and vent flashed into the membrane',
    job: 'Commercial',
    position: 'center 45%',
    town: null,
  },
  flatDcEdgeBefore: {
    src: flatDcEdgeBefore,
    alt: 'Flat roof edge above a mansard, with the membrane held by a screwed-down termination bar and a gap opening along the edge',
    caption: 'Before: membrane held by a termination bar, no drip edge',
    job: 'Commercial',
    position: 'center',
    town: 'Washington, DC',
    pool: false,
    gallery: false,
  },
  flatDcEdgeAfter: {
    src: flatDcEdgeAfter,
    alt: 'Repaired flat roof edge with new white metal edge and the membrane sealed over it, above a slate mansard',
    caption: 'After: new metal edge with the membrane sealed over it',
    job: 'Commercial',
    position: 'center',
    town: 'Washington, DC',
    pool: false,
  },
  proFlatRoof: {
    src: proFlatRoof,
    alt: 'An RC All Exteriors professional on the roof during a flat roof installation',
    caption: 'On site, flat roof installation',
    job: 'Commercial',
    position: 'center 30%',
    focus: 'top',
    town: null,
    pool: false,
  },
  // Ricardo (Sam, 2026-10-23). Owner-adjacent slots use this one: About hero,
  // homepage Why us, inspection page. Still unnamed in the caption and alt.
  proOnRoof: {
    src: proOnRoof,
    alt: 'An RC All Exteriors professional walking a shingle roof during an inspection',
    caption: 'On the roof, inspection in progress',
    job: 'Roof replacement',
    position: 'center 30%',
    focus: 'top',
    town: null,
    pool: false,
  },
  // The person here is Ricardo's brother-in-law (Sam, 2026-10-23): fine in a
  // process row or a city page, never the About hero or beside the owner copy.
  proYardSign: {
    src: proYardSign,
    alt: 'An RC All Exteriors professional in front of a brick home with its new Brava synthetic shake mansard roof and the RC All Exteriors yard sign',
    caption: 'Finished Brava shake mansard roof, with the sign out front',
    job: 'Roof replacement',
    position: 'center 40%',
    focus: 'top',
    town: null,
    pool: false,
  },
  // A before photo (Sam, 2026-10-23): faded ridge cap, granule loss. It was
  // captioned as a finished replacement and used as the metal roofing hero.
  // Kept for a future case study's before-and-after; nowhere else.
  redRidge: {
    src: redRidge,
    alt: 'Worn red three-tab shingle roof with a faded ridge cap, photographed from the ridge before replacement',
    caption: 'Before: a worn red shingle roof at inspection',
    job: 'Roof replacement',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  twoStoryWalk: {
    src: twoStoryWalk,
    alt: 'Front walkway of a brick two-story home with a new gray shingle roof',
    caption: 'Shingle roof replacement, two-story home, front',
    job: 'Roof replacement',
    position: 'center 40%',
    town: null,
  },
  fsSkylightBefore: {
    src: fsSkylightBefore,
    alt: 'Old skylight on bare roof decking with water stains below it, before replacement',
    caption: 'Before: water damage around the old skylight',
    job: 'Roof replacement',
    position: 'center',
    town: 'Fairfax Station',
  },
  fsSkylightAfter: {
    src: fsSkylightAfter,
    alt: 'Finished architectural shingle roof with a new VELUX skylight on a wooded lot',
    caption: 'After: new roof and VELUX solar-powered venting skylights',
    job: 'Roof replacement',
    position: 'center',
    town: 'Fairfax Station',
  },
  mcSkylightBefore: {
    src: mcSkylightBefore,
    alt: 'Old brown roof vent sitting right against the top of a VELUX skylight on a shingle roof, before the repair',
    caption: 'Before: the old vent sat right against the top of the skylight',
    job: 'Roof repair',
    position: 'center',
    town: 'Montclair',
    gallery: false,
  },
  mcSkylightDuring: {
    src: mcSkylightDuring,
    alt: 'Skylight opening with its curb wrapped in white waterproof membrane and new plywood beside it, during the repair',
    caption: 'During: new plywood, and the curb wrapped in waterproof membrane',
    job: 'Roof repair',
    position: 'center',
    town: 'Montclair',
    gallery: false,
  },
  mcSkylightAfter: {
    src: mcSkylightAfter,
    alt: 'VELUX skylight with a new flashing kit, new shingles around it and new roof vents set clear of it',
    caption: 'After: new flashing kit, new shingles, and vents set clear of the skylight',
    job: 'Roof repair',
    position: 'center',
    town: 'Montclair',
  },
  wbCompassTruck: {
    src: wbCompassTruck,
    alt: 'RC All Exteriors truck parked in front of a brick two-story home in Woodbridge with its new dark shingle roof',
    caption: 'New roof on Compass Circle, Woodbridge, July 2026',
    job: 'Roof replacement',
    position: 'center 62%',
    town: 'Woodbridge',
  },
  lrFinished: {
    src: lrFinished,
    alt: 'New CertainTeed Landmark shingle roof in Weathered Wood on a Lake Ridge, Virginia townhouse, with a ridge vent and new flashing at the shared wall',
    caption: 'New Weathered Wood roof on a Lake Ridge townhouse, June 2023',
    job: 'Roof replacement',
    position: 'center',
    town: 'Lake Ridge',
  },
  lrDecking: {
    src: lrDecking,
    alt: 'Old roofing torn off down to the wood decking on a Lake Ridge, Virginia townhouse, with bundles of CertainTeed Landmark shingles stacked on the roof',
    caption: 'Morning of the job: old roof off, Landmark shingles on the deck, Lake Ridge',
    job: 'Roof replacement',
    position: 'center',
    town: 'Lake Ridge',
    pool: false,
    gallery: false,
  },
  lrVents: {
    src: lrVents,
    alt: 'New Weathered Wood shingles, ridge vent, attic fan and roof vents on a Lake Ridge, Virginia townhouse roof',
    caption: 'Late afternoon, same day: new shingles, ridge vent, attic fan and roof vents',
    job: 'Roof replacement',
    position: 'center',
    town: 'Lake Ridge',
  },
  mcCrew: {
    src: mcCrew,
    alt: 'Crew of four fastening gray insulation boards over new sheathing on a large flat roof in McLean',
    caption: 'Our crew on Shipman Lane, McLean, 8:17 am, September 19, 2026',
    job: 'Flat roof',
    position: 'center',
    focus: 'top',
    town: 'McLean',
    pool: false,
    gallery: false,
  },
  mcTrees: {
    src: mcTrees,
    alt: 'Insulation boards going down over new wood sheathing on a flat roof with tall trees behind',
    caption: 'Same McLean roof, 8:20 am',
    job: 'Flat roof',
    position: 'center',
    town: 'McLean',
    pool: false,
    gallery: false,
  },
  mcRoll: {
    src: mcRoll,
    alt: 'Roll of white TPO membrane laid out across fastened insulation boards on a McLean flat roof',
    caption: '3:07 pm, the same day: insulation fastened, a roll of white TPO laid out',
    job: 'Flat roof',
    position: 'center',
    town: 'McLean',
    pool: false,
    gallery: false,
  },
  mcDrain: {
    src: mcDrain,
    alt: 'Finished white TPO flat roof with a roof drain strainer and a scupper at the wall',
    caption: '5:20 pm: finished membrane, a strainer on the roof drain and a scupper at the wall',
    job: 'Flat roof',
    position: 'center',
    town: 'McLean',
  },
  ffxHardieWrap: {
    src: ffxHardieWrap,
    alt: 'Townhouse gables wrapped in house wrap before new fiber cement siding goes on, brick walls below',
    caption: 'Fairfax townhouse gables in house wrap, before the Hardie plank, November 2026',
    job: 'Siding',
    position: 'center',
    town: 'Fairfax',
    pool: false,
    gallery: false,
  },
  ffxHardieDone: {
    src: ffxHardieDone,
    alt: 'Finished gable with new Hardie lap siding and new white trim on a brick townhouse in Fairfax',
    caption: 'Same Fairfax townhouse: Hardie plank on the gable, new trim and soffit',
    job: 'Siding',
    position: 'center',
    town: 'Fairfax',
  },
  wbSouthgateRidge: {
    src: wbSouthgateRidge,
    alt: 'New gray architectural shingles and ridge cap on a Woodbridge home, looking down the street from the roof',
    caption: 'New shingles and ridge cap on Southgate Court, Woodbridge, November 2023',
    job: 'Roof replacement',
    position: 'center',
    town: 'Woodbridge',
  },
  newVsOld1: {
    src: newVsOld1,
    alt: 'New light gray shingle roof on a townhouse beside the neighbor\'s worn brown roof',
    caption: 'New roof beside the old one, townhouse',
    job: 'Roof replacement',
    position: 'center',
    town: null,
    pool: false,
  },
  newVsOld2: {
    src: newVsOld2,
    alt: 'New light gray shingles meeting the neighbor\'s old brown shingles at the party wall',
    caption: 'New roof beside the old one, townhouse',
    job: 'Roof replacement',
    position: 'center',
    town: null,
    pool: false,
  },
  crewRopes: {
    src: crewRopes,
    alt: 'RC All Exteriors crew tied off with safety lines while installing ridge cap on a townhouse',
    caption: 'Crew on the ridge, safety lines on',
    job: 'Roof replacement',
    position: 'center 40%',
    focus: 'top',
    town: null,
    pool: false,
  },
  crewRidgeCap: {
    src: crewRidgeCap,
    alt: 'Two RC All Exteriors roofers nailing ridge cap shingles on a townhouse roof',
    caption: 'Installing ridge cap',
    job: 'Roof replacement',
    position: 'center 30%',
    focus: 'top',
    town: null,
    pool: false,
  },
  crewSelfie: {
    src: crewSelfie,
    alt: 'Two RC All Exteriors crew members in company shirts at a finished job',
    caption: 'The RC All Exteriors crew',
    job: 'Roof replacement',
    position: 'center 30%',
    focus: 'top',
    town: null,
    pool: false,
  },
  underlaymentYardSign: {
    src: underlaymentYardSign,
    alt: 'Brick home under CertainTeed underlayment with the crew unloading materials and the RC All Exteriors yard sign out front',
    caption: 'Mansard roof replacement in progress, CertainTeed underlayment down and materials arriving',
    job: 'Roof replacement',
    position: 'center 45%',
    focus: 'bottom',
    town: null,
    pool: false,
  },
  underlaymentCertainteed: {
    src: underlaymentCertainteed,
    alt: 'CertainTeed RoofRunner synthetic underlayment laid over new decking on a townhouse roof',
    caption: 'CertainTeed underlayment going down',
    job: 'Roof replacement',
    position: 'center',
    town: null,
    pool: false,
  },
  newDecking: {
    src: newDecking,
    alt: 'New plywood decking replacing rotted sheets on a roof before underlayment',
    caption: 'Rotted decking replaced before the new roof goes on, up to five sheets included',
    job: 'Roof replacement',
    position: 'center',
    town: null,
    pool: false,
  },
  deckingCrew: {
    src: deckingCrew,
    alt: 'Roofer fitting new plywood decking on a roof',
    caption: 'Replacing decking',
    job: 'Roof replacement',
    position: 'center 40%',
    focus: 'top',
    town: null,
    pool: false,
  },
  shakeInstall: {
    src: shakeInstall,
    alt: 'Roofer installing Brava synthetic shake on a mansard roof',
    caption: 'Brava synthetic shake going on, mansard roof replacement',
    job: 'Roof replacement',
    position: 'center',
    focus: 'bottom',
    town: null,
    pool: false,
  },
  mansardShakeFront: {
    src: mansardShakeFront,
    alt: 'Brick home with a new Brava synthetic shake mansard roof',
    caption: 'Mansard roof replacement, Brava synthetic shake',
    job: 'Roof replacement',
    position: 'center 40%',
    town: null,
  },
  mansardShakeYardSign: {
    src: mansardShakeYardSign,
    alt: 'Brick home with a new Brava synthetic shake mansard roof and the RC All Exteriors yard sign by the azaleas',
    caption: 'Mansard roof replacement, Brava synthetic shake, finished',
    job: 'Roof replacement',
    position: 'center 45%',
    town: null,
  },
  mansardBrownYardSign: {
    src: mansardBrownYardSign,
    alt: 'Brick townhouse with a new dark brown mansard roof and the RC All Exteriors yard sign',
    caption: 'Mansard roof replacement, brick townhouse',
    job: 'Roof replacement',
    position: 'center 40%',
    town: null,
  },
  chimneyFlashing: {
    src: chimneyFlashing,
    alt: 'New step flashing and counter flashing where a brick chimney meets light gray shingles',
    caption: 'Chimney flashing on a finished roof',
    job: 'Roof repair',
    position: 'center',
    town: null,
    pool: false,
  },
  twoStory: {
    src: twoStory,
    alt: 'New gray-brown shingle roof on a two-story home, a roof replacement by RC All Exteriors',
    caption: 'Shingle roof replacement, two-story home',
    job: 'Roof replacement',
    position: 'center',
    town: null,
  },
  underlayment: {
    src: underlayment,
    alt: 'Roof replacement in progress: old shingles removed and new underlayment going down',
    caption: 'Roof replacement in progress, underlayment',
    job: 'Roof replacement',
    position: 'center',
    town: null,
  },
  mansard: {
    src: mansard,
    alt: 'Mansard roof replacement on a brick townhouse, with an RC All Exteriors yard sign out front',
    caption: 'Mansard roof replacement, brick townhouse',
    job: 'Roof replacement',
    position: 'center',
    town: null,
  },
  flat: {
    src: flat,
    alt: 'White membrane flat roof installed by RC All Exteriors',
    caption: 'Flat roof, white membrane',
    job: 'Commercial',
    position: 'center',
    town: null,
  },
  guideCostTearoff: {
    src: guideCostTearoff,
    alt: "Roofers tearing off old shingles down to the decking on a brick colonial with a hip roof",
    caption: "A full tear-off on a hip roof with valleys and a dormer (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideCostDecking: {
    src: guideCostDecking,
    alt: "Rotted roof decking being replaced with a new plywood sheet",
    caption: "Rotted decking replaced during a re-roof (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideStormHail: {
    src: guideStormHail,
    alt: "Hail impact marks on gray asphalt shingles with hailstones on the roof",
    caption: "Hail bruising where granules were knocked off (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideStormTarp: {
    src: guideStormTarp,
    alt: "Blue emergency tarp secured over a damaged section of a shingle roof",
    caption: "An emergency tarp keeps water out until the repair (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideStormWind: {
    src: guideStormWind,
    alt: "House with missing shingles along the roof edge and shingle pieces on the lawn after a windstorm",
    caption: "Wind damage: missing shingles at the edges and ridge (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideGuttersSagging: {
    src: guideGuttersSagging,
    alt: "Old gutter sagging away from a rotted fascia board with water stains below",
    caption: "A gutter pulling away from rotted fascia (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideGuttersInstall: {
    src: guideGuttersInstall,
    alt: "Worker on a ladder installing a white seamless gutter along a fascia board",
    caption: "Seamless gutter installation (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideGuardsCover: {
    src: guideGuardsCover,
    alt: "Perforated metal gutter cover with oak leaves and pine needles on top",
    caption: "A perforated metal gutter cover (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideGuardsOverflow: {
    src: guideGuardsOverflow,
    alt: "Gutter clogged with leaves overflowing during heavy rain",
    caption: "A clogged gutter overflowing in a downpour (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideSidingRepair: {
    src: guideSidingRepair,
    alt: 'A worker replacing cracked siding panels on the wall of a house',
    caption: 'Cracked panels being replaced, a repair and not a full replacement (illustration)',
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideRepairAging: {
    src: guideRepairAging,
    alt: "Aging shingles with curled edges, granule loss and moss",
    caption: "Signs of a roof near the end of its life (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideRepairFlashing: {
    src: guideRepairFlashing,
    alt: "Roofer inspecting chimney flashing with a flashlight",
    caption: "Checking the flashing around a chimney (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideRepairMismatch: {
    src: guideRepairMismatch,
    alt: "Patch of newer shingles that don't match the faded roof around them",
    caption: "A patch that doesn't match the original shingles (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideInsuranceAdjuster: {
    src: guideInsuranceAdjuster,
    alt: "Homeowner and insurance adjuster looking up at a storm-damaged roof",
    caption: "The adjuster decides repair or replacement (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideInsurancePhotos: {
    src: guideInsurancePhotos,
    alt: "Phone photographing a dented gutter and broken shingles after a storm",
    caption: "Photograph everything before you file (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideLandmarkShingles: {
    src: guideLandmarkShingles,
    alt: "Close-up of dark gray architectural shingles showing their layered tabs",
    caption: "Architectural shingles up close (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideLandmarkAlgae: {
    src: guideLandmarkAlgae,
    alt: "Black algae streaks on a shaded asphalt shingle roof",
    caption: "Algae streaks on a shaded north-facing roof (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideGuttersCorner: {
    src: guideGuttersCorner,
    alt: "New white seamless gutter corner and downspout on a house",
    caption: "A seamless gutter corner and downspout outlet (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideGuardsCleaning: {
    src: guideGuardsCleaning,
    alt: "Gloved hand scooping wet leaves out of a gutter",
    caption: "Cleaning packed leaves out of an unguarded gutter (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
  guideInsuranceTree: {
    src: guideInsuranceTree,
    alt: "Fallen tree limb lying across a damaged shingle roof",
    caption: "Sudden damage like a fallen limb is what policies usually cover (illustration)",
    job: 'Illustration',
    position: 'center',
    town: null,
    pool: false,
    gallery: false,
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

// The LCP element per route (master prompt section 13). Base.astro preloads
// this image and Hero.astro renders it, both from this one map, so the preload
// can never point at a different file than the hero. 'text' means the page has
// no hero photo and its LCP is the H1, which the font preload covers.
export const LCP_MAP: Record<string, PhotoKey | 'text'> = {
  '/': 'colonial',
  '/roof-replacement/': 'twoStory',
  '/roof-repair/': 'tanRidge',
  '/storm-damage-roof-repair/': 'twoStoryWalk',
  '/insurance-claims/': 'proOnRoof',
  '/emergency-roof-repair/': 'underlayment',
  '/free-roof-inspection/': 'mansardShakeYardSign',
  '/certainteed-roofing/': 'colonialFront',
  '/metal-roofing/': 'tanRidge',
  '/commercial-roofing/': 'flatTpo',
  '/flat-roof-repair/': 'flat',
  '/skylights/': 'twoStory',
  '/windows-doors/': 'mansard',
  '/gutters/': 'colonialChimney',
  '/siding/': 'mansardShakeFront',
  '/service-areas/fairfax-va/': 'colonialFront',
  '/service-areas/springfield-va/': 'twoStory',
  '/service-areas/lorton-va/': 'mansardBrownYardSign',
  '/service-areas/alexandria-va/': 'tanRidge',
  '/service-areas/fairfax-station-va/': 'colonialChimney',
  '/service-areas/arlington-va/': 'newVsOld1',
  // January pages (ADR-026).
  '/service-areas/woodbridge-va/': 'newVsOld2',
  '/service-areas/lake-ridge-va/': 'lrFinished',
  '/service-areas/mclean-va/': 'mcCrew',
  '/guides/how-long-does-a-roof-replacement-take/': 'text',
  '/guides/siding-replacement-cost/': 'text',
  '/roof-leak-repair/': 'chimneyFlashing',
  '/brava-cedar-shake/': 'mansardShakeYardSign',
  // Guides open on a text hero; the H1 is the LCP (ADR-018).
  '/resources/': 'text',
  '/guides/does-insurance-cover-roof-replacement/': 'text',
  '/guides/certainteed-landmark-shingles/': 'text',
  '/guides/gutter-guards-cost/': 'text',
  '/guides/roof-repair-or-replacement/': 'text',
  '/guides/roof-replacement-cost/': 'text',
  '/guides/storm-damage-checklist/': 'text',
  '/guides/gutter-installation-cost/': 'text',
  '/guides/roof-leak-repair-cost/': 'text',
  '/guides/roof-wind-damage/': 'text',
  '/guides/brava-vs-cedar-shake/': 'text',
  '/services/': 'text',
  '/service-areas/': 'text',
  '/warranty/': 'text',
  '/financing/': 'text',
  '/about/': 'text',
  '/contact/': 'text',
  '/reviews/': 'text',
  '/projects/': 'text',
  '/privacy-policy/': 'text',
  '/terms/': 'text',
  '/sms-terms/': 'text',
  '/thank-you/': 'text',
  '/404/': 'text',
};
