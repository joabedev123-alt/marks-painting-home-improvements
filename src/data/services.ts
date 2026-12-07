import type { Photo, Status } from "./types";

export type ServiceCategory = "interior" | "finishes" | "exterior";

export const serviceCategories: { id: ServiceCategory; title: string; intro: string }[] = [
  { id: "interior", title: "Interior Remodeling", intro: "Rooms you use every day, planned around how your household actually lives." },
  { id: "finishes", title: "Painting & Carpentry", intro: "The preparation and detail work that decides how a finished space looks up close." },
  { id: "exterior", title: "Exterior & Outdoor", intro: "Improvements to the outside of your home and the space around it." },
];

export type Service = {
  slug: string;
  name: string;
  /** Only "published" services appear in menus, pages, the form and the sitemap. */
  status: Exclude<Status, "sample">;
  featured: boolean;
  category: ServiceCategory;
  icon: string;
  summary: string;
  headline: string;
  description: string[];
  /** "proposed": shown as planning topics. "confirmed": shown as included scope. */
  scopeStatus: "proposed" | "confirmed";
  scope: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  photo: Photo;
  gallery: Photo[];
};

export const services: Service[] = [
  {
    slug: "kitchen-remodeling",
    name: "Kitchen Remodeling",
    status: "published",
    featured: true,
    category: "interior",
    icon: "grid-3x3-gap",
    summary: "Layouts, cabinetry, countertops and finishes planned around the way you cook and gather.",
    headline: "Kitchen Remodeling in Connecticut",
    description: [
      "A good kitchen starts with the layout: where you prep, where you cook, where people stand when they keep you company. We talk through those habits before anyone picks a cabinet color.",
      "From there, finishes are chosen as a set, so cabinets, counters, backsplash, flooring and lighting read as one room.",
    ],
    scopeStatus: "proposed",
    scope: [
      { title: "Layout and flow", text: "Work zones, island or peninsula, clearances and appliance placement." },
      { title: "Cabinets and storage", text: "Replacement or refresh, door style, hardware and pantry space." },
      { title: "Counters and backsplash", text: "Surface materials, edge profiles, tile pattern and grout." },
      { title: "Lighting and utilities", text: "Task and pendant lighting, outlet locations and any plumbing moves." },
    ],
    faqs: [
      { q: "Can I keep my current kitchen layout?", a: "Yes, that is worth discussing. Keeping plumbing and appliances where they are usually means a simpler project than relocating them. We review both options during the consultation." },
      { q: "What should I bring to the consultation?", a: "Photos of kitchens you like, a list of what frustrates you today, and any appliances you already plan to buy, with their measurements." },
    ],
    related: ["bathroom-remodeling", "carpentry", "interior-exterior-painting"],
    photo: { src: "/images/folder/kitchen.jpg", alt: "Remodeled kitchen with island", width: 632, height: 456 },
    gallery: [],
  },
  {
    slug: "bathroom-remodeling",
    name: "Bathroom Remodeling",
    status: "published",
    featured: true,
    category: "interior",
    icon: "droplet",
    summary: "Showers, tubs, vanities and tile designed for daily comfort and managing moisture.",
    headline: "Bathroom Remodeling in Connecticut",
    description: [
      "Bathrooms pack plumbing, tile, ventilation and storage into very little space, so small planning decisions have a big effect.",
      "We start with who uses the room and how, then plan fixtures, surfaces and lighting that are comfortable and practical to keep clean.",
    ],
    scopeStatus: "proposed",
    scope: [
      { title: "Shower and tub", text: "Walk-in shower, tub replacement, glass enclosures, niches and benches." },
      { title: "Tile and waterproofing", text: "Wall and floor tile, layout and the protection behind it." },
      { title: "Vanity and storage", text: "Single or double vanity, countertop, mirrors and cabinets." },
      { title: "Ventilation and light", text: "Exhaust fan, mirror lighting and overall brightness." },
    ],
    faqs: [
      { q: "Should I replace the tub with a shower?", a: "It depends on who lives in the home and on your plans for it. Share how often the tub is used and we can weigh the options with you." },
      { q: "What if there is damage behind the old tile?", a: "Hidden conditions can only be seen once surfaces are opened. Ask how they are documented and approved before extra work begins." },
    ],
    related: ["kitchen-remodeling", "basement-remodeling", "carpentry"],
    photo: { src: "/images/folder/bathroom.jpg", alt: "Remodeled bathroom with glass shower", width: 632, height: 416 },
    gallery: [],
  },
  {
    slug: "basement-remodeling",
    name: "Basement Remodeling",
    status: "published",
    featured: true,
    category: "interior",
    icon: "layers",
    summary: "Turn underused square footage into a family room, office, guest space or gym.",
    headline: "Basement Remodeling in Connecticut",
    description: [
      "A basement can become the most flexible room in the house, provided moisture, ceiling height and access are looked at first.",
      "Once the conditions are understood, we plan walls, floors, ceilings and lighting around the way you want to use the space.",
    ],
    scopeStatus: "proposed",
    scope: [
      { title: "Existing conditions", text: "Signs of moisture, ceiling height, ducts, posts and egress." },
      { title: "Room planning", text: "Family room, office, guest area, storage or a combination." },
      { title: "Walls, floors and ceiling", text: "Framing, finishes suited to a below-grade space and access to utilities." },
      { title: "Light and comfort", text: "Recessed lighting, outlets, heating and sound." },
    ],
    faqs: [
      { q: "My basement gets damp. Can it still be finished?", a: "The source of the moisture should be identified and addressed before finishes go in. Tell us what you have noticed and when it happens." },
      { q: "Will I need permits?", a: "Finishing a basement often requires permits, and the rules depend on your town and the work involved. Confirm who handles them as part of your estimate." },
    ],
    related: ["bathroom-remodeling", "carpentry", "interior-exterior-painting"],
    photo: { src: "/images/folder/basement.jpg", alt: "Finished basement family room", width: 632, height: 348 },
    gallery: [],
  },
  {
    slug: "interior-exterior-painting",
    name: "Painting Interior & Exterior",
    status: "published",
    featured: true,
    category: "finishes",
    icon: "paint-bucket",
    summary: "Careful surface preparation and clean application for rooms, trim and exteriors.",
    headline: "Interior & Exterior Painting in Connecticut",
    description: [
      "Paint only looks as good as the surface under it. Preparation, which includes cleaning, scraping, patching, sanding and priming where needed, is the part to ask any painter about.",
      "The application method, by brush, roller or sprayer, and the sheen are then matched to each surface and how much wear it takes.",
    ],
    scopeStatus: "proposed",
    scope: [
      { title: "Surface preparation", text: "Washing, scraping, filling holes and cracks, sanding and spot priming." },
      { title: "Protection", text: "Covering floors, furniture, fixtures and landscaping before work begins." },
      { title: "Application", text: "Brush, roller or spray, chosen by surface and conditions." },
      { title: "Color and sheen", text: "Walls, ceilings, trim, doors and siding, with finishes suited to each." },
    ],
    faqs: [
      { q: "Can exterior painting be done at any time of year?", a: "Exterior coatings have temperature and moisture limits set by the manufacturer, so scheduling depends on the weather and the product selected." },
      { q: "Do I need to move my furniture?", a: "Ask during the consultation what should be cleared beforehand and what will be moved or covered by the crew." },
    ],
    related: ["carpentry", "kitchen-remodeling", "basement-remodeling"],
    photo: { src: "/images/folder/painting.jpg", alt: "Freshly painted interior wall", width: 504, height: 232 },
    gallery: [],
  },
  {
    slug: "carpentry",
    name: "Carpentry",
    status: "published",
    featured: true,
    category: "finishes",
    icon: "hammer",
    summary: "Trim, doors, built-ins and repairs that give a room its finished edges.",
    headline: "Carpentry Services in Connecticut",
    description: [
      "Carpentry is where a renovation shows its attention to detail: tight joints, level lines and trim that suits the age and style of the house.",
      "Whether you want to match existing millwork or add something new, we start with measurements and examples of the look you are after.",
    ],
    scopeStatus: "proposed",
    scope: [
      { title: "Trim and molding", text: "Baseboards, casings, crown molding and wall paneling." },
      { title: "Doors", text: "Interior door replacement, adjustment and hardware." },
      { title: "Built-ins and shelving", text: "Storage designed around the wall and what it needs to hold." },
      { title: "Repairs", text: "Damaged or rotted wood, stairs details and finish touch-ups." },
    ],
    faqs: [
      { q: "Can you match the trim already in my house?", a: "Bring this up during the consultation. A sample or close photo of the profile helps determine whether a stock or custom match is needed." },
      { q: "Are small carpentry jobs accepted?", a: "Describe the job in the estimate form and you will hear back about whether it fits the current schedule." },
    ],
    related: ["interior-exterior-painting", "kitchen-remodeling", "basement-remodeling"],
    photo: { src: "/images/folder/carpentry.jpg", alt: "Custom white built-in bookcases and crown molding", width: 1152, height: 864 },
    gallery: [],
  },

  // ---------------------------------------------------------------------------
  // Drafts. Change `status` to "published" once the client approves each one.
  // ---------------------------------------------------------------------------
  {
    slug: "decks",
    name: "Deck Design & Installation",
    status: "published",
    featured: true,
    category: "exterior",
    icon: "bricks",
    summary: "Outdoor living space planned around your yard, access and maintenance preferences.",
    headline: "Deck Design & Installation in Connecticut",
    description: ["A deck should fit the house, the grade of the yard and the way you plan to use it. We start with size, access and material preferences."],
    scopeStatus: "proposed",
    scope: [
      { title: "Layout", text: "Size, height, stairs and connection to the house." },
      { title: "Materials", text: "Wood or composite decking and railing options." },
    ],
    faqs: [{ q: "Wood or composite?", a: "They differ in look, upkeep and cost. Compare samples before deciding." }],
    related: ["carpentry", "interior-exterior-painting"],
    photo: { src: "/images/folder/decks.jpg", alt: "Backyard deck", width: 468, height: 232 },
    gallery: [],
  },
  {
    slug: "roofing",
    name: "Roofing Installation & Repair",
    status: "published",
    featured: true,
    category: "exterior",
    icon: "house",
    summary: "Roof replacement and repair discussions based on the condition of your home.",
    headline: "Roofing in Connecticut",
    description: ["Roofing decisions start with an inspection of the covering, flashing and ventilation."],
    scopeStatus: "proposed",
    scope: [
      { title: "Assessment", text: "Visible wear, leaks and flashing." },
      { title: "Repair or replacement", text: "Options based on age and condition." },
    ],
    faqs: [{ q: "Repair or replace?", a: "It depends on the age of the roof and how widespread the damage is." }],
    related: ["siding"],
    photo: { src: "/images/folder/roofing.jpg", alt: "Residential roof", width: 488, height: 232 },
    gallery: [],
  },
  {
    slug: "siding",
    name: "Siding Installation & Repair",
    status: "published",
    featured: true,
    category: "exterior",
    icon: "columns-gap",
    summary: "Repair or replace siding to protect the house and refresh its appearance.",
    headline: "Siding Installation & Repair in Connecticut",
    description: ["Siding is both protection and curb appeal. We look at the existing material, trim and any damage underneath."],
    scopeStatus: "proposed",
    scope: [
      { title: "Material", text: "Profile, color and maintenance needs." },
      { title: "Details", text: "Trim, corners and openings." },
    ],
    faqs: [{ q: "Can a damaged section be matched?", a: "Matching depends on whether the existing profile and color are still available." }],
    related: ["roofing", "interior-exterior-painting"],
    photo: { src: "/images/folder/siding.jpg", alt: "House siding", width: 504, height: 224 },
    gallery: [],
  },
  {
    slug: "landscaping",
    name: "Landscaping Design & Installation",
    status: "published",
    featured: true,
    category: "exterior",
    icon: "tree",
    summary: "Planting beds, borders and outdoor features that complement the house.",
    headline: "Landscaping in Connecticut",
    description: ["Landscape work is planned around sun, drainage and how much upkeep you want."],
    scopeStatus: "proposed",
    scope: [{ title: "Design", text: "Beds, edging, walls and planting." }],
    faqs: [{ q: "Can work be done in phases?", a: "Ask about phasing during the consultation." }],
    related: ["driveways", "decks"],
    photo: { src: "/images/folder/landscaping.jpg", alt: "Landscaped front yard", width: 468, height: 224 },
    gallery: [],
  },
  {
    slug: "driveways",
    name: "Driveways Installation & Repairs",
    status: "published",
    featured: true,
    category: "exterior",
    icon: "signpost",
    summary: "Driveway surfaces repaired or installed with drainage in mind.",
    headline: "Driveway Installation & Repair in Connecticut",
    description: ["A driveway depends on its base and drainage as much as its surface."],
    scopeStatus: "proposed",
    scope: [{ title: "Surface and base", text: "Material options, grading and drainage." }],
    faqs: [{ q: "Which surfaces are available?", a: "Confirm material options during the consultation." }],
    related: ["landscaping"],
    photo: { src: "/images/folder/driveways.jpg", alt: "Paver driveway", width: 488, height: 224 },
    gallery: [],
  },
  {
    slug: "tile",
    name: "Tile Installation",
    status: "published",
    featured: false,
    category: "finishes",
    icon: "border-all",
    summary: "Floor, wall and backsplash tile with attention to layout and prep.",
    headline: "Tile Installation in Connecticut",
    description: ["Tile work depends on a flat, sound surface and a layout planned before the first piece is set."],
    scopeStatus: "proposed",
    scope: [{ title: "Preparation and layout", text: "Substrate, pattern, grout and transitions." }],
    faqs: [{ q: "Can I supply my own tile?", a: "Confirm this before purchasing." }],
    related: ["bathroom-remodeling", "kitchen-remodeling"],
    photo: { src: "/images/folder/tile.jpg", alt: "Tile installation with shower niche and floor layout", width: 1152, height: 864 },
    gallery: [],
  },
  {
    slug: "drywall",
    name: "Drywall",
    status: "published",
    featured: false,
    category: "finishes",
    icon: "layers",
    summary: "Installation, patching and finishing for smooth, paint-ready walls.",
    headline: "Drywall Installation & Repair in Connecticut",
    description: ["Good drywall work disappears: flat seams, matched texture and surfaces ready for paint."],
    scopeStatus: "proposed",
    scope: [{ title: "Install and repair", text: "Hanging, taping, patching and texture matching." }],
    faqs: [{ q: "Can a patch be made invisible?", a: "Results depend on the texture and paint; a full wall repaint may be advised." }],
    related: ["interior-exterior-painting", "basement-remodeling"],
    photo: { src: "/images/folder/drywall.jpg", alt: "Drywall finishing with taped seams ready for paint", width: 1152, height: 864 },
    gallery: [],
  },
  {
    slug: "cabinets",
    name: "Cabinets",
    status: "published",
    featured: false,
    category: "finishes",
    icon: "door-closed",
    summary: "Cabinet installation or refresh for kitchens, baths and storage areas.",
    headline: "Cabinet Services in Connecticut",
    description: ["Cabinets set the tone of a room. Options range from a refinished surface to full replacement."],
    scopeStatus: "proposed",
    scope: [{ title: "Options", text: "Installation, refinishing and hardware." }],
    faqs: [{ q: "Paint or replace?", a: "It depends on the condition of the boxes and doors." }],
    related: ["kitchen-remodeling", "carpentry"],
    photo: { src: "/images/folder/cabinets.jpg", alt: "Newly installed white kitchen cabinets with open drawers", width: 1152, height: 864 },
    gallery: [],
  },
  {
    slug: "power-washing",
    name: "Power Washing",
    status: "published",
    featured: false,
    category: "exterior",
    icon: "water",
    summary: "Exterior cleaning for siding, decks and walkways, often ahead of painting.",
    headline: "Power Washing in Connecticut",
    description: ["Pressure has to match the surface. Too much can damage wood and siding."],
    scopeStatus: "proposed",
    scope: [{ title: "Surfaces", text: "Siding, decks, walkways and patios." }],
    faqs: [{ q: "How soon can painting follow?", a: "Surfaces need to dry fully; timing depends on material and weather." }],
    related: ["interior-exterior-painting"],
    photo: { src: "/images/folder/power-washing.jpg", alt: "Power washing wet siding on a Connecticut house", width: 1152, height: 864 },
    gallery: [],
  },
];

export const publishedServices = services.filter((s) => s.status === "published");
export const getService = (slug: string) => publishedServices.find((s) => s.slug === slug);
