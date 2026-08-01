/**
 * FAQ content. Feeds both the visible accordion and the FAQPage JSON-LD, which
 * is why `lib/faq.ts` exists — Google only honours the markup when the answer
 * in the structured data is the answer a visitor can actually read.
 *
 * Per language these are worth real thought rather than translation: the
 * questions ARE search queries, and the queries people type differ by market.
 * "Can I use my phone as a compass?" has a direct equivalent in most
 * languages; "How do I enable my browser's compass?" often does not, and the
 * question worth answering there is a different one.
 *
 * Plain strings, no markup: nothing that can differ between the serialised
 * `text` field and the rendered DOM.
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: 'Do online compasses work on desktop PCs?',
      a: "Not really, and any that appear to are showing you an animation. A compass needs a magnetometer, and desktops and virtually all laptops do not have one — there is no software fix, because the hardware is not there. This page checks, and labels the dial 'demo reading' rather than pretending. Use Sun Position instead: knowing where the sun is tells you which way you are facing.",
    },
    {
      q: 'Can I use my phone as a compass?',
      a: 'Yes. Practically every smartphone made since around 2010 contains a magnetometer — the same chip the built-in compass and maps apps read. Open this page on the phone, allow motion access when it asks, and the dial tracks as you turn. On iPhone and iPad you get a permission prompt the first time, because iOS gates motion sensors behind one; Android normally starts without asking.',
    },
    {
      q: 'How accurate is a digital compass?',
      a: 'A calibrated phone magnetometer, held clear of interference, is typically good to a few degrees — comparable to a decent handheld baseplate compass. The limit is almost never the maths, it is the surroundings. Nearby metal, magnets or electrical current can drag a reading 10 to 20 degrees off, and a phone that has not been calibrated in a while can be worse than that.',
    },
    {
      q: 'How do I calibrate an online compass?',
      a: 'Move the phone in a slow figure-8, turning your wrist as you go so the device passes through as many different orientations as possible. That is what lets the operating system re-solve the magnetometer offsets. This page shows a guide with a ring that fills as you cover new angles, so you can see when you have done enough instead of waving hopefully. Stay clear of metal and magnets while you do it.',
    },
    {
      q: "How do I enable my browser's compass?",
      a: 'On Android there is nothing to enable — the page begins reading device orientation as soon as it loads. On iPhone and iPad, tap Enable Compass and choose Allow on the prompt; iOS requires that tap, so it cannot happen automatically. If you blocked it previously the prompt will not reappear, so clear the permission for this site in your browser settings, reload, and tap again.',
    },
    {
      q: "What's the difference between magnetic north and true north?",
      a: 'True north is the geographic pole, the north on every map. Magnetic north is where the field lines converge — currently in the Arctic Ocean, and drifting. The angle between them is magnetic declination, and it depends where you stand: under a degree in much of the UK, over 20 in parts of Alaska. Switch to True North and the World Magnetic Model corrects for it, usually with no location prompt — declination varies slowly enough that a rough position suffices.',
    },
    {
      q: 'Is this online compass accurate?',
      a: "It is as accurate as your phone's magnetometer, which is the ceiling for any compass app. What this page adds is tilt compensation: it follows both the top edge of the phone and where the rear camera points, fading between them, so raising the phone to sight a landmark does not corrupt the reading. True north comes from the World Magnetic Model for your position, not a fixed offset.",
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: 'How accurate is a sun compass?',
      a: "The sun's position is predictable to a fraction of a degree, so the maths is never the weak link. Your accuracy comes down to judging where the sun is by eye and how squarely you line yourself up — in practice a few degrees, which still beats an uncalibrated magnetometer beside a car. Be wary around solar noon in summer, when the sun is high and its bearing swings fastest.",
    },
    {
      q: "How do I calculate the sun's position for any date?",
      a: "Use the date control above the dial: step a day at a time with the arrows, or open the calendar and pick one. Then drag the time slider to the moment you want. Direction, angle and marker all follow, and the day's sunrise, sunset and twilight times update with it. Both settings go into the page address, so the view is a link you can save or send.",
    },
    {
      q: 'What is solar azimuth?',
      a: "Solar azimuth is the compass bearing of the sun, measured clockwise from north: 0° is north, 90° east, 180° south, 270° west. Paired with altitude — the angle above the horizon — it pins the sun's position in the sky completely. Both are shown under the dial here, with the azimuth also written out in words, so 168° reads as south-southeast.",
    },
    {
      q: 'How do I find golden hour time?',
      a: 'Open More sun times. Morning golden hour ends at the time listed there; evening golden hour starts at the other. Both are set by the sun sitting 6° above the horizon, which is the low, warm, long-shadowed light photographers mean by the term. The band lasts longer the further you are from the equator — near midsummer at high latitudes it can stretch for hours.',
    },
    {
      q: "Why does the sun's direction change throughout the day?",
      a: 'Because the Earth turns. The sun comes up in the east, crosses the sky and goes down in the west, passing due south around solar noon if you are in the northern hemisphere. How far the bearing travels depends on the season: about 180° at the equinoxes, considerably more in summer and less in winter. In London it sets at 311° at midsummer and 232° at midwinter, a swing of nearly 80° across the year.',
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: 'How accurate is a moon compass?',
      a: "The moon's position here is computed to a small fraction of a degree, so as with the sun the limit is you, not the maths — expect a few degrees sighting by eye, and a little worse on a thin crescent where the centre is harder to judge. The moon also runs about 50 minutes later each day, so a bearing you noted last night will not hold tonight.",
    },
    {
      q: 'What is lunar azimuth?',
      a: "Lunar azimuth is the compass bearing to the moon, measured clockwise from north — 0° north, 90° east, 180° south, 270° west. With altitude, the angle above the horizon, it fixes the moon's position completely. Both sit under the dial here, and the azimuth is spelled out in words too, so 214° also reads as southwest.",
    },
    {
      q: 'Which direction should I look to see the moon?',
      a: "Whatever the dial says. The needle points along the moon's bearing and the marker sits on the ring in that direction, so turn until you are facing it. Check the altitude too — a negative figure means it is below the horizon and no amount of looking will help, and the note tells you how long until it rises. On a phone, Facing turns the dial with you so you can line the marker up with the top.",
    },
    {
      q: 'Is the moon visible during the day?',
      a: 'Often, yes — the moon spends about as much time above the horizon in daylight as it does at night. It is easiest to spot around first and last quarter, when it sits high in a blue sky and far enough from the sun to stand out. A full moon is the exception: it rises near sunset and sets near sunrise, so it is effectively a night-only sight.',
    },
    {
      q: 'Does this work on both Desktop and Phone?',
      a: 'Yes, and unlike the compass page it needs no sensor at all — just a location and a clock, both of which a desktop has. Everything here works the same in a laptop browser as it does on a phone. The one phone-only extra is Facing, which uses the magnetometer to rotate the dial as you turn; on a computer the dial stays north-up, which is perfectly usable.',
    },
  ] satisfies FaqItem[],
};
