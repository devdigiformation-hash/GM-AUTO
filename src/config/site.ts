import { ServiceItem, SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  brand: {
    name: "GM AUTO",
    tagline: "Reliable Car Care, From Engine to Finish",
    subheadline: "Pakistani automotive repair workshop specializing in mechanical overhauls, computerized scanning, AC climate systems, precision PDR denting, and oven-cured paint finishing.",
  },
  contact: {
    phone: "+923244070500",
    phoneDisplay: "0324 4070500",
    whatsappNumber: "923244070500",
    whatsappUrl: "https://wa.me/923244070500?text=Hello%20GM%20AUTO%2C%20I%20would%20like%20to%20inquire%20about%20vehicle%20repair%20services.",
    emailPlaceholder: "inquiries@gmauto.pk",
    addressPlaceholder: "Main Automotive Hub, Workshop Lane, Pakistan (Verify Pin on Booking)",
    hoursPlaceholder: "Monday – Saturday: 9:00 AM – 8:00 PM (Friday Break 1:00 PM – 2:30 PM)",
  },
  navigation: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Our Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
};

// Generate frame array helper
const generateFrames = (folder: string, count: number): string[] => {
  return Array.from({ length: count }, (_, i) => `/sequences/${folder}/frame_${String(i + 1).padStart(3, '0')}.jpg`);
};

export const servicesData: ServiceItem[] = [
  {
    id: "mechanical",
    sequenceId: "video_01",
    title: "Mechanical Repair & Suspension",
    subtitle: "Complete Engine Overhauls, Precision Suspension & Drivetrain Servicing",
    badge: "Core Mechanical",
    layout: "hero",
    description: "Thorough engine inspection, valve adjustments, clutch assembly overhauls, steering rack alignment, and heavy-duty suspension shock absorber replacement for Pakistani road resilience.",
    detailedScope: "Engine head gasket replacement, piston ring & bearing overhauls, timing belt/chain replacement, steering box rebuilds, front lower control arms, tie rod ends, stabilizer bar link bushings, and brake disc skimming.",
    highlights: [
      "OEM-grade engine diagnostics & mechanical overhaul",
      "Shock absorbers, struts & polyurethane/rubber bushings",
      "Manual & automatic transmission fluid flush & clutch repair",
      "Brake master cylinder, ABS sensor & caliper maintenance"
    ],
    vehicleFocus: "Toyota Corolla, Honda City, Suzuki, and all domestic Japanese & local sedans/hatchbacks",
    approvedDuration: 15,
    actualDuration: 14.93,
    frameCount: 75,
    frames: generateFrames("video_01", 75),
    firstFrame: "/sequences/video_01/frame_001.jpg",
  },
  {
    id: "diagnostics",
    sequenceId: "video_02",
    title: "Auto Electrical & Computer Diagnostics",
    subtitle: "OBD-II Live Telemetry, ECU Fault Scanning & Electrical Troubleshooting",
    badge: "Digital Diagnostics",
    layout: "zigzag-left",
    description: "State-of-the-art diagnostic scanner inspection resolving check engine lights, rough idling, misfires, throttle sensor calibrations, and harness wiring continuity faults.",
    detailedScope: "ECU, BCM, and ABS module scanning, live parameter datalogging, O2 sensor diagnostics, fuel injector pulse testing, ignition coil testing, starter motor draw test, alternator charging ripple voltage, and battery load testing.",
    highlights: [
      "Comprehensive multi-module ECU/OBD-II error code scanning",
      "Wiring harness short-circuit, ground fault & corrosion testing",
      "Ignition coil, fuel injection & electronic throttle calibration",
      "Alternator charging circuit & starting system diagnosis"
    ],
    vehicleFocus: "Kia Stonic, Sportage, Hyundai, Honda, Toyota, BMW & Euro vehicle systems",
    approvedDuration: 10,
    actualDuration: 10.00,
    frameCount: 50,
    frames: generateFrames("video_02", 50),
    firstFrame: "/sequences/video_02/frame_001.jpg",
  },
  {
    id: "ac-repair",
    sequenceId: "video_03",
    title: "Car AC Repair & Climate Systems",
    subtitle: "Nitrogen Leak Testing, Compressor Repair & Compliant Gas Recharge",
    badge: "Climate Comfort",
    layout: "zigzag-right",
    description: "Comprehensive air conditioning maintenance designed for scorching summer temperatures. High-pressure leak detection, compressor magnetic clutch servicing, evaporator cleaning, and verified R134a charging.",
    detailedScope: "High-pressure nitrogen pressure testing, vacuum moisture evacuation, compressor piston seal renewal, condenser fan testing, cabin pollen filter cleaning, dashboard removal for cooling coil replacement, and heater core valve inspection.",
    highlights: [
      "Pressurized nitrogen leak testing across lines & seals",
      "Compressor rebuilding, magnetic clutch & oil leveling",
      "Cooling coil (evaporator) & condenser ultrasonic flush",
      "Compliant R134a refrigerant recovery & precision weight charging"
    ],
    vehicleFocus: "Mercedes-Benz, Suzuki Mehran, Alto, Cultus, Civic, Corolla & modern crossovers",
    approvedDuration: 10,
    actualDuration: 10.00,
    frameCount: 50,
    frames: generateFrames("video_03", 50),
    firstFrame: "/sequences/video_03/frame_001.jpg",
  },
  {
    id: "denting",
    sequenceId: "video_04",
    title: "Denting & Bumper Repair",
    subtitle: "Paintless Dent Removal (PDR), Panel Realignment & Plastic Welding",
    badge: "Precision Bodywork",
    layout: "zigzag-left",
    description: "Master panel beaters utilizing modern paintless dent removal tools for minor door dings and hail damage, combined with hydraulic pulling and thermal plastic welding for cracked or dislodged bumpers.",
    detailedScope: "PDR dry dent manipulation behind metal skin, stud-welder dent pulling for creased panels, door skin alignment, fender margin squaring, polyolefin plastic bumper welding, and OEM clip tab reinforcement.",
    highlights: [
      "PDR (Paintless Dent Repair) protecting factory clearcoat",
      "Precision panel contouring & bodyline restoration",
      "Bumper crack repair via thermal plastic staple welding",
      "Body gap realignment matching original manufacturer specs"
    ],
    vehicleFocus: "Audi sedans, Kia Sportage, Toyota Fortuner, Yaris, Vezel & all passenger cars",
    approvedDuration: 10,
    actualDuration: 10.00,
    frameCount: 50,
    frames: generateFrames("video_04", 50),
    firstFrame: "/sequences/video_04/frame_001.jpg",
  },
  {
    id: "painting",
    sequenceId: "video_05",
    title: "Car Painting & Body Finishing",
    subtitle: "Surface Sanding, 2K Epoxy Primer, Exact Color Matching & Clearcoat Finish",
    badge: "Showroom Finish",
    layout: "zigzag-right",
    description: "Multi-stage refinishing process starting with feather-edge sanding and flexible polyester filler, followed by computerized color matching, thorough newspaper/masking protection, and high-solid protective clearcoat.",
    detailedScope: "Degreasing, bare metal etch priming, 2K surfacer primer, wet sanding with P800/P1000 micro-abrasives, computerized metallic pearl shade formulation, dual-coat base application, anti-scratch clearcoat, and heat lamp baking.",
    highlights: [
      "Rigorous multi-stage surface prep & anti-corrosion primer",
      "Computerized spectrophotometer color matching for zero mismatch",
      "Sealed spray application with premium 2K acrylic urethane",
      "Post-bake mirror finish compounding & swirl-free glaze"
    ],
    vehicleFocus: "Full car resprays, single panel touchups, bumper facias & metallic/pearl sedans",
    approvedDuration: 10,
    actualDuration: 10.00,
    frameCount: 50,
    frames: generateFrames("video_05", 50),
    firstFrame: "/sequences/video_05/frame_001.jpg",
  },
];
