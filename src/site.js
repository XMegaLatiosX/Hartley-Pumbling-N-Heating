// Everything that changes from client to client lives here.
// Phone numbers are Ofcom "drama" numbers (never assigned to anyone).

const photo = (id, w = 1400) => `https://unsplash.com/photos/${id}/download?w=${w}`

export const SITE = {
  name: 'Hartley',
  trade: 'Plumbing & Heating',
  city: 'Leeds',
  phone: '0113 496 0123',
  phoneHref: 'tel:+441134960123',
  whatsapp: '447700900123',
  email: 'hello@hartleyplumbing.co.uk',
  gasSafe: '000000',
  hours: { open: 7.5, close: 19, days: [1, 2, 3, 4, 5, 6] }, // Mon–Sat, 7:30–19:00
  rating: 4.9,
  reviewCount: 186,

  photos: {
    hero: photo('jaP5ClBdIyU', 1600), // plumber working in a bathroom
    cabinet: photo('wzIjLL4KB-4'), // pipe under a sink
    heater: photo('kxuz4YrLxSc'), // fixing a water heater
    wall: photo('c314Gh8dXAo'), // pipe in a wall
    gauge: photo('rmkGUywYGeA', 900), // red valve + pressure gauge
    radiator: photo('ihx1LdtnGXw'),
    thermostat: photo('fSLI8RdCdyk', 900), // reads 19.5
    bathroom: photo('F1tC72f9648'),
    toilet: photo('VAGbjhkxg6I'),
  },

  // Postcode districts and how fast we usually get there
  coverage: [
    { prefix: 'LS', label: 'Leeds', eta: 'usually with you within 2 hours', core: true },
    { prefix: 'WF', label: 'Wakefield side', eta: 'usually same day' },
    { prefix: 'BD', label: 'Bradford side', eta: 'usually same day' },
    { prefix: 'HG', label: 'Harrogate side', eta: 'usually next morning' },
  ],

  areas: [
    'Headingley', 'Chapel Allerton', 'Roundhay', 'Horsforth', 'Kirkstall', 'Meanwood',
    'Morley', 'Pudsey', 'Rothwell', 'Garforth', 'Otley', 'Wetherby', 'Armley', 'Moortown',
  ],

  services: [
    { name: 'Emergency leaks', price: 'from £85', note: 'Burst pipes, leaks through the ceiling, no water. Day or night.', photo: 'cabinet' },
    { name: 'Boiler repair', price: 'from £95', note: 'Fault codes, no heating, no hot water, low pressure. All the main makes.', photo: 'heater' },
    { name: 'Annual boiler service', price: '£79', note: 'Keeps the warranty valid and catches problems before January does.', photo: 'gauge' },
    { name: 'New boiler fitted', price: 'from £1,850', note: 'Combi swaps usually done in a day, with up to 10 years warranty.', photo: 'wall' },
    { name: 'Radiators & power flush', price: 'from £350', note: 'Cold spots, noisy pipes, rads that never get properly warm.', photo: 'radiator' },
    { name: 'Bathroom installs', price: 'from £4,500', note: 'Strip-out to tiling, one team, one price agreed up front.', photo: 'bathroom' },
  ],

  steps: [
    { t: 'Call or send a photo', d: 'A quick video of the problem on WhatsApp usually tells us what to bring.' },
    { t: 'Fixed price first', d: 'You get the price before we pick up a tool. If it changes, we ask before carrying on.' },
    { t: 'Sorted, cleaned up', d: 'Dust sheets down, old parts taken away, and you see it working before we leave.' },
    { t: '12-month guarantee', d: 'On parts and labour. If it plays up again, we come back free.' },
  ],

  reviews: [
    { name: 'Sarah M.', area: 'Headingley', when: '2 weeks ago', text: 'Boiler died on a Sunday night with two kids in the house. Dan was here before 9 on Monday and had it going by 10. Told us the price on the doorstep and stuck to it.' },
    { name: 'Rob T.', area: 'Horsforth', when: '1 month ago', text: 'Water coming through the kitchen ceiling. They talked me through turning the stop tap off on the phone, then turned up 40 minutes later. Proper lads.' },
    { name: 'Priya K.', area: 'Chapel Allerton', when: '3 months ago', text: 'New combi fitted in a day, old one taken away and everything hoovered after. Explained the thermostat to my mum twice without a sigh.' },
    { name: 'Gary W.', area: 'Morley', when: '5 months ago', text: 'Had three quotes for a power flush. Hartley were the only ones who actually came out to look first. Rads are red hot now.' },
  ],

  faq: [
    { q: 'Do you charge a call-out fee?', a: 'Not in LS postcodes. Outside Leeds it is a flat £30, taken off the bill if you go ahead.' },
    { q: 'Are you Gas Safe registered?', a: 'Yes, every engineer who touches gas is on the Gas Safe Register. Ask to see the ID card at the door, we will not mind.' },
    { q: 'Do you work weekends and nights?', a: 'Normal hours are Monday to Saturday, 7:30 to 7. Emergencies (leaks, no heating with kids or elderly at home) we answer 24/7.' },
    { q: 'How do I pay?', a: 'Card on the day, bank transfer or Apple Pay. Big jobs like new boilers and bathrooms can be split into stages.' },
    { q: 'Can you work with my landlord or letting agent?', a: 'Yes. We send the invoice and photos straight to them, and do Gas Safety Certificates (CP12) for landlords.' },
  ],
}
