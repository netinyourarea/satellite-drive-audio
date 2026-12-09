import svcRadio from "@/assets/svc-radio.jpg";
import svcConsole from "@/assets/svc-console.jpg";
import svcAudio from "@/assets/svc-audio.jpg";
import techCockpit from "@/assets/tech-cockpit.jpg";

/* NOTE: images are placeholders. Replace the imports above with real product
   photography (same file names under src/assets) when available. */

export type Product = {
  id: string;
  name: string;
  short: string;
  highlight: string;
  img: string;
  alt: string;
  intro: string;
  description: string;
  features: string[];
  benefits: string[];
  uses: string[];
  highlights: string[];
};

export const products: Product[] = [
  {
    id: "satellite-radio-tuner-kit",
    name: "Satellite Radio Tuner Kit",
    short: "Adds satellite radio to a compatible car, with the tuner, antenna and cabling in one kit.",
    highlight: "Reliable reception on long drives",
    img: svcRadio,
    alt: "Car dashboard with satellite radio display",
    intro: "The simplest way to add satellite radio to your car.",
    description:
      "The kit brings the satellite signal into your car and plays it through your existing sound system. Because the signal comes from satellites, your channels keep playing on long drives without retuning between cities. Service plan and activation are handled separately, and we explain what you need.",
    features: [
      "Tuner, antenna and cabling supplied together",
      "Plays through your car's existing audio input",
      "Channel presets and an easy-to-read display",
      "Antenna made for roof or glass placement",
      "Setup guidance from our team",
    ],
    benefits: [
      "Keeps playing across long distances",
      "Works with many cars that have no built-in satellite radio",
      "We confirm it suits your car before you buy",
    ],
    uses: ["Daily commuting", "Long road trips", "Work trucks and vans", "Older vehicles"],
    highlights: ["Complete kit", "Antenna and signal advice", "Compatibility checked first"],
  },
  {
    id: "smart-touchscreen-head-unit",
    name: "Smart Touchscreen Head Unit",
    short: "A modern touchscreen that replaces your old stereo and puts music, maps and calls in one place.",
    highlight: "Modern controls, familiar dash",
    img: svcConsole,
    alt: "Center console with touchscreen display in a car",
    intro: "Bring a modern screen to an older dashboard.",
    description:
      "A head unit is the main screen and controller of your car audio. This touchscreen model gives you a clear display, easy menus and phone connection, so you can play music, follow directions and take calls with less fuss. We help you check that it fits your dashboard.",
    features: [
      "Touchscreen with simple menus",
      "Phone connection for music, maps and calls",
      "Radio and satellite radio support",
      "Outputs for speakers and a subwoofer",
      "Backup camera input on supported setups",
    ],
    benefits: [
      "One screen for audio, navigation and calls",
      "A clear upgrade for older factory stereos",
      "Room to add speakers or a subwoofer later",
    ],
    uses: ["Cars with an outdated stereo", "Drivers who use phone navigation", "Audio upgrade projects", "Family cars"],
    highlights: ["Easy to use", "Phone friendly", "Fit checked for your car"],
  },
  {
    id: "premium-component-speaker-system",
    name: "Premium Component Speaker System",
    short: "Separate tweeters and woofers for clearer vocals and more detailed sound.",
    highlight: "Clearer, more detailed sound",
    img: svcAudio,
    alt: "Premium car door speaker grille",
    intro: "Hear more detail in the music you already love.",
    description:
      "A component system splits each speaker into a woofer for lower tones and a tweeter for higher tones, with a crossover to send each the right sound. Placed well, this gives clearer vocals and a wider soundstage than most factory speakers. We help you check sizes for your doors.",
    features: [
      "Separate woofers and tweeters",
      "Crossovers included to balance the sound",
      "Sizes matched to your car's speaker locations",
      "Works with factory or aftermarket stereos",
      "Mounting hardware and guidance",
    ],
    benefits: [
      "Clearer vocals and sharper detail",
      "A noticeable step up from standard speakers",
      "Pairs well with a head unit or subwoofer",
    ],
    uses: ["Music lovers", "Speaker upgrades", "Satellite radio listening", "Daily drivers"],
    highlights: ["Clearer sound", "Size matched to your car", "Easy to pair with other gear"],
  },
  {
    id: "compact-powered-subwoofer",
    name: "Compact Powered Subwoofer",
    short: "A space-saving bass speaker with its own amplifier, for deeper, fuller sound.",
    highlight: "Fuller bass without taking over the trunk",
    img: techCockpit,
    alt: "Modern car cockpit and audio system",
    intro: "Add the low notes your speakers can't reach.",
    description:
      "Most car speakers struggle with deep bass. A powered subwoofer has its own amplifier, so it adds low-end depth without needing extra equipment. Its compact size suits cars, trucks and SUVs where space is tight, and it works alongside your current speakers.",
    features: [
      "Built-in amplifier",
      "Compact enclosure that saves space",
      "Level control to set the bass you like",
      "Connects to most factory and aftermarket stereos",
      "Install guidance from our team",
    ],
    benefits: [
      "Deeper, fuller sound at any volume",
      "Takes the strain off your main speakers",
      "Simple to add to an existing system",
    ],
    uses: ["Small cars and trucks", "Music and podcasts", "Adding bass to factory audio", "Streaming and satellite radio"],
    highlights: ["Powered and compact", "Adjustable bass", "Easy add-on"],
  },
];
