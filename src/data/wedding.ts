import { images } from "./images";
import type { Wedding } from "@/types/wedding";

export const wedding: Wedding = {
  couple: {
    partnerOne: {
      firstName: "Arundhati",
      fullName: "Arundhati Sharma",
      parents: "daughter of Meera & Vikram Sharma",
    },
    partnerTwo: {
      firstName: "Shubham",
      fullName: "Shubham Rao",
      parents: "son of Anjali & Ramesh Rao",
    },
    hashtag: "#ArundhatiAndShubham",
  },
  date: {
    iso: "2026-01-27T11:00:00+05:30",
    display: "January 27, 2026",
    dayOfWeek: "Tuesday",
  },
  location: {
    city: "Rishikesh",
    region: "Uttarakhand",
    country: "India",
    display: "Rishikesh, Uttarakhand",
  },
  heroTagline: "Are Getting Married",
  heroImage: images.hero,
  story: {
    eyebrow: "Our Story",
    heading: "Two paths, one river",
    paragraphs: [
      "Arundhati and Shubham met on a rainy Tuesday in Bangalore, both reaching for the last umbrella at a coffee shop counter. Neither of them got the umbrella — they shared it instead, and talked for three hours after the rain had already stopped.",
      "What followed was five years of long walks, longer phone calls, and a shared belief that the best plans are the ones made together. Shubham proposed at dawn on the banks of the Ganges in Rishikesh, the town where Arundhati's grandparents were married sixty years earlier — a place that had always felt, to both of them, like the beginning of something.",
      "Now they're returning to that same riverside town to begin their next chapter, surrounded by the mountains, the people they love, and the sound of water that never seems to stop moving forward.",
    ],
    image: images.storyPortrait,
    secondaryImage: images.storySecondary,
  },
  schedule: [
    {
      day: "Sunday, January 25",
      date: "2026-01-25",
      events: [
        {
          id: "welcome-drinks",
          day: "Sunday, January 25",
          date: "2026-01-25",
          time: "6:00 PM",
          title: "Welcome Evening",
          description:
            "Kick off the weekend with drinks, small plates, and easy conversation on the riverside terrace as the sun sets over the valley.",
          location: "Riverside Terrace, Taj Rishikesh",
          attire: "Smart casual",
          image: images.schedule.welcome,
        },
      ],
    },
    {
      day: "Monday, January 26",
      date: "2026-01-26",
      events: [
        {
          id: "mehendi",
          day: "Monday, January 26",
          date: "2026-01-26",
          time: "11:00 AM",
          title: "Mehendi Morning",
          description:
            "Henna artists, marigolds, and music by the lawn. Join us for a relaxed morning of tradition and color — no experience with mehendi required.",
          location: "Garden Lawn, Taj Rishikesh",
          attire: "Bright colors encouraged",
          image: images.schedule.mehendi,
        },
        {
          id: "sangeet",
          day: "Monday, January 26",
          date: "2026-01-26",
          time: "7:30 PM",
          title: "Sangeet Night",
          description:
            "An evening of music, dancing, and a few surprise performances from both sides of the family. Come ready to dance — you've been warned.",
          location: "Grand Lawn, Taj Rishikesh",
          attire: "Festive attire",
          image: images.schedule.sangeet,
        },
      ],
    },
    {
      day: "Tuesday, January 27",
      date: "2026-01-27",
      events: [
        {
          id: "ceremony",
          day: "Tuesday, January 27",
          date: "2026-01-27",
          time: "11:00 AM",
          title: "Wedding Ceremony",
          description:
            "Our vows, exchanged riverside at the ghats as the mountains look on. A traditional ceremony rooted in both of our families' customs.",
          location: "The Ghats, Taj Rishikesh",
          attire: "Traditional Indian formal",
          image: images.schedule.ceremony,
        },
        {
          id: "reception",
          day: "Tuesday, January 27",
          date: "2026-01-27",
          time: "7:00 PM",
          title: "Reception & Dinner",
          description:
            "Dinner, toasts, and dancing under the stars to close out the celebration. Our first dance is at 9 — save room on the floor.",
          location: "Grand Ballroom, Taj Rishikesh",
          attire: "Black tie optional",
          image: images.schedule.reception,
        },
      ],
    },
    {
      day: "Wednesday, January 28",
      date: "2026-01-28",
      events: [
        {
          id: "farewell-brunch",
          day: "Wednesday, January 28",
          date: "2026-01-28",
          time: "10:00 AM",
          title: "Farewell Brunch",
          description:
            "One last, unhurried meal together before everyone heads home. Coffee, conversation, and a proper goodbye.",
          location: "Riverside Terrace, Taj Rishikesh",
          attire: "Casual",
          image: images.schedule.brunch,
        },
      ],
    },
  ],
  venue: {
    name: "Taj Rishikesh",
    location: "Rishikesh, Uttarakhand, India",
    address: "Taj Rishikesh Resort & Spa, Badrinath Road, Rishikesh, Uttarakhand 249201",
    description:
      "Set where the Ganges meets the foothills of the Himalayas, Taj Rishikesh brings together quiet luxury and the raw beauty of the mountains. Our celebration will unfold across the resort's riverside terraces, lantern-lit lawns, and open-air ghats — a setting we fell in love with the moment we saw it.",
    mapUrl: "https://maps.google.com/?q=Taj+Rishikesh+Resort+and+Spa",
    image: images.venue,
    secondaryImage: images.venueSecondary,
  },
  travel: {
    gettingThere: {
      id: "getting-there",
      title: "Getting There",
      body: "The nearest airport is Jolly Grant Airport (DED) in Dehradun, roughly 45 minutes from the venue, with regular connections from Delhi. For a more scenic arrival, the Delhi–Rishikesh drive takes about 5.5 hours through the foothills. We'll be organizing shared shuttles from Delhi and Dehradun on January 24th and 25th — details to follow closer to the date.",
      image: images.travel.gettingThere,
    },
    stay: {
      id: "where-to-stay",
      title: "Where to Stay",
      body: "We've held room blocks at Taj Rishikesh and two nearby partner hotels for out-of-town guests. Rooms are available at a discounted rate through January 10th — we recommend booking early, as Rishikesh is a popular season for travel.",
      image: images.travel.stay,
    },
    hotels: [
      {
        id: "taj-rishikesh",
        name: "Taj Rishikesh Resort & Spa",
        description: "Our wedding venue. Riverside rooms with mountain views, five minutes from the ghats.",
        priceRange: "₹18,000 – ₹32,000 / night",
        distance: "On-site",
        bookingUrl: "https://www.tajhotels.com/",
      },
      {
        id: "ananda-spa",
        name: "Ananda in the Himalayas",
        description: "A tranquil wellness retreat set in the hills, roughly 20 minutes from the venue.",
        priceRange: "₹25,000 – ₹45,000 / night",
        distance: "20 min drive",
        bookingUrl: "https://www.anandaspa.com/",
      },
      {
        id: "riverside-cottages",
        name: "Riverside Cottages Rishikesh",
        description: "A relaxed, boutique option directly on the river, ten minutes from the venue.",
        priceRange: "₹6,500 – ₹11,000 / night",
        distance: "10 min drive",
        bookingUrl: "https://www.booking.com/",
      },
    ],
    transportation: {
      id: "transportation",
      title: "Getting Around",
      body: "Shuttles will run between the partner hotels and the venue for every event on the schedule — no need to arrange your own transport for the weekend. If you'd like to explore Rishikesh independently, local taxis and auto-rickshaws are easy to arrange through the hotel concierge.",
      image: images.travel.transportation,
    },
    activities: {
      intro:
        "If you're arriving a few days early or staying on afterward, Rishikesh has plenty to offer beyond the wedding weekend.",
      items: [
        {
          id: "laxman-jhula",
          name: "Laxman Jhula & Ram Jhula",
          description: "Iconic pedestrian suspension bridges over the Ganges, lined with shops, cafés, and temples.",
        },
        {
          id: "yoga",
          name: "Sunrise Yoga on the Ganges",
          description: "Rishikesh is the self-proclaimed yoga capital of the world — most hotels offer riverside sessions at dawn.",
        },
        {
          id: "rafting",
          name: "White-Water Rafting",
          description: "Half-day rafting trips run daily on the Ganges, with routes suited to first-timers and thrill-seekers alike.",
        },
        {
          id: "beatles-ashram",
          name: "Beatles Ashram",
          description: "The former Maharishi ashram where the Beatles wrote much of the White Album, now covered in murals.",
        },
        {
          id: "aarti",
          name: "Ganga Aarti at Triveni Ghat",
          description: "A nightly ceremony of fire, chanting, and floating candles along the river — best watched at dusk.",
        },
        {
          id: "waterfalls",
          name: "Neer Garh Waterfall",
          description: "An easy hike through the forest leads to a series of natural swimming pools and waterfalls.",
        },
      ],
      image: images.travel.explore,
    },
  },
  gallery: images.gallery.map((image, index) => ({
    id: `gallery-${index + 1}`,
    ...image,
    featured: index === 0 || index === 4,
  })),
  faq: [
    {
      id: "attire",
      question: "What should I wear?",
      answer:
        "Attire varies by event — check the schedule for specific guidance. Broadly, expect festive and colorful for the mehendi and sangeet, traditional formal for the ceremony, and black tie optional for the reception. Comfortable shoes are worth packing; several events take place on grass or riverside stone.",
    },
    {
      id: "arrival",
      question: "What time should I arrive?",
      answer:
        "We recommend arriving in Rishikesh by the afternoon of January 24th to settle in before the welcome evening on the 25th. Shuttles from Delhi and Dehradun will be arranged for the 24th and 25th — a detailed itinerary will be sent to all confirmed guests in November.",
    },
    {
      id: "children",
      question: "Are children invited?",
      answer:
        "We love your little ones, but we've decided to make this an adults-only celebration so all our guests can fully relax and enjoy the weekend. We hope this gives you a rare weekend off, too — thank you for understanding.",
    },
    {
      id: "transportation",
      question: "Is there transportation?",
      answer:
        "Yes. Shuttles will run between the partner hotels and every event venue throughout the weekend, so you won't need to arrange your own transport once you arrive. See the Travel page for the full shuttle schedule.",
    },
    {
      id: "weather",
      question: "What is the weather like?",
      answer:
        "Late January in Rishikesh is cool and clear — daytime temperatures around 18–20°C (64–68°F), dropping to 6–8°C (43–46°F) at night. We recommend layers, a warm jacket for evening events, and a light scarf or shawl.",
    },
    {
      id: "lodging",
      question: "Where should I stay?",
      answer:
        "We've held discounted room blocks at Taj Rishikesh (our venue) and two nearby partner hotels. Booking details and links are on the Travel page — we recommend reserving before January 10th, as it's a popular travel season in the region.",
    },
  ],
  registry: {
    intro:
      "Your presence at our wedding is the only gift we could ask for. For those who'd still like to give something, we've put together a small registry — including a fund for the honeymoon adventure we're still planning.",
    items: [
      {
        id: "honeymoon-fund",
        name: "Honeymoon Fund",
        description: "Help send us on our first trip as a married couple — destination still under debate.",
        url: "https://www.honeyfund.com/",
      },
      {
        id: "home-registry",
        name: "For the New Home",
        description: "A curated list of pieces for the home we're building together in Bangalore.",
        url: "https://www.amazon.in/wedding/registry",
      },
      {
        id: "charity",
        name: "In Lieu of Gifts",
        description: "A donation in our names to a river conservation charity close to our hearts.",
        url: "https://www.givewell.org/",
      },
    ],
  },
  rsvp: {
    heading: "We can't wait to celebrate with you.",
    body: "Please let us know if you'll be joining us in Rishikesh. We kindly ask for your response by December 15, 2025.",
    deadline: "December 15, 2025",
    backgroundImage: images.rsvpBackground,
  },
  nav: [
    { label: "Story", href: "/#story" },
    { label: "Schedule", href: "/schedule" },
    { label: "Venue", href: "/#venue" },
    { label: "Travel", href: "/travel" },
    { label: "FAQ", href: "/faq" },
    { label: "RSVP", href: "/rsvp" },
  ],
};
