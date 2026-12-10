import fs from 'fs';
import path from 'path';
import { getPostBySlug, getPostsByCategory } from './Posts';
import { articleScore } from './articleUtils';
import { deriveBestFor, deriveSkipIf, productNameFromTitle } from './guide-data';
import { PUBLISHED_CATEGORIES, getCategoryBySlug, isCategoryPublished } from './taxonomy';
import { isSafeUrl } from './utils';
import {
  alignRubricMetrics,
  buildNormalizedSpecRows,
  type AlignedMetricRow,
  type ComparableProduct,
  type NormalizedSpecRow,
} from './head-to-head-specs';

export interface CuratedMatchupSpec {
  categorySlug: 'power-stations' | 'headphones' | 'action-cameras' | '360-cameras';
  matchupSlug: string;
  leftSlug: string;
  rightSlug: string;
  /** Concise SEO & buyer decision subtitle */
  subtitle: string;
  /** Direct editorial answer explaining who should buy which and why */
  verdict: string;
  /** Category-specific decision angle heading */
  decisionHeading: string;
  /** Additional editorial context specific to this exact pair */
  decisionParagraphs: string[];
}

/**
 * Curated high-search-intent head-to-head matchups across Verdict Hound's live categories.
 * Every slug maps directly to a verified published review in `posts/`.
 */
export const CURATED_MATCHUPS: CuratedMatchupSpec[] = [
  // ---------------------------------------------------------------------------
  // PORTABLE POWER STATIONS (22 new matchups)
  // ---------------------------------------------------------------------------
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-pro-ultra-vs-anker-solix-f3800',
    leftSlug: 'ecoflow_delta_pro_ultra',
    rightSlug: 'anker_solix_f3800',
    subtitle:
      'Compare two flagship 240V split-phase home-backup power stations on base capacity, modular expansion, solar input, and upfront system cost.',
    verdict:
      'Choose the Anker SOLIX F3800 if you want native 120V/240V 6,000W output in a single wheeled unit at a lower entry cost. Choose the EcoFlow DELTA Pro Ultra if your priority is starting with a larger 6,144Wh base stack and scaling toward multi-day whole-home storage.',
    decisionHeading: 'Single-unit 240V mobility vs dedicated modular home backup',
    decisionParagraphs: [
      'Both systems deliver split-phase 120V/240V output capable of running heavy household circuits, RV connections, or transfer-switch panels. Anker packages its 6,000W inverter and 3,840Wh LiFePO4 battery into one rolling chassis, whereas EcoFlow separates the inverter head from stackable 6,144Wh battery modules.',
      'Before committing to either platform, price out the complete installation—including any transfer switch, smart panel, expansion batteries, and high-voltage solar wiring—rather than comparing base-unit MSRPs alone.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'anker-solix-f3800-plus-vs-anker-solix-f3800',
    leftSlug: 'anker_solix_f3800_plus',
    rightSlug: 'anker_solix_f3800',
    subtitle:
      'See what changed between the Anker SOLIX F3800 Plus and original F3800 across solar voltage ceiling, generator integration, and 240V backup value.',
    verdict:
      'Choose the Anker SOLIX F3800 Plus if you plan to wire high-voltage roof or ground-mount solar arrays (up to 3,200W) or want dual-fuel generator integration. Choose the original F3800 when discounted street pricing makes its identical 3,840Wh battery and 6,000W 240V inverter the better value.',
    decisionHeading: 'When the Plus upgrade pays off—and when the original F3800 is enough',
    decisionParagraphs: [
      'Both models share the same core 3,840Wh LiFePO4 capacity and 6,000W continuous 120V/240V split-phase inverter. For occasional outage backup charged primarily from a wall outlet, day-to-day AC output is nearly indistinguishable.',
      'The F3800 Plus earns its premium mainly in off-grid and solar-heavy setups, where higher-voltage MPPT solar inputs reduce charging bottlenecks and simplify multi-panel series wiring.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-pro-ultra-x-vs-ecoflow-delta-pro-ultra',
    leftSlug: 'ecoflow_delta_pro_ultra_x',
    rightSlug: 'ecoflow_delta_pro_ultra',
    subtitle:
      'Compare EcoFlow’s high-output DELTA Pro Ultra X against the standard DELTA Pro Ultra on inverter headroom, solar ceiling, and whole-home sizing.',
    verdict:
      'Choose the DELTA Pro Ultra X only if your household load calculation genuinely requires its higher single-unit 240V continuous output and higher solar ceiling. Choose the standard DELTA Pro Ultra if 7,200W continuous output covers your critical circuits at a lower entry threshold.',
    decisionHeading: 'Sizing inverter headroom vs usable battery hours',
    decisionParagraphs: [
      'Whole-home buyers frequently overbuy inverter wattage while underbuying stored watt-hours. Higher continuous kilowatt output helps start central HVAC compressors or multiple heavy 240V appliances simultaneously, but it drains a single battery stack faster under load.',
      'List the circuits you actually plan to energize simultaneously during an outage, verify startup surge requirements with a licensed electrician, and budget enough battery modules to sustain overnight base loads.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-pro-3-vs-anker-solix-f3800',
    leftSlug: 'ecoflow_delta_pro_3',
    rightSlug: 'anker_solix_f3800',
    subtitle:
      'Compare two ~4kWh wheeled 240V LiFePO4 stations—EcoFlow DELTA Pro 3 vs Anker SOLIX F3800—on continuous wattage, noise, and expansion.',
    verdict:
      'Choose the Anker SOLIX F3800 if higher continuous AC wattage (6,000W vs 4,000W) for demanding 240V shop tools, RV air conditioners, or well pumps is your deciding factor. Choose the EcoFlow DELTA Pro 3 for a slightly larger 4,096Wh base pack and EcoFlow’s broader smart-home ecosystem.',
    decisionHeading: '4,000W vs 6,000W continuous 240V output in a single rolling chassis',
    decisionParagraphs: [
      'Unlike modular multi-piece towers, both the DELTA Pro 3 and SOLIX F3800 deliver 120V/240V split-phase power from a single wheeled unit without requiring two paired inverters. That makes both attractive for RV 50A/30A hookups and manual transfer switches.',
      'Anker holds a clear 2,000W continuous output advantage on a single unit, while EcoFlow counters with slightly more base watt-hours and quieter low-load cooling behavior.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-pro-3-vs-ecoflow-delta-pro',
    leftSlug: 'ecoflow_delta_pro_3',
    rightSlug: 'ecoflow_delta_pro',
    subtitle:
      'Compare the newer EcoFlow DELTA Pro 3 against the original DELTA Pro to see whether native 240V output and quieter operation justify upgrading.',
    verdict:
      'Choose the DELTA Pro 3 if you need native 120V/240V split-phase output from a single unit, dual solar inputs up to 2,600W, and quieter sealed construction. Choose the original DELTA Pro only at a steep discount when 120V-only output (3,600W) satisfies every load you own.',
    decisionHeading: 'Native 240V from one box vs legacy 120V value',
    decisionParagraphs: [
      'The original DELTA Pro required two units and a Double Voltage Hub to feed 240V household circuits. The DELTA Pro 3 outputs 120V and 240V natively from one 4,096Wh chassis, eliminating a major cost and cabling barrier for transfer-switch backup.',
      'If you only run 120V refrigerators, RV shore power, or power tools, check real street pricing closely—and remember that accessory batteries are generation-specific.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'anker-solix-c1000-gen-2-vs-anker-solix-c1000',
    leftSlug: 'anker_solix_c1000_gen2',
    rightSlug: 'anker_solix_c1000',
    subtitle:
      'Compare Anker’s SOLIX C1000 Gen 2 and original C1000 on continuous inverter wattage, expansion trade-offs, weight, and street value.',
    verdict:
      'Choose the SOLIX C1000 Gen 2 for higher continuous AC output (2,000W vs 1,800W), lighter carry weight, and sub-hour UltraFast AC charging in a standalone 1kWh unit. Choose the original SOLIX C1000 if you specifically want compatibility with the BP1000 expansion battery to double capacity later.',
    decisionHeading: 'More single-box output vs expandable 2kWh flexibility',
    decisionParagraphs: [
      'Generation upgrades are rarely pure wins across every line item. While the C1000 Gen 2 trims weight and raises continuous output to 2,000W from a 1,024Wh LiFePO4 pack, Anker dropped expansion-battery support on the Gen 2.',
      'Decide up front whether 1,024Wh is your permanent ceiling for camping and short outages, or whether a plug-in expansion path to 2,048Wh fits your longer-term backup plan.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-3-plus-vs-ecoflow-delta-3',
    leftSlug: 'ecoflow_delta_3_plus',
    rightSlug: 'ecoflow_delta_3',
    subtitle:
      'Compare the EcoFlow DELTA 3 Plus and standard DELTA 3 to see whether dual 500W solar ports and faster USB-C output justify the price gap.',
    verdict:
      'Choose the EcoFlow DELTA 3 Plus if you plan to connect more than 500W of solar panels (up to 1,000W across dual MPPT ports) or want smart-UPS software monitoring for a NAS or desktop. Choose the standard DELTA 3 to get the same 1,024Wh battery and 1,800W inverter for less.',
    decisionHeading: 'Identical 1,024Wh core—solar input and port specs separate them',
    decisionParagraphs: [
      'Both models share EcoFlow’s 1,024Wh LiFePO4 pack, 1,800W continuous AC inverter, 56-minute AC fast-charge rating, and sub-10ms UPS switchover specification. For wall-charged apartment outage backup, runtime on a refrigerator or router is effectively the same.',
      'The Plus model justifies its step-up price when off-grid solar speed matters: doubling solar input from 500W to 1,000W cuts fair-weather recharge time roughly in half.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-3-plus-vs-bluetti-ac180',
    leftSlug: 'ecoflow_delta_3_plus',
    rightSlug: 'bluetti_ac180',
    subtitle:
      'Compare the EcoFlow DELTA 3 Plus against the Bluetti AC180 across usable 1kWh capacity, solar charging speed, UPS switchover, and expansion.',
    verdict:
      'Choose the EcoFlow DELTA 3 Plus for faster solar charging (up to 1,000W vs 500W), expandable battery support up to 5kWh, and faster claimed UPS switchover. Choose the Bluetti AC180 when lower street pricing and a slightly larger 1,152Wh standalone battery deliver better value per dollar.',
    decisionHeading: 'Modern ecosystem & dual solar vs proven standalone value',
    decisionParagraphs: [
      'The Bluetti AC180 remains a 1kWh benchmark thanks to its 1,152Wh LiFePO4 battery, 1,800W continuous inverter, and frequent retail discounts. If you never plan to add an extra battery or exceed 500W of portable solar panels, it covers core camping and outage duties cleanly.',
      'EcoFlow’s DELTA 3 Plus pulls ahead on system headroom: lighter weight, dual MPPT solar ports totaling 1,000W, quieter low-load fan tuning, and plug-in battery expansion.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'anker-solix-c1000-vs-bluetti-ac180',
    leftSlug: 'anker_solix_c1000',
    rightSlug: 'bluetti_ac180',
    subtitle:
      'Compare two of the most popular 1,800W 1kWh LiFePO4 power stations—Anker SOLIX C1000 vs Bluetti AC180—on size, expansion, solar, and runtime.',
    verdict:
      'Choose the Anker SOLIX C1000 if you want a more compact footprint, faster 58-minute AC charging, 600W solar input, and optional BP1000 battery expansion. Choose the Bluetti AC180 if you want roughly 12% more built-in battery capacity (1,152Wh vs 1,056Wh) and a built-in wireless charging pad.',
    decisionHeading: 'Compact expandable 1kWh vs extra built-in watt-hours',
    decisionParagraphs: [
      'Both stations sit squarely in the 1,800W continuous AC class that can run a full-size refrigerator, coffee maker, or microwave one at a time. Neither is heavy enough to require wheels, keeping car-camping transport practical.',
      'Your tiebreaker is physical space and future growth: Anker packs into tighter trunk corners and accepts a 1,056Wh expansion pack, whereas Bluetti gives you slightly more base watt-hours out of the box.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'jackery-explorer-1000-v2-vs-anker-solix-c1000',
    leftSlug: 'jackery_explorer_1000_v2',
    rightSlug: 'anker_solix_c1000',
    subtitle:
      'Compare the lightweight Jackery Explorer 1000 v2 against the higher-output Anker SOLIX C1000 for camping, tailgating, and apartment outages.',
    verdict:
      'Choose the Jackery Explorer 1000 v2 if carrying comfort (23.8 lb) and grab-and-go simplicity matter more than maximum AC wattage. Choose the Anker SOLIX C1000 if you need 1,800W continuous output (vs 1,500W), faster 600W solar charging, and optional battery expansion.',
    decisionHeading: 'Ultralight 1kWh portability vs higher inverter & solar ceilings',
    decisionParagraphs: [
      'Jackery trimmed the Explorer 1000 v2 down to 23.8 lb with a folding handle while upgrading to long-life LiFePO4 cells and 1,500W continuous AC output. For campsite electronics, CPAP backup (check DC adapter efficiency), and portable fridges, that weight savings is noticeable every trip.',
      'Anker’s SOLIX C1000 weighs a few pounds more but rewards home-backup buyers with 300W extra continuous AC headroom, 50% more solar input capacity (600W vs 400W), and expansion support.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'jackery-explorer-1000-v2-vs-ecoflow-delta-3',
    leftSlug: 'jackery_explorer_1000_v2',
    rightSlug: 'ecoflow_delta_3',
    subtitle:
      'Compare the Jackery Explorer 1000 v2 and EcoFlow DELTA 3 across weight, continuous AC wattage, UPS speed, and expansion options.',
    verdict:
      'Choose the EcoFlow DELTA 3 for higher 1,800W continuous AC output, faster sub-10ms UPS switchover, 500W solar input, and battery expansion options. Choose the Jackery Explorer 1000 v2 if lighter carry weight (23.8 lb) and straightforward controls for camping top your list.',
    decisionHeading: 'Camping ergonomics vs home-office & appliance versatility',
    decisionParagraphs: [
      'Both stations store right around 1kWh in LiFePO4 cells (1,070Wh on Jackery vs 1,024Wh on EcoFlow), meaning low-wattage DC and AC runtime will land in a similar ballpark.',
      'Where they diverge is power electronics: EcoFlow’s 1,800W inverter, richer app automation, and expandable ecosystem suit home backup better, while Jackery’s lighter shell and simpler front panel favor weekend travel.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'jackery-explorer-1000-v2-vs-jackery-explorer-1000-plus',
    leftSlug: 'jackery_explorer_1000_v2',
    rightSlug: 'jackery_1000_plus',
    subtitle:
      'Decide between Jackery’s lighter Explorer 1000 v2 and the expandable, higher-output Explorer 1000 Plus.',
    verdict:
      'Choose the Jackery Explorer 1000 Plus if you want 2,000W continuous AC output, 1,264Wh base capacity, 800W solar input, and expansion up to 5kWh. Choose the Explorer 1000 v2 if you want a significantly lighter, cheaper 23.8 lb station and know 1,070Wh fixed capacity is all you need.',
    decisionHeading: 'Don’t let the “1000” name fool you—these serve different tiers',
    decisionParagraphs: [
      'Despite nearly identical model numbers, the 1000 Plus behaves closer to a mid-size home backup unit: it weighs ~32 lb, outputs 2,000W continuous AC, accepts 800W of solar, and stacks with up to three add-on battery packs.',
      'The 1000 v2 strips out expansion and trims weight by roughly 8 lb, making it far easier to carry to a tent or tailgate while keeping LiFePO4 longevity.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'dji-power-1000-v2-vs-dji-power-1000',
    leftSlug: 'dji_power_1000_v2',
    rightSlug: 'dji_power_1000',
    subtitle:
      'Compare the DJI Power 1000 V2 against the original DJI Power 1000 on continuous AC wattage, outlet count, recharge speed, and drone fast-charging.',
    verdict:
      'Choose the DJI Power 1000 V2 for its upgraded 2,600W continuous output, four AC outlets (up from two), faster 56-minute full AC recharge, and expansion support. Choose the original DJI Power 1000 only when clearance pricing makes its quiet operation and SDC drone fast-charging an exceptional bargain.',
    decisionHeading: 'Fixing the original’s two-outlet limit while boosting continuous output',
    decisionParagraphs: [
      'The original DJI Power 1000 impressed field creators with ultra-quiet cooling and rapid SDC charging for DJI flight batteries, but having only two AC outlets frustrated multi-device camp and backup setups.',
      'The Power 1000 V2 directly addresses that bottleneck with four AC receptacles, higher continuous inverter output, and improved internal protection while keeping the same 1,024Wh LiFePO4 travel footprint.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'dji-power-1000-vs-ecoflow-delta-3-plus',
    leftSlug: 'dji_power_1000',
    rightSlug: 'ecoflow_delta_3_plus',
    subtitle:
      'Compare the ultra-quiet DJI Power 1000 against the solar-heavy EcoFlow DELTA 3 Plus for creators, campers, and home-office backup.',
    verdict:
      'Choose the EcoFlow DELTA 3 Plus for general home backup and solar camping: it includes six AC outlets, standard solar ports up to 1,000W without proprietary dongles, and plug-in battery expansion. Choose the DJI Power 1000 if you fly compatible DJI drones on location and prioritize whisper-quiet fan acoustics.',
    decisionHeading: 'Creator field station vs all-around solar & UPS backup',
    decisionParagraphs: [
      'Both packs store 1,024Wh in LiFePO4 cells, yet their port layouts reveal different priorities. DJI uses proprietary SDC ports that fast-charge compatible Mavic, Air, and Inspire batteries—but require paid adapter modules for solar panels.',
      'EcoFlow includes native solar connectors supporting up to 1,000W, six AC outlets (vs DJI’s two), and built-in app monitoring without extra dongles.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-3-max-vs-anker-solix-c2000-gen2',
    leftSlug: 'ecoflow_delta_3_max',
    rightSlug: 'anker_solix_c2000_gen2',
    subtitle:
      'Compare two next-generation 2kWh LiFePO4 stations—EcoFlow DELTA 3 Max vs Anker SOLIX C2000 Gen 2—on inverter power, idle draw, and portability.',
    verdict:
      'Choose the Anker SOLIX C2000 Gen 2 when compact 2kWh efficiency, low idle draw for long refrigerator runs, and value per watt-hour top your checklist. Choose the EcoFlow DELTA 3 Max if higher peak appliance output and integration with EcoFlow’s alternator and extra-battery ecosystem matter more.',
    decisionHeading: 'The 2kWh sweet spot: low-load efficiency vs ecosystem muscle',
    decisionParagraphs: [
      'A 2,048Wh LiFePO4 station hits the practical limit of what one person can lift into an SUV while storing enough energy to keep a household fridge running through a 24-hour outage.',
      'At that duration, inverter idle draw matters nearly as much as nameplate capacity: a station burning fewer watts while waiting for a fridge compressor to cycle preserves noticeably more runtime overnight.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-delta-3-max-vs-ecoflow-delta-2-max',
    leftSlug: 'ecoflow_delta_3_max',
    rightSlug: 'ecoflow_delta_2_max',
    subtitle:
      'Compare the EcoFlow DELTA 3 Max and DELTA 2 Max to decide whether upgraded inverter output and UPS speed beat discounted previous-gen value.',
    verdict:
      'Choose the DELTA 3 Max for higher continuous inverter headroom, faster UPS switchover for sensitive electronics, and refined acoustics. Choose the DELTA 2 Max when discounted street pricing gives you the same 2,048Wh LiFePO4 base capacity and dual-MPPT 1,000W solar input for significantly less money.',
    decisionHeading: 'Same 2,048Wh LiFePO4 foundation—price gap determines the winner',
    decisionParagraphs: [
      'Because both generations start with 2,048Wh of LiFePO4 storage and 1,000W of solar input headroom, stored energy for lights, routers, and refrigerators is fundamentally similar.',
      'Check the real-time retail spread before buying: if the DELTA 2 Max is discounted by several hundred dollars, putting those savings toward a 400W folding solar panel often yields more outage resilience than buying the newer chassis alone.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'jackery-homepower-3600-plus-vs-ecoflow-delta-3-ultra-plus',
    leftSlug: 'jackery_homepower_3600_plus',
    rightSlug: 'ecoflow_delta_3_ultra_plus',
    subtitle:
      'Compare two ~3.6kWh wheeled home-backup stations—Jackery HomePower 3600 Plus vs EcoFlow DELTA 3 Ultra Plus—on output, weight, and expansion.',
    verdict:
      'Choose the Jackery HomePower 3600 Plus if easier mobility, straightforward transfer-switch backup, and competitive sale pricing lead your priorities. Choose the EcoFlow DELTA 3 Ultra Plus if higher continuous AC wattage and faster high-wattage solar/alternator charging fit your outage plan.',
    decisionHeading: '3.6kWh wheeled backup without jumping to full multi-box towers',
    decisionParagraphs: [
      'The 3.6kWh wheeled class bridges carryable 2kWh cubes and 100+ lb whole-home towers. One unit can sustain a kitchen refrigerator, Wi-Fi, sump pump, or window AC far longer than a 1kWh box while still rolling into a closet.',
      'Verify whether your target circuits are strictly 120V or require 240V split-phase before purchasing, as single-unit voltage support varies across mid-large wheeled models.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'bluetti-apex-300-vs-anker-solix-f3800',
    leftSlug: 'bluetti_apex_300',
    rightSlug: 'anker_solix_f3800',
    subtitle:
      'Compare the Bluetti Apex 300 against the Anker SOLIX F3800 on 120V/240V split-phase output, idle power consumption, and modular expansion.',
    verdict:
      'Choose the Anker SOLIX F3800 for a larger 3,840Wh built-in battery and 6,000W continuous 240V output right out of the box. Choose the Bluetti Apex 300 if low inverter idle losses, compact modular stacking, and off-grid solar efficiency matter more than maximum single-unit wattage.',
    decisionHeading: 'Out-of-the-box 6,000W muscle vs ultra-low-idle modular design',
    decisionParagraphs: [
      'Split-phase 240V inverters traditionally waste 40W–60W+ just sitting switched on, quietly draining a battery bank over a multi-day outage even when loads are light.',
      'Bluetti engineered the Apex 300 around minimizing no-load self-consumption and modular B-series battery compatibility, whereas Anker gives you more base watt-hours and higher peak wattage in a single rolling tower.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'pecron-e3800-vs-bluetti-elite-400',
    leftSlug: 'pecron_e3800',
    rightSlug: 'bluetti_elite_400',
    subtitle:
      'Compare two high-capacity ~3.8kWh value powerhouses—Pecron E3800 vs Bluetti Elite 400—on watt-hours per dollar, solar speed, and support.',
    verdict:
      'Choose the Pecron E3800 if maximizing raw watt-hours, continuous inverter output, and solar charging speed per dollar is your primary goal. Choose the Bluetti Elite 400 if you prefer a more polished app experience, refined rolling ergonomics, and Bluetti’s broader US retail support footprint.',
    decisionHeading: 'Raw Wh-per-dollar specs vs polished ownership & ergonomics',
    decisionParagraphs: [
      'Value-focused ~3.8kWh LiFePO4 stations have dramatically lowered the cost of multi-day refrigerator and RV backup. Pecron consistently undercuts major brands on price per watt-hour and high-wattage solar input.',
      'Bluetti counters with more mature firmware, cleaner display telemetry, and easier warranty logistics—factors worth weighing on a 100+ lb battery you intend to keep for a decade.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'ecoflow-river-3-plus-vs-anker-solix-c300x',
    leftSlug: 'ecoflow_river_3_plus',
    rightSlug: 'anker_c300x',
    subtitle:
      'Compare two compact ~288Wh LiFePO4 desk and camping stations—EcoFlow RIVER 3 Plus vs Anker SOLIX C300X—on AC headroom, UPS duty, and portability.',
    verdict:
      'Choose the EcoFlow RIVER 3 Plus if you want a true desktop UPS (<10ms switchover), higher 600W continuous AC output, and snap-on wireless pogo-pin battery expansion. Choose the Anker SOLIX C300X if compact vertical packing, shoulder-strap portability, and high-wattage USB-C laptop charging take priority.',
    decisionHeading: 'Desktop UPS mini-station vs lantern-style USB-C camp pack',
    decisionParagraphs: [
      'Both models store 286Wh–288Wh in LiFePO4 cells—ideal for keeping a router, laptop, camera charger, or camp lights alive without hauling a 25 lb brick.',
      'Their form factors split their roles: EcoFlow’s 600W inverter and sub-10ms UPS mode make it a great home-office modem/NAS backup, while Anker’s tall, narrow C300X slips easily into a backpack or car door pocket.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'anker-solix-c800x-vs-ecoflow-river-2-pro',
    leftSlug: 'anker_solix_c800x',
    rightSlug: 'ecoflow_river_2_pro',
    subtitle:
      'Compare two 768Wh mid-size camping power stations—Anker SOLIX C800X vs EcoFlow RIVER 2 Pro—on AC inverter wattage, camp lighting, and weight.',
    verdict:
      'Choose the Anker SOLIX C800X for its significantly stronger 1,200W continuous AC inverter (vs 800W), faster 300W solar input, and integrated detachable camp light pole. Choose the EcoFlow RIVER 2 Pro only when discounted pricing and slightly lighter 17.2 lb carry weight outweigh the 400W inverter gap.',
    decisionHeading: 'Same 768Wh LiFePO4 capacity, major difference in AC appliance capability',
    decisionParagraphs: [
      'With identical 768Wh battery packs, both stations deliver comparable runtime on 12V coolers, phones, and laptops. The difference shows up the moment you plug in a kettle, toaster, or hair tool.',
      'Anker’s 1,200W continuous rating handles mid-wattage camp appliances natively without voltage throttling, whereas EcoFlow’s 800W inverter limits you to lighter loads.',
    ],
  },
  {
    categorySlug: 'power-stations',
    matchupSlug: 'pecron-f5000lfp-vs-anker-solix-f3800-plus',
    leftSlug: 'pecron_f5000lfp',
    rightSlug: 'anker_solix_f3800_plus',
    subtitle:
      'Compare the high-value 5,120Wh Pecron F5000LFP against the 3,840Wh Anker SOLIX F3800 Plus on 240V output, standby draw, and solar capacity.',
    verdict:
      'Choose the Pecron F5000LFP if maximum stored energy (5,120Wh), 7,200W 240V output, and massive 6,400W solar input per dollar matter most—provided you switch the inverter off when idle. Choose the Anker SOLIX F3800 Plus for cleaner smart-panel ecosystem integration, dual-fuel generator support, and lower standby waste.',
    decisionHeading: 'Massive 5kWh/7.2kW raw specs vs ecosystem polish and standby discipline',
    decisionParagraphs: [
      'On paper, Pecron’s F5000LFP delivers 33% more base battery capacity and 1,200W more continuous 240V output than the F3800 Plus at a lower base price. For heavy shop loads or actively managed solar off-grid setups, its watt-per-dollar ratio is hard to match.',
      'However, high no-load standby consumption on large 240V inverters can eat significant battery percentage overnight—making Anker’s tighter home-panel integration easier for hands-off backup.',
    ],
  },

  // ---------------------------------------------------------------------------
  // HEADPHONES & EARBUDS (17 new matchups)
  // ---------------------------------------------------------------------------
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wf-1000xm5-vs-apple-airpods-pro-2',
    leftSlug: 'sony_wf1000xm5',
    rightSlug: 'apple_airpods_pro_2',
    subtitle:
      'Compare the two flagship noise-cancelling earbuds—Sony WF-1000XM5 vs Apple AirPods Pro 2—across ANC, sound tuning, iOS vs Android features, and fit.',
    verdict:
      'Choose the Apple AirPods Pro 2 if you use an iPhone, iPad, or Mac: Adaptive Audio, spatial head tracking, Find My precision tracking, and vented comfort make them effortless daily drivers. Choose the Sony WF-1000XM5 on Android—or if you want LDAC hi-res streaming, longer 8-hour single-charge battery life, and true cross-platform Bluetooth multipoint.',
    decisionHeading: 'Ecosystem integration & vented comfort vs LDAC detail & multipoint',
    decisionParagraphs: [
      'Both earbuds deliver top-tier active noise cancellation, though they seal differently. Sony combines active microphones with polyurethane foam tips that passively block high-frequency chatter, whereas Apple uses vented silicone tips that relieve inner-ear pressure while canceling low-end rumble.',
      'Your phone OS settles half the decision: AirPods Pro 2 lack an Android companion app and standard Bluetooth multipoint, while Sony’s Headphones Connect EQ and two-device multipoint work identically across Android, Windows, and iOS.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wh-1000xm5-vs-sony-wh-1000xm4',
    leftSlug: 'sony_wh1000xm5',
    rightSlug: 'sony_wh1000xm4',
    subtitle:
      'Decide whether the Sony WH-1000XM5’s superior voice ANC and call microphones beat the folding, lower-priced WH-1000XM4.',
    verdict:
      'Choose the Sony WH-1000XM5 if voice/office noise cancellation and clear microphone pickup on work calls justify the higher price and larger flat carry case. Choose the WH-1000XM4 if you want compact folding hinges for a backpack and roughly 85–90% of the ANC performance for ~\$100 less.',
    decisionHeading: 'Better call mics & mid-frequency ANC vs compact folding travel case',
    decisionParagraphs: [
      'Sony kept the WH-1000XM4 in production alongside the XM5 for good reason. Both offer 30-hour ANC battery life, LDAC wireless audio, and two-device Bluetooth multipoint.',
      'The XM5 takes a clear lead on windy or noisy phone calls thanks to its eight-microphone array and cancels office voices more effectively, while the XM4 folds inward into a noticeably smaller travel pouch and spreads headband weight over a wider pad.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wh-1000xm5-vs-apple-airpods-max',
    leftSlug: 'sony_wh1000xm5',
    rightSlug: 'apple_airpods_max',
    subtitle:
      'Compare Sony’s lightweight 250g WH-1000XM5 against Apple’s aluminum 385g AirPods Max on weight, battery life, transparency mode, and price.',
    verdict:
      'Choose the Sony WH-1000XM5 for most travelers and cross-platform listeners: it weighs 135g less, lasts 30 hours (vs 20 hours), includes a full zip case and 3.5mm cable, and costs \$200 less. Choose the Apple AirPods Max if you live exclusively in Apple’s ecosystem and prize reference-grade Transparency mode, spatial cinema audio, and anodized aluminum build quality.',
    decisionHeading: '250g travel practicality vs 385g Apple ecosystem luxury',
    decisionParagraphs: [
      'Weight and ergonomics create an immediate contrast: at 250g, the WH-1000XM5 disappears far more easily on a six-hour flight than the 385g aluminum-and-steel AirPods Max.',
      'Where Apple still shines is ultra-natural Transparency mode, automatic iCloud switching across iPhone/Mac/Apple TV, and replaceable magnetic mesh ear cushions—provided you accept its 20-hour battery and minimalist Smart Case.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wh-1000xm5-vs-sennheiser-momentum-4-wireless',
    leftSlug: 'sony_wh1000xm5',
    rightSlug: 'sennheiser_momentum_4_wireless',
    subtitle:
      'Compare the ANC-leading Sony WH-1000XM5 against the 60-hour Sennheiser Momentum 4 Wireless on soundstage, noise isolation, and battery endurance.',
    verdict:
      'Choose the Sony WH-1000XM5 if quieting airplane cabins, open offices, and background noise during calls is your top priority. Choose the Sennheiser Momentum 4 Wireless if musical dynamics, a 60-hour battery (double Sony’s 30 hours), aptX Adaptive support, and lower street pricing matter more than peak ANC.',
    decisionHeading: 'Maximum noise cancellation vs 60-hour audiophile endurance',
    decisionParagraphs: [
      'This matchup splits cleanly between noise cancellation and pure music listening. Sony’s dual-processor ANC attenuates noticeably more mid- and high-frequency office chatter and wind noise.',
      'Sennheiser’s 42mm transducers counter with livelier out-of-the-box tonal balance, USB-C digital audio playback, and a 60-hour ANC battery that easily spans weeks of commuting between charges.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'bose-quietcomfort-ultra-vs-apple-airpods-max',
    leftSlug: 'bose_qc_ultra_headphones',
    rightSlug: 'apple_airpods_max',
    subtitle:
      'Compare Bose QuietComfort Ultra Headphones and Apple AirPods Max on long-flight comfort, folding portability, spatial audio, and ecosystem lock-in.',
    verdict:
      'Choose the Bose QuietComfort Ultra Headphones for plush 254g travel comfort, compact folding hinges, device-agnostic spatial Immersive Audio, and Bluetooth multipoint across any phone and laptop. Choose the Apple AirPods Max if seamless Apple-device handoff, best-in-class Transparency mode, and metal craftsmanship outweigh its 385g weight.',
    decisionHeading: 'Plush folding travel champion vs heavy aluminum Apple flagship',
    decisionParagraphs: [
      'Both flagships sit at the premium end of wireless ANC over-ears, yet they feel completely different on the head. Bose keeps weight at 254g with deep cushioned earcups that fold neatly into a compact hard case.',
      'Apple’s AirPods Max feel unmistakably luxurious in hand and integrate deeply with Apple TV and iOS, but lack standard two-device Bluetooth multipoint with Windows or Android hardware.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'bose-quietcomfort-ultra-vs-sennheiser-momentum-4-wireless',
    leftSlug: 'bose_qc_ultra_headphones',
    rightSlug: 'sennheiser_momentum_4_wireless',
    subtitle:
      'Compare Bose’s CustomTune ANC and folding comfort on the QuietComfort Ultra against Sennheiser’s 60-hour battery and punchy sound on the Momentum 4.',
    verdict:
      'Choose the Bose QuietComfort Ultra Headphones if cabin silence, plush earcup comfort, and a compact folding travel case justify paying more. Choose the Sennheiser Momentum 4 Wireless for 2.5× longer battery life (60 hours vs 24 hours), engaging musical detail, and stronger value per dollar.',
    decisionHeading: '24-hour folding ANC specialist vs 60-hour musical workhorse',
    decisionParagraphs: [
      'Both headsets support Qualcomm aptX Adaptive on compatible sources alongside AAC and SBC, giving Android listeners high-bitrate wireless streaming on either model.',
      'Notice the battery gap: Bose rates the original QC Ultra at 24 hours (18 hours with Immersive Audio enabled) and requires battery power even when wired, whereas Sennheiser runs up to 60 hours with ANC on.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'bose-quietcomfort-ultra-vs-bose-quietcomfort-45',
    leftSlug: 'bose_qc_ultra_headphones',
    rightSlug: 'bose_quietcomfort_45',
    subtitle:
      'See whether Bose’s flagship QuietComfort Ultra is worth the upgrade over the lighter, physical-button QuietComfort 45.',
    verdict:
      'Choose the Bose QuietComfort Ultra Headphones for stronger CustomTune ANC, customizable wind-block modes, aptX Adaptive support, and refined metal-yoke materials. Choose the QuietComfort 45 at a discounted price if you prefer crisp physical buttons over touch volume strips and want 90% of Bose’s legendary comfort for less.',
    decisionHeading: 'CustomTune & touch controls vs tactile physical buttons & value',
    decisionParagraphs: [
      'Both models preserve Bose’s signature folding hinge and low-clamp comfort that glasses wearers love on long flights.',
      'The QC Ultra adds ear-canal CustomTune calibration, spatial Immersive Audio, and smoother earcup finishes, while the QC45 keeps foolproof physical volume/play buttons and can play passively over its audio cable if the battery dies.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wh-1000xm4-vs-bose-quietcomfort-45',
    leftSlug: 'sony_wh1000xm4',
    rightSlug: 'bose_quietcomfort_45',
    subtitle:
      'Compare two battle-tested, foldable travel ANC favorites—Sony WH-1000XM4 vs Bose QuietComfort 45—at their discounted street prices.',
    verdict:
      'Choose the Sony WH-1000XM4 for longer 30-hour battery life, full custom graphic EQ in Sony’s app, LDAC hi-res support, and wear-detection auto-pause. Choose the Bose QuietComfort 45 if deeper earcup room, lighter 238g weight, and tactile physical buttons beat touch gestures for you.',
    decisionHeading: 'Two foldable value icons: feature-rich Sony vs button-driven Bose comfort',
    decisionParagraphs: [
      'For travelers who refuse to give up inward-folding hinges or spend \$400+, these two remain prime contenders. Both block airplane engine drone effectively and connect to two devices simultaneously.',
      'Sony packs noticeably richer customization, auto-pause sensors, and warm bass-forward tuning, whereas Bose wins on airy earcup depth and glove-friendly physical buttons.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'apple-airpods-pro-2-vs-samsung-galaxy-buds3-pro',
    leftSlug: 'apple_airpods_pro_2',
    rightSlug: 'samsung_galaxy_buds3_pro',
    subtitle:
      'Compare Apple AirPods Pro 2 and Samsung Galaxy Buds3 Pro on ecosystem lock-in, ANC, dual-driver sound, and water resistance.',
    verdict:
      'Choose the Apple AirPods Pro 2 if you carry an iPhone—H2 ecosystem features, Find My case speaker/UWB tracking, and Adaptive Audio only work fully on Apple hardware. Choose the Samsung Galaxy Buds3 Pro if you use a Samsung Galaxy phone, where SSC Hi-Fi 24-bit audio, dual-driver clarity, IP57 water protection, and voice commands shine.',
    decisionHeading: 'Two stem-style flagships built first and foremost for their home phones',
    decisionParagraphs: [
      'Neither earbud is truly OS-neutral. Pair AirPods Pro 2 to an Android phone and you lose custom controls, battery widgets, and firmware settings; pair Galaxy Buds3 Pro to an iPhone and there is no iOS wearable app or high-res SSC codec.',
      'Matched with their intended phones, Samsung offers stronger IP57 water submersion protection and lively dual-driver treble, while Apple delivers smoother transparency mode and superior Find My case tracking.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'apple-airpods-pro-2-vs-google-pixel-buds-pro-2',
    leftSlug: 'apple_airpods_pro_2',
    rightSlug: 'google_pixel_buds_pro_2',
    subtitle:
      'Compare Apple AirPods Pro 2 against Google Pixel Buds Pro 2 on compact fit, battery life, ANC, and iOS vs Android intelligence.',
    verdict:
      'Choose the Apple AirPods Pro 2 for iPhone/Mac users who want class-leading transparency mode and H2 Adaptive Audio. Choose the Google Pixel Buds Pro 2 for Android users who want a tiny twist-to-lock stemless fit, longer 8-hour ANC battery life (vs 6 hours), and true cross-device Bluetooth multipoint.',
    decisionHeading: 'Stemmed Apple flagship vs featherweight 4.7g twist-lock Android flagship',
    decisionParagraphs: [
      'Google shrank the Pixel Buds Pro 2 to 4.7g per earbud with a subtle wing stabilizer and 8 hours of ANC playback per charge—outlasting AirPods Pro 2’s 6-hour single-charge rating while supporting standard Bluetooth multipoint across Android, Windows, and macOS.',
      'On iOS, however, AirPods Pro 2 remain unmatched for instant iCloud switching, hearing-health features, and natural ambient sound.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'apple-airpods-pro-2-vs-apple-airpods-5',
    leftSlug: 'apple_airpods_pro_2',
    rightSlug: 'airpods_5',
    subtitle:
      'Decide between the sealed silicone-tip AirPods Pro 2 and open-ear ANC AirPods 5 for iPhone commuting, calls, and all-day comfort.',
    verdict:
      'Choose the AirPods Pro 2 if you fly, take loud transit, or want deeper sub-bass and stronger noise isolation from sealed silicone eartips. Choose the AirPods 5 if you dislike in-ear canal pressure from silicone tips and want surprisingly capable open-fit ANC at a lower entry price.',
    decisionHeading: 'Sealed silicone isolation vs zero-seal open-ear comfort',
    decisionParagraphs: [
      'Both models run Apple’s H2 chip, Personalized Spatial Audio, and seamless iCloud switching. The core physical difference is the nozzle: AirPods 5 sit cleanly in the outer concha without sealing your ear canal.',
      'While AirPods 5 reduce low-frequency HVAC and street hum impressively for an open earbud, physics still favors AirPods Pro 2’s silicone seal whenever cabin roar or loud chatter peaks.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wf-1000xm5-vs-google-pixel-buds-pro-2',
    leftSlug: 'sony_wf1000xm5',
    rightSlug: 'google_pixel_buds_pro_2',
    subtitle:
      'Compare the two top Android-friendly wireless earbuds—Sony WF-1000XM5 vs Google Pixel Buds Pro 2—on ANC depth, LDAC audio, and ear comfort.',
    verdict:
      'Choose the Sony WF-1000XM5 for stronger high-frequency isolation via foam eartips and LDAC high-bitrate wireless audio across Android phones. Choose the Google Pixel Buds Pro 2 for lighter, more secure twist-lock comfort, hands-free Gemini assistant integration on Android, and lower retail pricing.',
    decisionHeading: 'Audiophile LDAC & foam isolation vs lighter twist-lock everyday comfort',
    decisionParagraphs: [
      'Unlike Apple and Samsung earbuds, both Sony and Google give you full two-device Bluetooth multipoint and match 8 hours of rated ANC battery life on a single charge.',
      'Sony’s foam-tip seal blocks sharper clatter in cafés and planes and supports LDAC, whereas Google’s smaller 4.7g silicone-tip shell feels lighter during workouts and long walks.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wf-1000xm5-vs-samsung-galaxy-buds3-pro',
    leftSlug: 'sony_wf1000xm5',
    rightSlug: 'samsung_galaxy_buds3_pro',
    subtitle:
      'Compare Sony WF-1000XM5 and Samsung Galaxy Buds3 Pro on universal Android compatibility, call mics, water resistance, and battery life.',
    verdict:
      'Choose the Sony WF-1000XM5 if you use a non-Samsung phone, switch between an Android phone and Windows/Mac laptop via standard multipoint, or want 8-hour ANC battery life. Choose the Samsung Galaxy Buds3 Pro if you own a modern Galaxy phone and prioritize stem-mic call clarity and IP57 water resistance.',
    decisionHeading: 'Universal LDAC + multipoint vs Galaxy-exclusive Hi-Fi & IP57 durability',
    decisionParagraphs: [
      'Samsung’s SSC Hi-Fi 24-bit codec and Auto Switch only work within Samsung’s Galaxy ecosystem, leaving non-Samsung listeners on basic AAC/SBC without true Bluetooth multipoint.',
      'Sony works uniformly across every Android brand with LDAC and two-device multipoint, while Samsung fights back with superior IP57 water protection (vs Sony’s IPX4) and closer stem microphones for windy calls.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'sony-wf-1000xm5-vs-jabra-elite-10',
    leftSlug: 'sony_wf1000xm5',
    rightSlug: 'jabra_elite_10',
    subtitle:
      'Compare Sony’s high-isolation WF-1000XM5 against Jabra’s semi-open ComfortFit Elite 10 for work calls, multipoint office duty, and travel.',
    verdict:
      'Choose the Sony WF-1000XM5 for maximum airplane/commute noise blocking, LDAC hi-res audio, and 8-hour single-charge endurance. Choose the Jabra Elite 10 for pressure-free semi-open all-day office comfort, tactile physical click buttons, IP57 durability, and dependable laptop-plus-phone call switching.',
    decisionHeading: 'Deep foam-tip cabin isolation vs pressure-free semi-open office comfort',
    decisionParagraphs: [
      'Deep-sealing foam tips like Sony’s maximize passive isolation, but some listeners experience ear-canal fatigue or occlusion (“boomy footsteps”) during six-hour workdays.',
      'Jabra’s oval ComfortFit ear gels intentionally relieve canal pressure while pairing physical push-buttons (zero accidental touch taps) with IP57 dust/water resistance.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'beats-studio-pro-vs-apple-airpods-max',
    leftSlug: 'beats_studio_pro',
    rightSlug: 'apple_airpods_max',
    subtitle:
      'Compare Apple’s two over-ear wireless headphones—Beats Studio Pro vs AirPods Max—on weight, 40-hour battery, USB-C lossless, and Android support.',
    verdict:
      'Choose the Beats Studio Pro for longer 40-hour battery life (vs 20 hours), folding portability at 260g, USB-C lossless wired audio, cross-platform Apple + Android one-touch pairing, and a much lower street price. Choose the AirPods Max for roomier earcups, far more natural Transparency mode, and automatic iCloud multi-device switching.',
    decisionHeading: 'Cross-platform 40-hour folder vs plush aluminum Apple-only flagship',
    decisionParagraphs: [
      'Beats Studio Pro quietly solves several AirPods Max pain points: it weighs 125g less, folds into a zippered travel pouch, plays lossless digital audio over USB-C OR passively over a 3.5mm cable, and supports Google Find My Device alongside Apple Find My.',
      'However, Beats’ on-ear-leaning earcup opening runs tighter on larger ears, and it lacks Apple’s H1/H2 automatic device switching across Mac and iPad.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'jabra-elite-10-vs-jabra-elite-8-active',
    leftSlug: 'jabra_elite_10',
    rightSlug: 'jabra_elite_8_active',
    subtitle:
      'Compare Jabra’s flagship office/spatial Elite 10 against the rugged IP68 workout-ready Elite 8 Active.',
    verdict:
      'Choose the Jabra Elite 8 Active for running, gym sessions, and outdoor abuse: ShakeGrip liquid-silicone coating, IP68 full waterproofing, and 8-hour ANC battery life cost \$100 less. Choose the Jabra Elite 10 if desk comfort, semi-open ear-pressure relief, larger 10mm drivers, and Dolby Atmos head tracking matter more than gym grip.',
    decisionHeading: 'Semi-open desk comfort vs locked-in IP68 sport durability',
    decisionParagraphs: [
      'Both models give you physical click buttons and reliable two-device Bluetooth multipoint for switching between a work laptop and phone.',
      'Their fit philosophies are opposites: Elite 10 sits gently without a deep canal seal for fatigue-free office calls, whereas Elite 8 Active wedges securely with grippy ShakeGrip silicone so sweat and sprints never shake it loose.',
    ],
  },
  {
    categorySlug: 'headphones',
    matchupSlug: 'anker-soundcore-q45-vs-sony-wh-1000xm4',
    leftSlug: 'anker_soundcore_q45',
    rightSlug: 'sony_wh1000xm4',
    subtitle:
      'See how much ANC, sound refinement, and mic clarity you gain stepping up from the \$79 Anker Soundcore Space Q45 to the Sony WH-1000XM4.',
    verdict:
      'Choose the Anker Soundcore Space Q45 if your budget stops under \$100: 50-hour ANC battery life, LDAC support, multipoint, and a folding hard case deliver standout budget value. Choose the Sony WH-1000XM4 if you can stretch to ~\$248 for noticeably stronger low-rumble noise cancellation, warmer natural vocal tuning, and wear-detection auto-pause.',
    decisionHeading: '50-hour sub-\$100 value king vs flagship-grade ANC refinement',
    decisionParagraphs: [
      'On a pure checklist, Anker matches Sony surprisingly well—both fold into travel cases, stream LDAC high-bitrate Bluetooth on Android, and pair to two devices at once, while Anker actually lasts 20 hours longer per charge (50h vs 30h).',
      'Where Sony earns its higher price tag is acoustic polish: smoother midrange timbre without V-shaped harshness, stronger cabin drone suppression, and smart auto-pause when you lift an earcup.',
    ],
  },

  // ---------------------------------------------------------------------------
  // ACTION CAMERAS (6 new matchups)
  // ---------------------------------------------------------------------------
  {
    categorySlug: 'action-cameras',
    matchupSlug: 'gopro-hero13-black-vs-dji-osmo-action-5-pro',
    leftSlug: 'gopro_hero13_black',
    rightSlug: 'dji_osmo_action_5_pro',
    subtitle:
      'Compare GoPro HERO13 Black and DJI Osmo Action 5 Pro across low-light sensor size, 5.3K reframing, battery endurance, bare waterproofing, and HB-Series lenses.',
    verdict:
      'Choose the DJI Osmo Action 5 Pro for longer cold/warm battery runtime, 20m bare waterproofing (vs 10m), 47GB of built-in backup storage, OLED dual touchscreens, and cleaner low-light footage. Choose the GoPro HERO13 Black for sharper daylight 5.3K60 resolution, 8:7 full-sensor reframing, built-in GPS telemetry, and auto-detecting HB-Series macro/anamorphic lenses.',
    decisionHeading: 'Daylight 5.3K & modular lenses vs low-light, 20m waterproofing & internal storage',
    decisionParagraphs: [
      'In bright outdoor sun, GoPro’s 5.3K60 and 8:7 sensor give editors extra pixel headroom for vertical and horizontal social crops from a single take, backed by built-in GPS speed/path overlays and snap-on HB-Series optical mods.',
      'DJI wins on everyday convenience and tough lighting: its larger 1/1.3-inch sensor handles dusk and indoor scenes better, 47GB of internal memory saves the shoot if you forget a microSD card, and 20m bare-body waterproofing doubles GoPro’s 10m rating.',
    ],
  },
  {
    categorySlug: 'action-cameras',
    matchupSlug: 'gopro-hero13-black-vs-gopro-hero12-black',
    leftSlug: 'gopro_hero13_black',
    rightSlug: 'gopro_hero12_black',
    subtitle:
      'Compare GoPro HERO13 Black vs HERO12 Black to see whether GPS, magnetic latch mounting, Wi-Fi 6, and HB-Series lenses justify upgrading.',
    verdict:
      'Choose the GoPro HERO13 Black if you want built-in GPS overlays back, fast magnetic latch mounting, automatic HB-Series macro/ultra-wide lens detection, and the larger 1,900mAh Enduro battery. Choose a discounted HERO12 Black if you shoot strictly on standard mounts in good light—because both cameras share the exact same 1/1.9-inch 8:7 sensor and 5.3K60 core image pipeline.',
    decisionHeading: 'Same 1/1.9-inch 5.3K60 sensor—mounting, GPS, and lenses are the upgrade',
    decisionParagraphs: [
      'If you already own a HERO12 Black and hope for cleaner night footage, upgrading to HERO13 Black will not move the needle: core sensor size and 5.3K60 GP2 image quality remain unchanged, and older HERO9–12 batteries do not fit the redesigned HERO13 bay.',
      'For first-time buyers or motorsport/cycling shooters who missed GPS telemetry on the HERO12, the HERO13 Black’s restored GPS, magnetic quick-release latch compatibility, and 400fps Burst Slo-Mo make it the more complete package.',
    ],
  },
  {
    categorySlug: 'action-cameras',
    matchupSlug: 'dji-osmo-action-5-pro-vs-dji-osmo-action-4',
    leftSlug: 'dji_osmo_action_5_pro',
    rightSlug: 'dji_osmo_action_4',
    subtitle:
      'Compare DJI Osmo Action 5 Pro and Osmo Action 4 on battery runtime, 47GB built-in storage, OLED displays, and discounted value.',
    verdict:
      'Choose the DJI Osmo Action 5 Pro for markedly longer battery runtime, brighter dual OLED screens, 47GB of built-in storage, 20m bare waterproofing, and direct dual-DJI-Mic wireless pairing. Choose the Osmo Action 4 only at a deep clearance discount when you want the same 1/1.3-inch sensor size and magnetic mount ecosystem for minimal spend.',
    decisionHeading: 'Same 1/1.3-inch optical footprint, major leap in endurance and usability',
    decisionParagraphs: [
      'Both cameras use a 1/1.3-inch CMOS sensor and share DJI’s magnetic quick-release mounting clips—and Action 5 Pro’s newer 1,950mAh battery architecture brings substantially longer recording times per charge.',
      'Adding 47GB of onboard storage, brighter OLED touchscreens, and deeper 20m bare-body waterproofing makes the Action 5 Pro worth a modest price premium unless the Action 4 is heavily discounted.',
    ],
  },
  {
    categorySlug: 'action-cameras',
    matchupSlug: 'gopro-mission-1-pro-vs-gopro-mission-1',
    leftSlug: 'gopro_mission_1_pro',
    rightSlug: 'gopro_mission_1',
    subtitle:
      'Compare GoPro’s two 2026 flagship bodies—MISSION 1 PRO vs MISSION 1—on sensor size, low-light dynamic range, and \$100 price difference.',
    verdict:
      'Choose the GoPro MISSION 1 PRO if low-light clarity, night/indoor shooting, and shallow-depth highlights justify the extra \$100 for its larger 1-inch sensor. Choose the standard MISSION 1 if you shoot primarily in daylight outdoors and want the same rugged chassis, mounting ecosystem, and core stabilization for less.',
    decisionHeading: '1-inch low-light sensor headroom vs daylight value in the MISSION lineup',
    decisionParagraphs: [
      'GoPro split its 2026 MISSION flagship tier around physical sensor area rather than stripping stabilization or build quality from the base model.',
      'If your footage lives on sunny ski slopes, trails, or water, the standard MISSION 1 captures crisp high-frame-rate action at a lower price; if dusk, forests, or indoor venues regularly ruin your shutter speeds, the MISSION 1 PRO’s larger sensor is the smarter long-term buy.',
    ],
  },
  {
    categorySlug: 'action-cameras',
    matchupSlug: 'gopro-lit-hero-vs-gopro-hero-2024',
    leftSlug: 'gopro_lit_hero',
    rightSlug: 'gopro_hero_2024',
    subtitle:
      'Compare GoPro’s two miniature budget cameras—LIT HERO vs HERO (2024)—on 4K60 frame rates, built-in LED fill light, and ultra-light mounting.',
    verdict:
      'Choose the GoPro LIT HERO if you want 4K60 smoothness (up from 4K30), an integrated front LED light for close-up vlogs or dark corners, and better frame-rate flexibility in a tiny body. Choose the HERO (2024) only at a steep budget discount when an ultra-simple 86g helmet/kid camera shooting 4K30 is all you need.',
    decisionHeading: 'Tiny sealed action cams: why 4K60 and built-in fill lighting matter',
    decisionParagraphs: [
      'Miniature non-removable-battery GoPros appeal to weight-conscious helmet, FPV, and casual family shooters who find full-size flagships bulky. The original HERO (2024) capped 4K capture at 30fps and relied entirely on post-shoot app stabilization.',
      'LIT HERO upgrades motion smoothness to 4K60 and adds a built-in front fill light, making close-range evening clips workable—though neither mini body replaces a full-size removable-battery flagship for all-day expeditions.',
    ],
  },
  {
    categorySlug: 'action-cameras',
    matchupSlug: 'gopro-mission-1-pro-vs-dji-osmo-action-6',
    leftSlug: 'gopro_mission_1_pro',
    rightSlug: 'dji_osmo_action_6',
    subtitle:
      'Compare GoPro’s 1-inch-class MISSION 1 PRO against DJI’s variable-aperture square-sensor Osmo Action 6 on reframing, price, and low-light control.',
    verdict:
      'Choose the DJI Osmo Action 6 for variable f/2.0–f/4.0 aperture control, 1:1 square open-gate 4K60 reframing, 50GB internal storage, 20m bare waterproofing, and a substantially lower launch price. Choose the GoPro MISSION 1 PRO if your workflow centers on GoPro’s 1-inch-tier flagship imaging pipeline, GPS telemetry, and existing GoPro lens/mount investments.',
    decisionHeading: 'Variable-aperture square reframing vs premium 1-inch GoPro flagship',
    decisionParagraphs: [
      'Both cameras target creators who outgrew small-sensor action cams in dim light. DJI’s Osmo Action 6 pairs a 1/1.1-inch square sensor with a mechanical variable aperture (f/2.0–f/4.0) and 50GB internal storage at a mainstream flagship price.',
      'GoPro’s MISSION 1 PRO sits in a much higher ~\$699 MSRP bracket, making it compelling primarily for shooters committed to GoPro’s color/lens ecosystem who want maximum physical sensor area.',
    ],
  },

  // ---------------------------------------------------------------------------
  // 360 CAMERAS (4 new matchups)
  // ---------------------------------------------------------------------------
  {
    categorySlug: '360-cameras',
    matchupSlug: 'insta360-x5-vs-insta360-x4',
    leftSlug: 'insta360_x5',
    rightSlug: 'insta360_x4',
    subtitle:
      'Compare Insta360 X5 and Insta360 X4 on low-light sensor size, user-replaceable outer lenses, waterproofing, and discounted 8K value.',
    verdict:
      'Choose the Insta360 X5 if you shoot action where scratched lenses are a real risk or film in mixed/low light: larger 1/1.28-inch sensors, PureVideo low-light processing, 15m waterproofing, and user-replaceable outer lenses solve the X4’s biggest ownership pain points. Choose the Insta360 X4 at a meaningful discount if you shoot mostly in bright daylight and keep lens guards attached.',
    decisionHeading: 'Both shoot 8K/30—sensor size and replaceable lenses are the real X5 upgrade',
    decisionParagraphs: [
      'Because both cameras headline 8K/30fps spherical video, spec-sheet shoppers sometimes assume image quality is identical. In practice, the X5 moves from 1/2-inch sensors to significantly larger 1/1.28-inch sensors, improving dynamic range and dusk reframing.',
      'Just as important for motorcycles, skiing, and travel: if you crack a protruding fisheye lens on the X5, you can swap it yourself with a replacement kit rather than sending the entire camera body in for factory repair.',
    ],
  },
  {
    categorySlug: '360-cameras',
    matchupSlug: 'insta360-x4-vs-insta360-x3',
    leftSlug: 'insta360_x4',
    rightSlug: 'insta360_x3',
    subtitle:
      'Compare Insta360 X4 (8K/30) against Insta360 X3 (5.7K/30) to see how much sharper reframed flat 16:9 and 9:16 clips actually look.',
    verdict:
      'Choose the Insta360 X4 for any reframed flat-video workflow: jumping from 5.7K to 8K spherical capture visibly sharpens 16:9 and vertical 9:16 crops while boosting battery capacity and adding twist-on removable lens guards. Choose the Insta360 X3 only at a deep budget clearance price for casual wide-angle social clips.',
    decisionHeading: 'Why 8K matters far more on a 360 camera than on a normal camera',
    decisionParagraphs: [
      'A 5.7K 360 video spreads its pixels across the entire sphere—meaning a tight flat 16:9 or 9:16 crop from the X3 often resolves closer to soft 1080p. Stepping up to 8K on the X4 preserves noticeably more detail after reframing.',
      'The X4 also upgrades to 5.7K/60fps for smoother action and includes cleaner twist-lock lens guards in the box, making it worth the step-up unless your budget is strictly entry-level.',
    ],
  },
  {
    categorySlug: '360-cameras',
    matchupSlug: 'dji-osmo-360-ii-vs-dji-osmo-360',
    leftSlug: 'dji_osmo_360_ii',
    rightSlug: 'dji_osmo_360',
    subtitle:
      'Compare DJI Osmo 360 II against the first-generation DJI Osmo 360 across 8K/60fps capture, user-replaceable lenses, and thermal limits.',
    verdict:
      'Choose the DJI Osmo 360 II for user-replaceable outer lenses, native 8K/60fps high-frame-rate capture, and broader DJI Mic wireless compatibility. Choose a discounted original DJI Osmo 360 if 8K/50fps and 105GB built-in storage cover your needs and you shoot carefully enough not to need field-swappable lenses—noting US official availability limits on both.',
    decisionHeading: 'Field-replaceable lenses and 8K/60fps fix the first generation’s biggest gap',
    decisionParagraphs: [
      'The original Osmo 360 debuted with large 1/1.1-inch square sensors and 105GB of built-in storage, but lacked user-replaceable outer lenses—an anxiety-inducing omission on a dual-fisheye action body.',
      'Osmo 360 II adds user-replaceable lenses and pushes maximum spherical frame rate to 8K/60fps (keep airflow in mind, as indoor static 8K/60 recording hits thermal shutdowns around ~19 minutes in independent reports). Check official regional availability and warranty terms before importing either model.',
    ],
  },
  {
    categorySlug: '360-cameras',
    matchupSlug: 'insta360-x6-vs-insta360-one-rs-1-inch-360',
    leftSlug: 'insta360_x6',
    rightSlug: 'insta360_one_rs_1_inch_360',
    subtitle:
      'Compare the modern 8K/50fps waterproof Insta360 X6 against the Leica-co-engineered dual 1-inch sensor ONE RS 1-Inch 360 Edition.',
    verdict:
      'Choose the Insta360 X6 for virtually every action, travel, and creator workflow: 8K/50fps resolution, 20m waterproofing, user-replaceable lenses, 47GB built-in storage, and 140-minute 8K/30 rated endurance. Consider the older ONE RS 1-Inch 360 Edition only for Tripod-based virtual tours or controlled low-light stills where true dual 1-inch physical sensors matter and IPX3 splash-only fragility is acceptable.',
    decisionHeading: 'Modern rugged 8K all-rounder vs delicate 6K virtual-tour specialist',
    decisionParagraphs: [
      'Do not confuse marketing labels with physical optics: the ONE RS 1-Inch 360 uses true dual 1-inch CMOS sensors co-engineered with Leica, whereas the X6 uses dual 1/1.1-inch square sensors.',
      'In real-world video, however, four years of processing advances, 8K/50fps resolution (vs 6K/30fps), 20m waterproofing (vs IPX3 rain-splash only), and replaceable lenses make the X6 dramatically more versatile outside stationary indoor tripod work.',
    ],
  },
];

export interface HydratedMatchupData {
  spec: CuratedMatchupSpec;
  path: string;
  title: string;
  description: string;
  categoryName: string;
  categoryHref: string;
  left: ComparableProduct;
  right: ComparableProduct;
  rubricRows: AlignedMetricRow[];
  specRows: NormalizedSpecRow[];
  faqs: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
}

export function hydrateComparableProduct(slug: string): ComparableProduct | null {
  const post = getPostBySlug(slug);
  if (!post) return null;
  const { metadata } = post;
  const category = PUBLISHED_CATEGORIES.find((c) => c.contentDir === metadata.category);
  const rawScore = articleScore(metadata);
  const score10 = rawScore != null ? Number((rawScore / 10).toFixed(1)) : null;

  const firstRetailer = metadata.retailerLinks
    ? Object.entries(metadata.retailerLinks).find(([, url]) => isSafeUrl(url))
    : undefined;

  return {
    slug,
    name: productNameFromTitle(metadata.title),
    title: metadata.title,
    subtitle: metadata.subtitle,
    categorySlug: category?.slug ?? metadata.category ?? 'reviews',
    categoryName: category?.shortName ?? 'Reviews',
    image: metadata.productImage || metadata.heroImage || metadata.image,
    score10,
    price: metadata.price,
    mainTradeoff: metadata.mainTradeoff ?? metadata.cons?.[0],
    primaryRetailer: firstRetailer ? { name: firstRetailer[0], url: firstRetailer[1] } : undefined,
    metrics: metadata.ratingBreakdown?.metrics ?? [],
    specs: metadata.specs ?? {},
    bestFor: deriveBestFor(metadata).slice(0, 3),
    skipIf: deriveSkipIf(metadata).slice(0, 3),
    pros: (metadata.pros ?? []).slice(0, 4),
    cons: (metadata.cons ?? []).slice(0, 4),
  };
}

export function getAllComparableProducts(): ComparableProduct[] {
  const results: ComparableProduct[] = [];
  for (const cat of PUBLISHED_CATEGORIES) {
    const posts = getPostsByCategory(cat.contentDir);
    for (const post of posts) {
      const hydrated = hydrateComparableProduct(post.slug);
      if (hydrated) results.push(hydrated);
    }
  }
  return results.sort((a, b) => (b.score10 ?? -1) - (a.score10 ?? -1) || a.name.localeCompare(b.name));
}

/**
 * Checks whether a bespoke static `app/best/<category>/compare/<slug>/page.tsx` already exists,
 * so dynamic `[matchup]` routes never collide with hand-authored comparison pages.
 */
export function hasStaticComparisonRoute(categorySlug: string, matchupSlug: string): boolean {
  const pageFile = path.join(
    process.cwd(),
    'app',
    'best',
    categorySlug,
    'compare',
    matchupSlug,
    'page.tsx',
  );
  return fs.existsSync(pageFile);
}

export function getDynamicMatchupsForCategory(categorySlug: string): CuratedMatchupSpec[] {
  if (!isCategoryPublished(categorySlug)) return [];
  return CURATED_MATCHUPS.filter(
    (m) =>
      m.categorySlug === categorySlug &&
      !hasStaticComparisonRoute(m.categorySlug, m.matchupSlug) &&
      getPostBySlug(m.leftSlug) !== null &&
      getPostBySlug(m.rightSlug) !== null,
  );
}

function buildSynthesizedFaqs(
  left: ComparableProduct,
  right: ComparableProduct,
  spec: CuratedMatchupSpec,
  specRows: NormalizedSpecRow[],
): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];

  const left5 = left.score10 != null ? (left.score10 / 2).toFixed(1) : null;
  const right5 = right.score10 != null ? (right.score10 / 2).toFixed(1) : null;

  faqs.push({
    question: `Should I buy the ${left.name} or the ${right.name}?`,
    answer:
      left5 && right5
        ? `In Verdict Hound’s rubric, the ${left.name} scores ${left5}/5 and the ${right.name} scores ${right5}/5. ${spec.verdict}`
        : spec.verdict,
  });

  if (left.bestFor[0] || right.bestFor[0]) {
    faqs.push({
      question: `Who is each model best suited for?`,
      answer: `${left.name} is best suited for: ${left.bestFor.slice(0, 2).join('; ') || 'buyers prioritizing its core feature set'}. ${right.name} is best suited for: ${right.bestFor.slice(0, 2).join('; ') || 'buyers prioritizing its distinct trade-offs'}.`,
    });
  }

  const keyDiffs = specRows.filter((r) => r.differs).slice(0, 3);
  if (keyDiffs.length > 0) {
    const diffSummary = keyDiffs
      .map((r) => `${r.label} (${left.name}: ${r.left} vs ${right.name}: ${r.right})`)
      .join('; ');
    faqs.push({
      question: `What are the biggest specification differences between ${left.name} and ${right.name}?`,
      answer: `Key specification differences include ${diffSummary}. Always verify current regional model specifications and included accessories before ordering.`,
    });
  }

  if (left.mainTradeoff || right.mainTradeoff) {
    faqs.push({
      question: `What is the main trade-off to watch out for on each product?`,
      answer: `For the ${left.name}, note: ${left.mainTradeoff ?? 'check dimensions and compatibility for your setup'}. For the ${right.name}, note: ${right.mainTradeoff ?? 'check current pricing against newer alternatives'}.`,
    });
  }

  return faqs;
}

export function buildHeadToHeadMatchupData(
  categorySlug: string,
  matchupSlug: string,
): HydratedMatchupData | null {
  if (!isCategoryPublished(categorySlug)) return null;
  const spec = CURATED_MATCHUPS.find(
    (m) => m.categorySlug === categorySlug && m.matchupSlug === matchupSlug,
  );
  if (!spec) return null;

  const left = hydrateComparableProduct(spec.leftSlug);
  const right = hydrateComparableProduct(spec.rightSlug);
  if (!left || !right) return null;

  const category = getCategoryBySlug(categorySlug);
  const leftPost = getPostBySlug(spec.leftSlug);
  const rightPost = getPostBySlug(spec.rightSlug);

  const specRows = buildNormalizedSpecRows(categorySlug, left.specs, right.specs);
  const rubricRows = alignRubricMetrics(left.metrics, right.metrics);
  const faqs = buildSynthesizedFaqs(left, right, spec, specRows);

  // Collect verified manufacturer sources from frontmatter where available
  const sourcesMap = new Map<string, string>();
  for (const post of [leftPost, rightPost]) {
    for (const src of post?.metadata.evidenceSources ?? []) {
      if (src.type === 'manufacturer' && src.url?.startsWith('https://')) {
        sourcesMap.set(src.url, src.label);
      }
    }
  }
  const sources = Array.from(sourcesMap.entries()).map(([href, label]) => ({ label, href }));

  return {
    spec,
    path: `/best/${categorySlug}/compare/${matchupSlug}`,
    title: `${left.name} vs ${right.name}`,
    description: spec.subtitle,
    categoryName: category?.shortName ?? left.categoryName,
    categoryHref: `/best/${categorySlug}`,
    left,
    right,
    rubricRows,
    specRows,
    faqs,
    sources,
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
