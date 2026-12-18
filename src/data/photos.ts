import type { ImageMetadata } from 'astro';
import basilKratkyJar from '../assets/photos/basil-kratky-jar.jpg';
import beakerMeasure from '../assets/photos/beaker-measure.jpg';
import bokChoyIndoorUnit from '../assets/photos/bok-choy-indoor-unit.jpg';
import butterheadLettuceHands from '../assets/photos/butterhead-lettuce-hands.jpg';
import cuttingInWater from '../assets/photos/cutting-in-water.jpg';
import diyPvcNftFrame from '../assets/photos/diy-pvc-nft-frame.jpg';
import dwcNetPotRoots from '../assets/photos/dwc-net-pot-roots.jpg';
import labGlassware from '../assets/photos/lab-glassware.jpg';
import ledLettuceSeedlings from '../assets/photos/led-lettuce-seedlings.jpg';
import lettuceChannelNetPot from '../assets/photos/lettuce-channel-net-pot.jpg';
import lettuceNetPotsClay from '../assets/photos/lettuce-net-pots-clay.jpg';
import meterProbe from '../assets/photos/meter-probe.jpg';
import redVeinedChard from '../assets/photos/red-veined-chard.jpg';
import seedlingsFloatingRaft from '../assets/photos/seedlings-floating-raft.jpg';
import seedlingsRootsHand from '../assets/photos/seedlings-roots-hand.jpg';
import strawberriesGutter from '../assets/photos/strawberries-gutter.jpg';
import strawberriesHangingClose from '../assets/photos/strawberries-hanging-close.jpg';
import strawberriesHangingRows from '../assets/photos/strawberries-hanging-rows.jpg';
import systemsHomeNftLights from '../assets/photos/systems-home-nft-lights.jpg';
import systemsHomeNftLightsTall from '../assets/photos/systems-home-nft-lights-tall.jpg';
import testTubeCuttings from '../assets/photos/test-tube-cuttings.jpg';
import tomatoTruss from '../assets/photos/tomato-truss.jpg';
import tomatoesHighWire from '../assets/photos/tomatoes-high-wire.jpg';
import towerGardenGreens from '../assets/photos/tower-garden-greens.jpg';
import towerLettuceCloseup from '../assets/photos/tower-lettuce-closeup.jpg';
import towerPinkLed from '../assets/photos/tower-pink-led.jpg';
import waterPourGlass from '../assets/photos/water-pour-glass.jpg';
import youngTomatoPlant from '../assets/photos/young-tomato-plant.jpg';

/**
 * Every photo here is either an owner photo (taken by Najeeb of his own plants,
 * added with `ownerPhoto`, credited "Photo: Najeeb") or was downloaded from
 * Unsplash under the free Unsplash License (no Unsplash+ images). Credit the
 * photographer wherever the photo appears. Owner photos must be straight from
 * the camera: never AI-generated or AI-altered.
 * To add a photo: save a 1600x900 JPEG crop to src/assets/photos/, import it
 * above, and add an entry with honest alt text that describes what is visible.
 */
export interface SitePhoto {
  image: ImageMetadata;
  alt: string;
  photographer: string;
  username: string;
  /** True for Najeeb's own photos; credited to his author page, not Unsplash. */
  owner?: boolean;
}

const photo = (image: ImageMetadata, alt: string, photographer: string, username: string): SitePhoto => ({
  image,
  alt,
  photographer,
  username,
});

const ownerPhoto = (image: ImageMetadata, alt: string): SitePhoto => ({
  image,
  alt,
  photographer: 'Najeeb',
  username: 'najeeb',
  owner: true,
});

export const photos = {
  // Owner photo, 2026-12-08: Najeeb's basil in a Kratky jar; he confirmed it is straight from his camera.
  'basil-kratky-jar': ownerPhoto(basilKratkyJar, 'Basil in a glass Kratky jar on a worn wooden table by a window, white roots hanging into clear water'),
  'beaker-measure': photo(beakerMeasure, 'A gloved hand holding a measuring beaker of clear liquid', 'RephiLe water', 'revolution_in_filtration'),
  'bok-choy-indoor-unit': photo(bokChoyIndoorUnit, 'A hand reaching toward bok choy growing from a white indoor growing unit', 'Ona Creative', 'onacreative'),
  'butterhead-lettuce-hands': photo(butterheadLettuceHands, 'Hands cupping heads of butterhead lettuce in a dense planting', 'PHÚC LONG', 'phuclong'),
  'cutting-in-water': photo(cuttingInWater, 'A sprouted seed growing roots in a clear glass of water', 'Suri Huang', 'fukayamamo'),
  'diy-pvc-nft-frame': photo(diyPvcNftFrame, 'Overhead view of a pipe-frame hydroponic system planted with lettuce and herbs', 'Tasha Kostyuk', 'tashakostyuk'),
  'dwc-net-pot-roots': photo(dwcNetPotRoots, 'A grower lifts a net pot to show the long white roots that grew into the water below', 'Gabriella Clare Marino', 'gabiontheroad'),
  'lab-glassware': photo(labGlassware, 'Clear laboratory beakers and a flask on a white bench', 'Hans Reniers', 'hansreniers'),
  'led-lettuce-seedlings': photo(ledLettuceSeedlings, 'Lettuce seedlings growing under a bar of LED grow lights', 'Laura Geror', 'laura_geror'),
  'lettuce-channel-net-pot': photo(lettuceChannelNetPot, 'A young lettuce plant in a net pot set into a hydroponic growing channel', 'Mor Shani', 'morsha'),
  'lettuce-net-pots-clay': photo(lettuceNetPotsClay, 'Green and red lettuce growing in mesh net pots filled with clay pebbles', 'Mor Shani', 'morsha'),
  'meter-probe': photo(meterProbe, 'A gloved hand holding a digital meter probe', 'Shedrack Salami', 'xtrovarts'),
  'red-veined-chard': photo(redVeinedChard, 'Chard leaves with bright red stems and veins growing indoors', 'Sharat Arackal', 'sharat_arackal'),
  'seedlings-floating-raft': photo(seedlingsFloatingRaft, 'Young seedlings standing above a shallow, glistening water surface', 'Elly M', 'ellyendeavours'),
  'seedlings-roots-hand': photo(seedlingsRootsHand, 'A hand holding young seedlings with their roots and growing plugs exposed', 'Zoe Richardson', 'farmsteadphoto'),
  'strawberries-gutter': photo(strawberriesGutter, 'Ripe strawberries hanging over the edge of a raised growing gutter', 'Soo Ann Woon', 'woonsa'),
  'strawberries-hanging-close': photo(strawberriesHangingClose, 'Ripe and unripe strawberries hanging from plants in a raised greenhouse gutter', 'V U', 'vulgism'),
  'strawberries-hanging-rows': photo(strawberriesHangingRows, 'Rows of strawberry plants in elevated gutters with ripe fruit hanging down', 'V U', 'vulgism'),
  'systems-home-nft-lights': photo(systemsHomeNftLights, 'Leafy greens and herbs growing in white channels on shelves lit by LED grow lights', 'Tasha Kostyuk', 'tashakostyuk'),
  'systems-home-nft-lights-tall': photo(systemsHomeNftLightsTall, 'Leafy greens and herbs growing in white channels on shelves lit by LED grow lights', 'Tasha Kostyuk', 'tashakostyuk'),
  'test-tube-cuttings': photo(testTubeCuttings, 'Plant cuttings rooting in a row of hanging glass test tubes', 'Reza Madani', 'qarqa_'),
  'tomato-truss': photo(tomatoTruss, 'A truss of ripening tomatoes on the vine in a greenhouse', 'Fernanda Martinez', 'fermtz05'),
  'tomatoes-high-wire': photo(tomatoesHighWire, 'Long rows of vine tomatoes trained up high wires in a greenhouse', 'George Dagerotip', 'dagerotip'),
  'tower-garden-greens': photo(towerGardenGreens, 'Lettuce and greens growing from the pockets of a white vertical tower garden', 'Nadine Primeau', 'nadineprimeau'),
  'tower-lettuce-closeup': photo(towerLettuceCloseup, 'Young lettuce leaves spilling from the pockets of a white vertical growing tower', 'Nadine Primeau', 'nadineprimeau'),
  'tower-pink-led': photo(towerPinkLed, 'Red lettuce growing on a vertical tower lit by pink LED grow lights', 'Mick Haupt', 'rocinante_11'),
  'water-pour-glass': photo(waterPourGlass, 'Water pouring into a clear glass', 'KOBU Agency', 'kobuagency'),
  'young-tomato-plant': photo(youngTomatoPlant, 'A young tomato plant growing in a raised bed', 'Markus Spiske', 'markusspiske'),
} satisfies Record<string, SitePhoto>;

export type PhotoKey = keyof typeof photos;

/** Hero photo for each published guide, keyed by route. */
export const guidePhotoKeys: Record<string, PhotoKey> = {
  'indoor-hydroponic-systems-for-home': 'systems-home-nft-lights',
  'hydroponic-systems-for-beginners': 'lettuce-net-pots-clay',
  'indoor-hydroponic-system-kits': 'tower-garden-greens',
  'deep-water-culture-hydroponics': 'dwc-net-pot-roots',
  'diy-hydroponic-system-for-beginners': 'diy-pvc-nft-frame',
  'hydroponic-strawberries': 'strawberries-gutter',
  'nft-hydroponic-strawberries': 'strawberries-hanging-rows',
  'hydroponic-lettuce': 'butterhead-lettuce-hands',
  'hydroponic-lettuce-systems': 'lettuce-channel-net-pot',
  'hydroponic-lettuce-seeds': 'led-lettuce-seedlings',
  'hydroponic-tomatoes': 'tomato-truss',
  'hydroponic-tomato-seeds': 'young-tomato-plant',
  'hydroponic-nutrients': 'meter-probe',
  'hydroponic-nutrient-solution': 'lab-glassware',
  'organic-hydroponic-nutrients': 'seedlings-roots-hand',
  'hydroponic-nutrients-for-home-growers': 'seedlings-floating-raft',
  'powder-vs-liquid-hydroponic-nutrients': 'water-pour-glass',
  'hydroponic-nutrients-for-vegetables': 'red-veined-chard',
  'hydroponic-nutrients-for-tomatoes': 'tomatoes-high-wire',
  'how-to-mix-hydroponic-nutrients': 'beaker-measure',
  'masterblend-hydroponic-nutrients': 'test-tube-cuttings',
  'general-hydroponics-nutrients': 'cutting-in-water',
  'hydroponic-systems-for-sale': 'tower-pink-led',
  'hydroponic-system-for-home-growers': 'tower-lettuce-closeup',
  'smart-indoor-hydroponic-systems': 'bok-choy-indoor-unit',
  'hydroponic-tower-garden': 'tower-garden-greens',
  // Owner photo: Najeeb's basil growing Kratky-style in a jar.
  'hydroponic-basil': 'basil-kratky-jar',
  'kratky-hydroponics': 'basil-kratky-jar',
  // No photo of a pH meter in the registry yet; a measuring beaker until an owner or Unsplash photo is added.
  'hydroponic-ph-meter': 'beaker-measure',
  // A seed rooting in a glass of water: plant growth without soil, the page's subject.
  'what-is-hydroponics': 'cutting-in-water',
  // A lettuce plant in a growing channel: one of the system types the page compares.
  'types-of-hydroponic-systems': 'lettuce-channel-net-pot',
  // Leafy greens and herbs in white NFT-style channels under LED lights: a home NFT system.
  'nft-hydroponic-system': 'systems-home-nft-lights',
  // Lettuce in net pots of expanded clay pebbles, the medium Illinois and Oregon State name for ebb and flow; no flood-tray photo in the registry yet.
  'ebb-and-flow-hydroponics': 'lettuce-net-pots-clay',
  // Vine tomatoes trained up high wires: the indeterminate, single-stem crop Dutch buckets are built for; no bucket photo in the registry yet.
  'dutch-bucket-hydroponics': 'tomatoes-high-wire',
  // A truss of greenhouse tomatoes, the long-season media crop drip systems are mostly used for; no drip-emitter photo in the registry yet.
  'drip-hydroponic-system': 'tomato-truss',
  // Long white roots hanging below a lifted net pot: the bare root zone aeroponics mists and water culture submerges; no misting-chamber photo in the registry yet.
  'aeroponics-vs-hydroponics': 'dwc-net-pot-roots',
  // Seedlings above a still water surface: the stored solution this guide sizes; no reservoir photo in the registry yet.
  'hydroponic-reservoir-size': 'seedlings-floating-raft',
  // A pipe-frame system with lettuce and herbs: the channels and plumbing a recirculating pump feeds; no pump photo in the registry yet.
  'hydroponic-water-pumps': 'diy-pvc-nft-frame',
  // Long white roots lifted from aerated water: the root health a DWC air pump protects; no air pump or air stone photo in the registry yet.
  'air-pump-for-dwc-hydroponics': 'dwc-net-pot-roots',
  // Lettuce in mesh net pots filled with expanded clay pebbles: one of the media the page compares; no rockwool or coir photo in the registry yet.
  'hydroponic-growing-media': 'lettuce-net-pots-clay',
  // A grower lifts a net pot to show the roots that grew through its slots into the water: the part the page is about.
  'hydroponic-net-pots': 'dwc-net-pot-roots',
  // Seedlings held with their roots and growing plugs exposed: the starter-plug role rockwool and coir share; no rockwool cube or coir brick photo in the registry yet.
  // Lettuce in net pots of expanded clay pebbles: the medium this page covers.
  'leca-hydroponics': 'lettuce-net-pots-clay',
  'rockwool-vs-coco-coir': 'seedlings-roots-hand',
  // A young tomato plant, a close relative grown the same way (staked, fruiting, long season); no pepper photo in the registry yet.
  'hydroponic-peppers': 'young-tomato-plant',
  // Vine crops trained up high wires: the same string-and-wire training this page describes; no cucumber photo in the registry yet.
  'hydroponic-cucumbers': 'tomatoes-high-wire',
  // Dense young seedlings under an LED bar: the nearest registry match to a microgreen tray; no microgreens photo yet.
  'hydroponic-microgreens': 'led-lettuce-seedlings',
  // Leafy greens and herbs in white channels under LED lights: a home herb system; no single-herb close-up in the registry yet.
  'best-herbs-for-hydroponics': 'systems-home-nft-lights',
  'hydroponic-kale': 'red-veined-chard',
  // Leafy greens in tower pockets: the nearest registry match to a spinach crop; no spinach photo yet.
  'hydroponic-spinach': 'tower-garden-greens',
  // Long white roots under a net pot: a DWC plant like the green onion setup; no green onion photo in the registry yet.
  'hydroponic-green-onions': 'dwc-net-pot-roots',
  // Leafy greens and herbs in NFT channels under LEDs: the system type of the Iowa State cilantro trial; no cilantro photo in the registry yet.
  'hydroponic-cilantro': 'systems-home-nft-lights',
  // Cuttings rooting in glass tubes: mint is grown from rooted cuttings; no mint photo in the registry yet.
  'hydroponic-mint': 'test-tube-cuttings',
  // Ripe and unripe fruit hanging from a raised gutter: shows fruit load per plant; no home-grow strawberry photo yet.
  'hydroponic-strawberry-yield': 'strawberries-hanging-close',
  // Ripe strawberries over a raised growing gutter: a fed, fruiting hydroponic crop; no home-grow strawberry photo yet.
  'hydroponic-strawberry-nutrient-schedule': 'strawberries-gutter',
  // Butterhead lettuce heads, the lettuce type in both pH and EC trials cited; no home-grow photo yet.
  'hydroponic-lettuce-ph-ec': 'butterhead-lettuce-hands',
  // A truss of ripening greenhouse tomatoes: the fruit whose size, sugars and color this guide's EC trials measure; no home-grow photo yet.
  'hydroponic-tomato-ph-ec': 'tomato-truss',
  // A hand reaching toward bok choy in a white indoor growing unit: a leafy green in a home system, the kind of first crop this guide recommends; no home-grow photo yet.
  'best-hydroponic-plants-for-beginners': 'bok-choy-indoor-unit',
  // A gloved hand holding a digital meter probe: checking the solution is the first step this troubleshooting guide sets out; no photo of a pH test in a home reservoir yet.
  'hydroponic-ph-too-high': 'meter-probe',
  // A gloved hand holding a measuring beaker of clear liquid: measuring out a small dose of pH up is the fix this guide sets out; no photo of a home reservoir pH test yet.
  'hydroponic-ph-too-low': 'beaker-measure',
  // Long white roots hanging below a lifted net pot: the root zone whose uptake moves solution pH; no photo of a home reservoir pH log yet.
  'hydroponic-ph-keeps-changing': 'dwc-net-pot-roots',
  // Plain water pouring into a clear glass: diluting with plain water is the fix this guide sets out; no photo of a home reservoir EC test yet.
  'hydroponic-ec-too-high': 'water-pour-glass',
  // Clear lab beakers and a flask: measuring and adding nutrient concentrate is the fix this guide sets out; no photo of a home reservoir EC test yet.
  'hydroponic-ec-too-low': 'lab-glassware',
  // Long white roots under a lifted net pot: the healthy roots this guide teaches readers to compare against; no photo of real root rot in the registry yet.
  'hydroponic-root-rot': 'dwc-net-pot-roots',
  // A young lettuce plant in a growing channel, leaves in full view: the leaves this guide teaches readers to inspect; no photo of real yellowing leaves in the registry yet.
  'yellow-leaves-hydroponics': 'lettuce-channel-net-pot',
  // Seedlings above an open, glistening water surface: lit, exposed solution is where algae start; no photo of algae in a home reservoir in the registry yet.
  'algae-in-hydroponic-system': 'seedlings-floating-raft',
  // Hands cupping dense butterhead heads: the enclosed heart where tipburn hides; no photo of real tipburn in the registry yet.
  'hydroponic-tip-burn': 'butterhead-lettuce-hands',
  // Seedlings held up with their growing plugs and roots exposed: in a wick system the roots live in moist media like these plugs; no photo of a wick container in the registry yet.
  'wick-hydroponics': 'seedlings-roots-hand',
  // A young lettuce plant in a growing channel, leaves in full view: reading old versus new leaves is the first step of this chart; no photo of real deficiency symptoms in the registry yet.
  'hydroponic-nutrient-deficiency-chart': 'lettuce-channel-net-pot',
  // A digital meter probe in a gloved hand: the first step against nutrient burn is reading EC; no photo of burnt leaf edges in the registry yet.
  'hydroponic-nutrient-burn': 'meter-probe',
  // A hand holding young seedlings with their plugs and roots exposed: checking the stem base, plug and roots is the first step in finding why seedlings die; no photo of damping-off in the registry yet.
  'hydroponic-seedlings-dying': 'seedlings-roots-hand',
  // Red lettuce on a tower under LED grow lights: long light periods and warm grow spaces are two of the bolting triggers this guide covers; no photo of a bolted lettuce in the registry yet.
  'hydroponic-lettuce-bolting': 'tower-pink-led',
  // A truss of greenhouse tomatoes that set fruit: the result this guide is about getting; no photo of tomato flowers or blossom drop in the registry yet.
  'hydroponic-tomato-flowers-dropping': 'tomato-truss',
  // Ripe and unripe strawberries hanging from a raised gutter: the fruit set this guide is about getting; no photo of strawberry flowers in the registry yet.
  'hydroponic-strawberries-not-fruiting': 'strawberries-hanging-close',
  // Seedlings on a raft above an open water surface: the reservoir whose temperature this guide is about; no photo of a thermometer in a home reservoir in the registry yet.
  'hydroponic-reservoir-temperature': 'seedlings-floating-raft',
  // Lettuce seedlings under a bar of LED grow lights: the lights and young greens this schedule guide is about.
  'hydroponic-light-schedule': 'led-lettuce-seedlings',
  // Water pouring into a clear glass: fresh water going in, which is what a solution change is; no photo of a home reservoir being drained in the registry yet.
  'how-often-change-hydroponic-water': 'water-pour-glass',
  // Cuttings rooting in glass tubes: rosemary is grown from rooted tip cuttings; no rosemary photo in the registry yet.
  'hydroponic-rosemary': 'test-tube-cuttings',
  // Bok choy growing in a white indoor unit: the crop itself in a home-scale system; no hydroponic bok choy photo of our own yet.
  'hydroponic-bok-choy': 'bok-choy-indoor-unit',
  // Leafy greens and herbs in white channels under LED lights: the kind of home NFT setup arugula grows in; no arugula photo in the registry yet.
  'hydroponic-arugula': 'systems-home-nft-lights',
  // A sprouted seed growing roots in a clear glass of water: the same water-only start as garlic greens from a clove; no garlic photo in the registry yet.
  'hydroponic-garlic': 'cutting-in-water',
  // Young plants held up with their roots and plugs exposed, like the plantlets that start most hydroponic potato trials; no photo of a potato plant or tubers in the registry yet.
  'hydroponic-potatoes': 'seedlings-roots-hand',
  // A digital meter probe in a gloved hand: testing pH and EC in the runoff is the core routine of this guide; no photo of a blueberry plant in the registry yet.
  'hydroponic-blueberries': 'meter-probe',
  // Clear lab beakers and a flask: measuring a dose by strength is the core of this guide; no photo of a home reservoir being dosed in the registry yet.
  'hydrogen-peroxide-hydroponics': 'lab-glassware',
  // A gloved hand holding a digital meter probe: an EC or ppm meter is what this conversion guide is about; no photo of a meter display showing EC and ppm in the registry yet.
  'ec-to-ppm': 'meter-probe',
  // Owner photo: Najeeb's basil in a glass Kratky jar, the setup this guide is about (queue item 44 asked for it).
  'mason-jar-hydroponics': 'basil-kratky-jar',
  // Leafy greens and herbs on shelves under LED grow lights: a home setup of the kind this guide sizes lights for; no photo of a single grow light fixture in the registry yet.
  'hydroponic-grow-light': 'systems-home-nft-lights',
};

/** Banner photo for each section landing, keyed by section id. */
export const sectionPhotoKeys: Record<string, PhotoKey> = {
  systems: 'tower-garden-greens',
  crops: 'red-veined-chard',
  nutrients: 'test-tube-cuttings',
  equipment: 'led-lettuce-seedlings',
  best: 'diy-pvc-nft-frame',
  reviews: 'lab-glassware',
  compare: 'systems-home-nft-lights',
  problems: 'seedlings-roots-hand',
  tools: 'meter-probe',
};

export function photoForGuide(route: string): SitePhoto | undefined {
  const key = guidePhotoKeys[route];
  return key ? photos[key] : undefined;
}

export function photoForSection(id: string): SitePhoto | undefined {
  const key = sectionPhotoKeys[id];
  return key ? photos[key] : undefined;
}

export function photographerUrl(username: string): string {
  return `https://unsplash.com/@${username}?utm_source=hydrorigor&utm_medium=referral`;
}

export const UNSPLASH_URL = 'https://unsplash.com/?utm_source=hydrorigor&utm_medium=referral';
