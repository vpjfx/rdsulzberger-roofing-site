/* R.D. Sulzberger Roofing: the settings you can edit. Change a value, save the file, reload the page. This file is loaded by index.html, privacy.html and terms.html. */
/* ------------------------------------------------------------------
   Site content. Fill these in and the page updates itself.
   Empty values show a yellow "Agregar" marker so nothing is invented.
------------------------------------------------------------------- */
const SITE = {
  badge: "images/owens-corning-logo.svg",   // Owens Corning logo file supplied by the company. Swap for the official Preferred Contractor badge when available.
  phone: "(708) 258-9553",   // from the business card
  email: "sulzberger99@yahoo.com",   // from the business card; where the estimate form sends requests
  license: "",    // Illinois roofing license number (shown in the storm section)
  hours: ["Monday to Sunday, 7 a.m. to 5 p.m."],   // shown in the contact section, the hero, the footer and the chat. The JSON-LD block in the head (openingHoursSpecification) has the same days and times: change both
  openHours: { from: 7, to: 17 },   // hours 0 to 23, Chicago time. The chat says "Open now" or "Closed right now" from this. Keep it the same as the hours line above
  weather: { name: "Peotone, Illinois", lat: 41.332, lon: -87.7905 },   // town used for the weather box and the alert bar. Change it if the work area moves
  heroPhoto: "images/crew-roof-hero.jpg",
  // Gallery. To add a photo: put the file in images/ and add one line below.
  // src and alt are required. type is the caption. kind groups photos into filter buttons
  // (they appear once two or more kinds exist, for example "Finished roofs"). place (town) and pos (crop focus) are optional.
  projects: [
    { src: "images/dormers-decking.jpg", alt: "House with two dormers and a new plywood roof deck going on, ladders at the eave and blue tarps protecting the yard", kind: "In progress", type: "New roof deck going on", pos: "50% 40%" },
    { src: "images/house-before.jpg", alt: "Back of a house with a worn, patched shingle roof, foam board on the walls and a blue tarp over the deck", kind: "Before", type: "Before: worn, patched shingles" },
    { src: "images/house-underlayment.jpg", alt: "The same house with new underlayment on the roof and bundles of shingles staged along the ridge", kind: "In progress", type: "Same house, new underlayment on" },
    { src: "images/tear-off-dumpster.jpg", alt: "Old shingles piled on a roof during tear-off, with a dumpster beside the house", kind: "In progress", type: "Tear-off, into the dumpster" },
    { src: "images/ladder-dormer.jpg", alt: "Roofer on a ladder at the eave of a brick house with a dormer wrapped in house wrap", kind: "In progress", type: "Crew at the roof edge", pos: "50% 45%" },
    { src: "images/chimney-ladder.jpg", alt: "Brick chimney with metal flashing on a shingle roof, a ladder at the eave and a work truck below", kind: "Roofs", type: "Roof with brick chimney" }
  ],
  // Job stories: one job told in Before / During / After photos. Made by add_project.py from a short manifest (title, town, season, what was done, photos).
  stories: [
    {
      "slug": "frankfort-brick-ranch-fall-2026",
      "title": "Brick ranch: full roof replacement",
      "place": "Frankfort, IL",
      "when": "Fall 2026",
      "did": [
        "Old shingles torn off down to the wood deck",
        "New synthetic underlayment, including around the skylight",
        "New shingles installed over the underlayment, with chalk lines to keep the courses straight",
        "New roof seen from the back, the side and the front of the house"
      ],
      "approved": true,
      "stages": [
        {
          "name": "During",
          "photos": [
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/during-1.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/during-1-sm.jpg",
              "w": 1400,
              "h": 1168,
              "alt": "Roof deck with the old shingles removed, bare plywood and torn shingle pieces piled on the roof, lawn and fence below",
              "cap": "Old shingles torn off, bare wood deck underneath",
              "pos": "50% 55%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/during-2.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/during-2-sm.jpg",
              "w": 1270,
              "h": 1262,
              "alt": "Brick house with a chimney, the roof covered with synthetic underlayment, bundles of shingles at the ridge and torn-off shingles collected on a blue tarp",
              "cap": "Underlayment going down, old shingles tarped",
              "pos": "50% 45%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/during-3.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/during-3-sm.jpg",
              "w": 1033,
              "h": 1400,
              "alt": "Roof covered with synthetic underlayment and stacks of shingle bundles at the ridge under a blue sky, tarp covering the debris below",
              "cap": "Shingle bundles on the roof, underlayment ready",
              "pos": "50% 70%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/during-4.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/during-4-sm.jpg",
              "w": 1050,
              "h": 1400,
              "alt": "Synthetic underlayment rolled out along a roof ridge, with a dark ice and water barrier at the edge and a second roof section beyond",
              "cap": "Underlayment along the ridge",
              "pos": "50% 40%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/during-5.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/during-5-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Roof covered with synthetic underlayment around a skylight, bundles of shingles stacked along the slope",
              "cap": "Underlayment laid around the skylight",
              "pos": "50% 40%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/during-6.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/during-6-sm.jpg",
              "w": 880,
              "h": 1400,
              "alt": "Close view of new gray shingles laid in straight courses along a red chalk line, with the underlayment edge still showing",
              "cap": "New shingles going on, straight chalk line",
              "pos": "50% 45%"
            }
          ]
        },
        {
          "name": "After",
          "photos": [
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-1.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-1-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Back of a light brick ranch house with a chimney, a finished gray shingle roof, a patio and a deck with chairs",
              "cap": "New roof on the back of the house",
              "pos": "50% 40%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-2.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-2-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Front of a light brick ranch house with a finished gray shingle roof, windows with a wreath on the front door and pumpkins by the steps",
              "cap": "The finished roof from the front",
              "pos": "50% 45%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-3.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-3-sm.jpg",
              "w": 1280,
              "h": 732,
              "alt": "Light brick ranch house at sunset with the new gray shingle roof, a garage door on the right and a green lawn in front",
              "cap": "Front view at sunset",
              "pos": "50% 40%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-4.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-4-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Back of the house with the new gray shingle roof, a skylight, a patio kitchen and a deck",
              "cap": "Back of the house, skylight on the new roof",
              "pos": "50% 35%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-5.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-5-sm.jpg",
              "w": 1400,
              "h": 970,
              "alt": "Back of the house with the new shingle roof, a chimney, patio doors and a deck with a long table",
              "cap": "New roof above the back door and patio",
              "pos": "50% 40%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-6.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-6-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Side of a light brick ranch house with the finished gray shingle roof, a gutter and a vent pipe",
              "cap": "Side of the house, finished roof",
              "pos": "50% 40%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-7.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-7-sm.jpg",
              "w": 1400,
              "h": 854,
              "alt": "Side of a light brick house with the new hip roof under a clear blue sky, a small tree and a white side door",
              "cap": "Side view of the new hip roof",
              "pos": "50% 35%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-8.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-8-sm.jpg",
              "w": 1400,
              "h": 1097,
              "alt": "Front entry of a light brick ranch house with the finished gray roof, a front door with a wreath and pumpkins on the steps",
              "cap": "Front entry under the finished roof",
              "pos": "50% 40%"
            },
            {
              "src": "images/work/frankfort-brick-ranch-fall-2026/after-9.jpg",
              "sm": "images/work/frankfort-brick-ranch-fall-2026/after-9-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Front of a light brick ranch house at dusk with the new dark roof, a two car garage and a lawn in front",
              "cap": "Front of the house at dusk",
              "pos": "50% 45%"
            }
          ]
        }
      ]
    },
    {
      "slug": "brick-bungalow-hip-roof-2026",
      "title": "Brick bungalow: new roof, start to finish",
      "place": "Country Club Hills, IL",
      "when": "Fall 2026",
      "did": [
        "Old shingles torn off down to the deck",
        "Ice and water barrier and new underlayment",
        "New Owens Corning Duration shingles",
        "New hip and ridge caps and new box vents"
      ],
      "approved": true,
      "stages": [
        {
          "name": "Before",
          "photos": [
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/before-1.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/before-1-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Front of a brick ranch house at dusk with an old dark shingle roof",
              "cap": "The house from the front, before",
              "pos": "50% 70%"
            }
          ]
        },
        {
          "name": "During",
          "photos": [
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/during-1.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/during-1-sm.jpg",
              "w": 1050,
              "h": 1400,
              "alt": "Bundles of Owens Corning Duration shingles and a roll of ice and water barrier lying on the old roof",
              "cap": "New materials on the roof: shingles and ice and water barrier",
              "pos": "50% 50%"
            },
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/during-2.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/during-2-sm.jpg",
              "w": 1050,
              "h": 1400,
              "alt": "Roof with the old shingles partly removed and new shingle bundles stacked on it, seen from above, with a roofer at the top",
              "cap": "Tear-off: the old shingles coming off",
              "pos": "50% 55%"
            },
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/during-3.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/during-3-sm.jpg",
              "w": 1050,
              "h": 1400,
              "alt": "Gray underlayment rolled out along the roof edge next to a metal drip edge, seen from above",
              "cap": "New underlayment along the eave",
              "pos": "50% 50%"
            }
          ]
        },
        {
          "name": "After",
          "photos": [
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/after-1.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/after-1-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Front of the brick ranch house with a new brown shingle roof under a clear blue sky",
              "cap": "The house from the front, new roof",
              "pos": "50% 70%"
            },
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/after-2.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/after-2-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "New brown shingle roof seen from above, with trees and neighboring houses behind",
              "cap": "New shingles on the main roof",
              "pos": "50% 50%"
            },
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/after-3.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/after-3-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "New brown shingles with fresh hip and ridge caps meeting at the peak, seen from above",
              "cap": "New hip and ridge caps meeting at the peak",
              "pos": "50% 50%"
            },
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/after-4.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/after-4-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "New brown shingle hip roof seen from above, with the garage roof and a roofer in the distance",
              "cap": "The new roof, looking toward the back",
              "pos": "50% 50%"
            },
            {
              "src": "images/work/brick-bungalow-hip-roof-2026/after-5.jpg",
              "sm": "images/work/brick-bungalow-hip-roof-2026/after-5-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Close view from above of new brown box vents and hip caps on the new roof",
              "cap": "New box vents and hip caps, close up",
              "pos": "50% 50%"
            }
          ]
        }
      ]
    },
    {
      "slug": "ranch-shed-fall-2026",
      "title": "Ranch house and shed: two new roofs",
      "place": "Kankakee, IL",
      "when": "Fall 2026",
      "did": [
        "Old shingles removed on the house and the shed",
        "New synthetic underlayment, shown here on the shed",
        "New shingles with hip and ridge caps",
        "New fascia board along the shed eave"
      ],
      "approved": true,
      "stages": [
        {
          "name": "Before",
          "photos": [
            {
              "src": "images/work/ranch-shed-fall-2026/before-1.jpg",
              "sm": "images/work/ranch-shed-fall-2026/before-1-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Old shingle roof seen from above next to a brick chimney, with worn and stained shingles, vents and a ridge",
              "cap": "Worn, stained shingles by the chimney",
              "pos": "50% 50%"
            },
            {
              "src": "images/work/ranch-shed-fall-2026/before-2.jpg",
              "sm": "images/work/ranch-shed-fall-2026/before-2-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Old hip roof covered in faded asphalt shingles, seen from above with trees and a garage behind it",
              "cap": "The old hip roof, faded and worn",
              "pos": "50% 50%"
            },
            {
              "src": "images/work/ranch-shed-fall-2026/before-3.jpg",
              "sm": "images/work/ranch-shed-fall-2026/before-3-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Front of a gray ranch house with a brick chimney and an old shingle roof, the lawn covered in fallen leaves",
              "cap": "The house from the front, before",
              "pos": "50% 60%"
            },
            {
              "src": "images/work/ranch-shed-fall-2026/before-4.jpg",
              "sm": "images/work/ranch-shed-fall-2026/before-4-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Backyard shed with worn shingles and a damaged edge along the eave",
              "cap": "The shed roof, worn shingles and a damaged edge",
              "pos": "40% 50%"
            }
          ]
        },
        {
          "name": "During",
          "photos": [
            {
              "src": "images/work/ranch-shed-fall-2026/during-1.jpg",
              "sm": "images/work/ranch-shed-fall-2026/during-1-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Backyard shed roof covered with synthetic underlayment, a new wood fascia board along the eave and a roofer carrying a shingle at the ridge",
              "cap": "Shed roof with new underlayment and a new fascia board",
              "pos": "50% 35%"
            }
          ]
        },
        {
          "name": "After",
          "photos": [
            {
              "src": "images/work/ranch-shed-fall-2026/after-1.jpg",
              "sm": "images/work/ranch-shed-fall-2026/after-1-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "New gray shingles with fresh hip caps on the house roof, seen from above, with a lawn and a spruce tree behind it",
              "cap": "New shingles and hip caps on the house",
              "pos": "50% 50%"
            },
            {
              "src": "images/work/ranch-shed-fall-2026/after-2.jpg",
              "sm": "images/work/ranch-shed-fall-2026/after-2-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Back of the gray ranch house with a new gray shingle roof, vents along the ridge and a deck below",
              "cap": "The house from the back, new roof",
              "pos": "50% 60%"
            },
            {
              "src": "images/work/ranch-shed-fall-2026/after-3.jpg",
              "sm": "images/work/ranch-shed-fall-2026/after-3-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "New gray shingle roof with pipe vents and a box vent, seen from the ridge, with the backyard and shed beyond",
              "cap": "New roof and vents, looking toward the shed",
              "pos": "50% 55%"
            },
            {
              "src": "images/work/ranch-shed-fall-2026/after-4.jpg",
              "sm": "images/work/ranch-shed-fall-2026/after-4-sm.jpg",
              "w": 1400,
              "h": 1050,
              "alt": "Backyard shed with a new dark gray shingle roof and a new wood fascia board along the eave",
              "cap": "The shed with its new roof and fascia",
              "pos": "40% 50%"
            },
            {
              "src": "images/work/ranch-shed-fall-2026/after-5.jpg",
              "sm": "images/work/ranch-shed-fall-2026/after-5-sm.jpg",
              "w": 1050,
              "h": 1400,
              "alt": "Close view of a new shingle ridge cap running along the peak of the roof, with a long shadow across it",
              "cap": "New ridge cap, close up",
              "pos": "50% 45%"
            }
          ]
        }
      ]
    }
  ],
  reviews: [],    // One line per real review: { stars: 5, quote: "Real customer words, used with their permission", name: "First name, initial", place: "Town", source: "Google", url: "link to the review" }
  rating: null,   // Only with real numbers, for example { value: 4.9, count: 23, source: "Google", url: "link to the listing" }. Adds one line of stars above the reviews.
  // Where people can read and leave reviews or find us. Leave the links empty until they exist (a yellow marker shows).
  // Google: the Google listing whose phone number matches the business card (it is listed as "Sulzberger Jr"). Confirm it is yours.
  // Instagram: the account name without the @, for example handle: "yourname".
  profiles: [
    { label: "Google", read: "https://www.google.com/maps/search/?api=1&query=R.D.%20Sulzberger%20Roofing%20Peotone&query_place_id=ChIJbzeWifoLDogRp6iiVcQYXxc", write: "https://search.google.com/local/writereview?placeid=ChIJbzeWifoLDogRp6iiVcQYXxc" },
    { label: "Instagram", handle: "rdsulzberger.roofing", readLabel: "See our posts", writeLabel: "Send a message" }
  ],
  // Trust strip above Reviews. insured and licensed: true or false (the owner confirmed both for Illinois). The license NUMBER goes in license: "..." above (optional; when it is there the strip links to the state lookup).
  // insuredNote: one line for visitors, only if it is true, for example "Certificate of insurance on request."
  trust: { insured: true, licensed: true, insuredNote: "" },
  // Numbers for the "Family owned" band. Put the real count in value. While value is null, previews show the example number
  // with a yellow marker and the live site hides that counter, so nothing unverified is published.
  stats: {
    year: 2026,
    // Numbers in the Family owned band at the bottom of the page (they count up when the band comes into view). Given by the owner on 26 Nov 2026; change them here.
    band: { jobs: 192, projects: 10000 },   // jobs: jobs done so far this year. projects: all projects done over the years ("10,000+").
    combined: true,   // true: the three counts show together as "Jobs done in 2026"; false: each service card shows its own count
    items: [
      { key: "roofs", label: "Roofs installed", value: null, example: 60 },
      { key: "repairs", label: "Repairs completed", value: null, example: 70 },
      { key: "gutters", label: "Gutter jobs finished", value: null, example: 100 }
    ]
  },
  // Roofing challenge. reward: the prize shown to Journeyman rank and up, for example "Show this screen for ...". Leave empty until the company decides.
  game: { reward: "" },
  // Service area map. miles: how far from Peotone you work. jobs: towns where jobs were really done, for example { name: "Peotone", lat: 41.332, lon: -87.7906 }. Empty = no job pins.
  area: { miles: 50, jobs: [
    { name: "Frankfort", slug: "frankfort-brick-ranch-fall-2026", lat: 41.4953, lon: -87.8484 },
    { name: "Country Club Hills", slug: "brick-bungalow-hip-roof-2026", lat: 41.5637, lon: -87.7247 },
    { name: "Kankakee", slug: "ranch-shed-fall-2026", lat: 41.1200, lon: -87.8612 }
  ] },
  // Chat. It works now with buttons and a message box that sends to the same place as the estimate form. endpoint: leave empty until a live chat or AI service is connected.
  // When it is set, free-text messages are sent to it as JSON { message, history, page } and it must answer { "reply": "text" }.
  chat: { enabled: true, endpoint: "" },
  /* "Ready to start your roof?": the questions (page quiz and chat). v = what is sent to the office, t = the button text, d = the small line under it. */
  plan: {
    stages: [
      { v: "Ready to schedule", t: "I'm ready to schedule my roof", d: "I want a date on the calendar." },
      { v: "Comparing prices", t: "I'm comparing prices", d: "I am collecting estimates." },
      { v: "Just looking", t: "I'm just looking", d: "I want to know what it takes." }
    ],
    styles: ["Ranch (one story)", "Two-story", "Bungalow", "Split-level", "Townhome or condo", "Commercial building"],
    sizes: ["Small, under 1,500 sq ft", "Medium, 1,500 to 2,500 sq ft", "Large, over 2,500 sq ft", "Not sure"],
    whens: ["As soon as possible", "Within a month", "In 1 to 3 months", "Just planning"],
    towns: ["Peotone", "Joliet", "Kankakee", "Frankfort", "Tinley Park"]
  },
  // Private lead sheet (CRM). endpoint: the web app address of the Apps Script "Code.gs" (it starts with https://script.google.com/macros/s/ and ends with /exec). Empty = off.
  // When it is set, every estimate form, chat and plan quiz that goes to Netlify also sends a copy there. Needs script.google.com and script.googleusercontent.com in connect-src of the _headers file (see LEEME).
  // The words on every estimate button. One phrase everywhere.
  cta: "Get my free estimate",
  crm: { endpoint: "" },
  netlify: true,  // Send the estimate form to Netlify Forms (the site must be hosted on Netlify with forms turned on). If sending fails, the visitor's email app opens so no request is lost.
  formAction: ""  // Optional: link from another form service (for example Formspree). When filled, it is used instead of Netlify Forms.
};
