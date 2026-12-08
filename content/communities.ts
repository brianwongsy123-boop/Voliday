import type { Community } from "./types";

/**
 * SAMPLE CONTENT. These communities are illustrative. They are described by region
 * only and do not represent real partnerships. Coordinates are approximate regional
 * points for the map, not village locations.
 */
export const communities: Community[] = [
  {
    slug: "luang-prabang-uplands",
    name: "Upland villages of rural Luang Prabang",
    country: "LA",
    region: "Rural Luang Prabang province",
    lat: 20.05,
    lng: 102.45,
    focus: "Clean water and village schools",
    sdgs: [4, 6],
    summary:
      "A cluster of hillside villages where families walk up to an hour in the dry season to collect water, and where the village school needs safer, brighter classrooms.",
    story: [
      "We are farming families who grow upland rice, vegetables and a little coffee on the hills above the river. Our village committee meets every month, and in the last few years one topic always comes first: water.",
      "In the dry months the stream near the houses runs low. Women and older children carry water from a spring further up the valley. We would rather spend that time on our farms, our studies and our families.",
      "We asked for help to design a gravity-fed system from the spring that we can build ourselves and repair ourselves. We also want our school building to be safe in the rainy season. We will decide where the taps go and who looks after them.",
    ],
    needs: [
      { title: "A gravity-fed water system", description: "Spring capture, a storage tank and tap stands within a short walk of every household, designed so the village water committee can maintain it.", sdgs: [6] },
      { title: "Safer classrooms", description: "Roof repairs, better natural light and ventilation for the village primary school, agreed with the school and district education office.", sdgs: [4] },
      { title: "Water committee training", description: "Simple maintenance, record-keeping and a small repair fund collected by the committee.", sdgs: [6, 17] },
    ],
    currentProjects: [
      { title: "Spring-fed water system: design phase", description: "Survey, flow measurements and a design reviewed with the village committee.", progress: 60 },
      { title: "School roof and lighting", description: "Materials list agreed; first repair visit scheduled.", progress: 25 },
    ],
    roadmap: [
      { when: "Year 1", title: "Listening visits", description: "Village meetings to agree priorities and the rules of the partnership.", status: "done" },
      { when: "Year 1", title: "Engineering survey", description: "Skills Expedition engineers map the spring, measure flow and draft options with residents.", status: "done", track: "skills" },
      { when: "Year 2", title: "Design sign-off and first build", description: "The committee chooses a design; student groups help lay pipe alongside local workers.", status: "in-progress", track: "service-learning" },
      { when: "Year 2–3", title: "Tap stands and school repairs", description: "Repeat student visits complete tap stands and the classroom roof.", status: "planned", track: "service-learning" },
      { when: "Year 3+", title: "Handover and monitoring", description: "The water committee runs the system; annual check-in visits and homestays continue.", status: "planned", track: "homestay" },
    ],
    image: { key: "laosHills", alt: "Terraced green hills under low cloud in northern Laos" },
    partnerSince: 2024,
    localTeam: "A Lao programme coordinator, a local water technician and two village liaison officers chosen by the committee.",
  },
  {
    slug: "siem-reap-rice-cooperative",
    name: "Rice cooperative of the Siem Reap countryside",
    country: "KH",
    region: "Siem Reap province countryside",
    lat: 13.25,
    lng: 104.0,
    focus: "Rice cooperative finances and market access",
    sdgs: [1, 2, 8],
    summary:
      "A farmer-run cooperative that wants clearer bookkeeping and better prices for its rice, so members can plan ahead and keep more of what they earn.",
    story: [
      "Our cooperative brings together rice-farming households from several villages outside Siem Reap. Together we buy seed, share a small mill and sell our harvest.",
      "Our records are kept by hand and it is hard to show members where the money goes. Buyers set the price because we do not know our own costs well enough to negotiate.",
      "We want simple, honest books that every member can understand, and help to reach new buyers such as hotels and restaurants in town. We also want our school to have better classrooms and a reading space for our children, run by our teachers.",
    ],
    needs: [
      { title: "Cooperative bookkeeping", description: "A simple ledger and member reporting system the cooperative treasurer can maintain without outside help.", sdgs: [8, 1] },
      { title: "Market access", description: "Costing, packaging and an introduction plan for direct buyers in the tourism sector.", sdgs: [2, 8] },
      { title: "Classroom repairs", description: "Repairs to the community school building, agreed with teachers and the school committee.", sdgs: [4] },
    ],
    currentProjects: [
      { title: "Bookkeeping system", description: "Ledger templates piloted with the treasurer for one season.", progress: 45 },
      { title: "Direct-buyer pilot", description: "Costing complete; packaging samples in development.", progress: 20 },
    ],
    roadmap: [
      { when: "Year 1", title: "Cooperative assembly", description: "Members agree the partnership and nominate a working group.", status: "done" },
      { when: "Year 1", title: "Finance Skills Expedition", description: "Accountants design a ledger with the treasurer and train two members.", status: "in-progress", track: "skills" },
      { when: "Year 2", title: "Classroom repair journeys", description: "Secondary-school groups repair classrooms alongside local builders.", status: "planned", track: "service-learning" },
      { when: "Year 2", title: "Market-access expedition", description: "Business and marketing professionals help build a buyer plan.", status: "planned", track: "skills" },
      { when: "Year 3+", title: "Cooperative-led growth", description: "Annual review visits; homestays provide off-season income.", status: "planned", track: "homestay" },
    ],
    image: { key: "cambodiaRice", alt: "Rice paddies at golden hour with palm trees on the horizon" },
    partnerSince: 2024,
    localTeam: "A Khmer programme lead, a cooperative liaison officer and local builders contracted for each repair.",
  },
  {
    slug: "riau-islands-mangroves",
    name: "Coastal fishing villages of the Riau Islands",
    country: "ID",
    region: "Riau Islands (Bintan / Batam)",
    lat: 1.05,
    lng: 104.5,
    focus: "Mangrove restoration and coastal livelihoods",
    sdgs: [13, 14, 15],
    summary:
      "Fishing communities a short ferry ride from Singapore restoring the mangroves that shelter their coast, protect fish nurseries and support a small eco-tourism trade.",
    story: [
      "Our families have fished these waters for generations. The mangroves are our nursery: young fish and crabs grow there, and the roots break the waves in storm season.",
      "Some of our mangroves were cleared and the shoreline has started to wear away. Our fishers' group has started a nursery for seedlings, and we know which species grow best in which mud.",
      "We want visitors who will plant with us, measure survival rates with us, and come back to see the trees grow. Visitors staying in our homes help our families earn on days when the sea is too rough to fish.",
    ],
    needs: [
      { title: "Mangrove nursery and planting", description: "Expand the community nursery and plant species chosen by local fishers and an ecologist.", sdgs: [14, 15, 13] },
      { title: "Survival monitoring", description: "Simple plot-based monitoring so the community can show results to funders.", sdgs: [13, 17] },
      { title: "Eco-tourism homestays", description: "Homestay standards and guiding skills so families earn from visitors.", sdgs: [8, 12] },
    ],
    currentProjects: [
      { title: "Seedling nursery expansion", description: "Second nursery bed under construction.", progress: 70 },
      { title: "Monitoring plots", description: "Monitoring plots marked and baseline survival recorded.", progress: 55 },
    ],
    roadmap: [
      { when: "Year 1", title: "Fishers' group partnership", description: "Agreement with the fishers' group and village head.", status: "done" },
      { when: "Year 1", title: "First planting weekends", description: "School groups plant and set up monitoring plots.", status: "done", track: "service-learning" },
      { when: "Year 2", title: "Survival monitoring", description: "Returning groups measure survival and replant gaps.", status: "in-progress", track: "service-learning" },
      { when: "Year 2", title: "Eco-guide training", description: "Professionals in tourism and marketing help design guided walks.", status: "planned", track: "skills" },
      { when: "Year 3+", title: "Self-run eco-tourism", description: "Families run homestays and guided walks independently.", status: "planned", track: "homestay" },
    ],
    image: { key: "mangroves", alt: "Mangrove roots in clear, shallow water at low tide" },
    partnerSince: 2023,
    localTeam: "An Indonesian field coordinator, a coastal ecologist on contract and trained guides from the fishers' group.",
  },
  {
    slug: "mekong-delta-resilience",
    name: "Farming hamlets of the Mekong Delta",
    country: "VN",
    region: "Mekong Delta",
    lat: 10.05,
    lng: 105.75,
    focus: "Climate-resilient farming and flood-safe housing",
    sdgs: [2, 11, 13],
    summary:
      "Riverside hamlets adapting to higher floods and saltier water, with raised, flood-safe homes and farming methods that can cope with the changing seasons.",
    story: [
      "We live by the rhythm of the river. The floods used to be predictable and brought fertile soil. Now they come higher, and in the dry season salt water reaches further into our fields.",
      "Some families have had to rebuild more than once. We want homes that stand above the water and farming methods that can cope with salt and with changing seasons.",
      "Our hamlet committee has chosen which families need help first. Local builders know how to build here. We welcome students who will work alongside them and learn.",
    ],
    needs: [
      { title: "Flood-safe homes", description: "Raised homes built with local builders to a design agreed with residents and local authorities.", sdgs: [11, 13] },
      { title: "Salt-tolerant farming", description: "Trials of salt-tolerant varieties and rice-shrimp rotation, led by local agricultural extension staff.", sdgs: [2, 13] },
    ],
    currentProjects: [
      { title: "Raised homes, first phase", description: "Two of five priority homes completed.", progress: 40 },
      { title: "Farming trial plots", description: "Trial plots planted with extension officers.", progress: 30 },
    ],
    roadmap: [
      { when: "Year 1", title: "Hamlet planning", description: "The committee selects priority households using agreed criteria.", status: "done" },
      { when: "Year 1", title: "Design expedition", description: "Architects and engineers co-design a raised house with residents and local builders.", status: "done", track: "skills" },
      { when: "Year 2", title: "University build journeys", description: "Student teams build alongside local builders over repeat visits.", status: "in-progress", track: "service-learning" },
      { when: "Year 3", title: "Farming trials review", description: "Results shared with neighbouring hamlets.", status: "planned", track: "skills" },
      { when: "Year 3+", title: "Homestays on the river", description: "Families host visitors in their new homes.", status: "planned", track: "homestay" },
    ],
    image: { key: "mekong", alt: "A wooden boat on a wide brown river lined with palms" },
    partnerSince: 2024,
    localTeam: "A Vietnamese project manager, a licensed local building contractor and hamlet liaison officers.",
  },
  {
    slug: "palawan-solar-villages",
    name: "Off-grid coastal villages of rural Palawan",
    country: "PH",
    region: "Rural Palawan",
    lat: 10.25,
    lng: 119.15,
    focus: "Solar micro-grids and eco-tourism homestays",
    sdgs: [7, 8, 12],
    summary:
      "Off-grid villages replacing diesel generators with community-owned solar micro-grids, and growing small, carefully managed eco-tourism homestays.",
    story: [
      "Our villages are between the forest and the sea and are not connected to the main grid. Most evenings we run diesel generators, which are noisy, costly and smell of fuel.",
      "We want a small solar micro-grid that our own technicians can run, with a fair tariff that pays for repairs. Steady power would help our homestays, our small stores and our health post.",
      "We want visitors, but not too many. Our tourism committee decides how many guests we host and where they can go.",
    ],
    needs: [
      { title: "Community solar micro-grid", description: "A small solar and battery system with a tariff and maintenance plan agreed by residents.", sdgs: [7] },
      { title: "Local technician training", description: "Training for two to four local technicians in safe operation and maintenance.", sdgs: [7, 8] },
      { title: "Low-impact eco-tourism", description: "Homestay standards, guest limits and waste management.", sdgs: [8, 12] },
    ],
    currentProjects: [
      { title: "Micro-grid design", description: "Load survey complete; design under review with the energy cooperative.", progress: 50 },
      { title: "Homestay waste plan", description: "Refill station and segregation system piloted with four host families.", progress: 65 },
    ],
    roadmap: [
      { when: "Year 1", title: "Energy assembly", description: "Residents agree ownership model and tariff principles.", status: "done" },
      { when: "Year 1", title: "Load survey", description: "Engineers survey household and business demand.", status: "done", track: "skills" },
      { when: "Year 2", title: "Installation expedition", description: "Electrical engineers install the first array with local technicians.", status: "planned", track: "skills" },
      { when: "Year 2–3", title: "Technician mentoring", description: "Remote and in-person mentoring for the local technicians.", status: "planned", track: "skills" },
      { when: "Year 3+", title: "Solar-powered homestays", description: "Homestays grow within limits set by the tourism committee.", status: "planned", track: "homestay" },
    ],
    image: { key: "palawanCoast", alt: "Limestone cliffs rising from turquoise water along a quiet coast" },
    partnerSince: 2025,
    localTeam: "A Filipino programme coordinator, a licensed electrician on contract and the village tourism committee.",
  },
  {
    slug: "chiang-rai-highland-crafts",
    name: "Highland craft villages of Chiang Rai",
    country: "TH",
    region: "Highland villages, Chiang Rai",
    lat: 19.95,
    lng: 99.75,
    focus: "Women-led craft enterprise and digital skills",
    sdgs: [5, 8, 4],
    summary:
      "A women-led weaving and embroidery group building a stronger brand, fair pricing and the digital skills to sell its work directly.",
    story: [
      "Our group of women weavers and embroiderers formed to sell our textiles together. Each pattern carries meaning that has been passed down through our families.",
      "Middlemen buy our work cheaply and we rarely know where it ends up. Some younger members want to sell online, but we need help with photography, pricing and telling our story in our own words.",
      "We want to stay in control: our designs, our prices, our decisions. Visitors who stay with us can learn about our craft, and our group decides what may be photographed or shared.",
    ],
    needs: [
      { title: "Brand and story", description: "A brand identity and product story written with the group, respecting cultural ownership of patterns.", sdgs: [5, 8] },
      { title: "Fair pricing", description: "Costing tools that value materials and time fairly.", sdgs: [8, 5] },
      { title: "Digital skills", description: "Product photography and online selling workshops for members who want them.", sdgs: [4, 5] },
    ],
    currentProjects: [
      { title: "Costing workbook", description: "Group pricing workbook in use for two product lines.", progress: 75 },
      { title: "Brand identity", description: "Brief agreed; design workshops planned.", progress: 15 },
    ],
    roadmap: [
      { when: "Year 1", title: "Group agreement", description: "Rules on cultural ownership, photography and income sharing agreed.", status: "done" },
      { when: "Year 1", title: "Pricing expedition", description: "Business professionals co-create a costing workbook.", status: "done", track: "skills" },
      { when: "Year 2", title: "Brand expedition", description: "Marketers and designers run brand workshops with the group.", status: "in-progress", track: "skills" },
      { when: "Year 2", title: "Digital skills clubs", description: "University students support photography and online-store workshops.", status: "planned", track: "service-learning" },
      { when: "Year 3+", title: "Craft homestays", description: "Visitors stay with members and join craft sessions.", status: "planned", track: "homestay" },
    ],
    image: { key: "weaving", alt: "Close-up of hand-woven indigo and red textile on a wooden loom" },
    partnerSince: 2024,
    localTeam: "A Thai programme coordinator, a cultural liaison chosen by the group and a local interpreter.",
  },
];
