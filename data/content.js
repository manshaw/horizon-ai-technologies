// The six services. Used by the home page, the Services page and the footer.
// slug: the link target (/services#slug) and the name of its illustration in components/ServiceArt.js.
export const services = [
  {
    slug: 'computer-vision',
    title: 'Computer Vision',
    short: 'Detection, counting and monitoring from drone, satellite and camera imagery.',
    text: 'We turn images and video into measurements you can act on. Models are trained or adapted to find, count, outline and classify what matters in your footage, from single plants in a field to items on an inspection line.',
    gets: ['Models trained on your imagery', 'A service or API that runs them', 'An accuracy report on images the model has not seen'],
    uses: ['Crop and field analysis', 'Visual inspection', 'Counting and mapping'],
  },
  {
    slug: 'ai-machine-learning',
    title: 'Artificial Intelligence and Machine Learning',
    short: 'Models for prediction and classification, and assistants that answer from your own documents.',
    text: 'Custom models for forecasting, classification and recommendation, trained on your data and built into the way you already work. We also build generative AI assistants that answer questions from your approved documents and show where each answer came from.',
    gets: ['An early prototype you can test', 'A deployed model or assistant', 'Source citations and access controls for document assistants'],
    uses: ['Forecasting', 'Document search and Q&A', 'Recommendations'],
  },
  {
    slug: 'data-analytics',
    title: 'Data Engineering and Analytics',
    short: 'Pipelines and dashboards that clean, combine and explain your data.',
    text: 'Data from spreadsheets, sensors and business systems rarely agrees. We clean and combine it, settle what each number means, and put it in dashboards your team can act on.',
    gets: ['Data pipelines with quality checks', 'One shared data model', 'Dashboards and scheduled reports'],
    uses: ['Operations reporting', 'Field and sensor data', 'Management dashboards'],
  },
  {
    slug: 'automation',
    title: 'Automation and AI Agents',
    short: 'Workflows that take over repetitive steps, with people approving what matters.',
    text: 'Replace repetitive manual work with reliable workflows and integrations. Where a task takes several steps across different tools, an AI agent can prepare the work and hand it to a person to check and approve.',
    gets: ['Connected tools and scheduled jobs', 'Approval steps and exception handling', 'A log of what ran and when'],
    uses: ['Report assembly', 'Request routing', 'Data entry and sync'],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    short: 'Web platforms, mobile apps and internal tools built to be maintained.',
    text: 'Web platforms, mobile apps and internal tools built with modern, maintainable stacks. We can take a product from first prototype to production, or add AI features to software you already run.',
    gets: ['Web and mobile applications', 'APIs and integrations', 'Source code and documentation'],
    uses: ['Customer portals', 'Internal tools', 'First product versions'],
  },
  {
    slug: 'cloud-consulting',
    title: 'Cloud, IT Consulting and R&D',
    short: 'Architecture advice, cloud migration, applied research and team training.',
    text: 'Advice before you spend: we review your systems, compare options and help you choose the right technology. We plan and carry out cloud migration, research open questions, and train your team in software and data skills.',
    gets: ['An assessment and roadmap', 'Cloud setup with monitoring and a rollback plan', 'Training for your team'],
    uses: ['Technology selection', 'Cloud migration', 'Applied research'],
  },
];

export const processSteps = [
  { title: 'Listen', text: 'We learn the workflow, who owns it and what a good result would look like.' },
  { title: 'Scope', text: 'We agree on data, access, budget and the checks the work has to pass.' },
  { title: 'Build', text: 'We build in short stages and test on real examples from your work.' },
  { title: 'Launch', text: 'We release to your environment with monitoring and a way to roll back.' },
  { title: 'Support', text: 'We hand over documentation, train your team and stay on for improvements.' },
];

export const plans = [
  { title: 'Feasibility study', text: 'Bring one problem or dataset. Leave with options, success criteria and a sensible next step.' },
  { title: 'Pilot and build', text: 'A working pilot first, then delivery in phases with a documented handover.' },
  { title: 'Ongoing support', text: 'Extra engineering hands for reviews, model updates, integrations and improvements.' },
];

// Examples of where the services apply, not a client list.
export const industries = [
  ['Agriculture and seed production', 'Stand counts, weed and off-type detection, crop health maps and inspection reports.'],
  ['Infrastructure', 'Image-based inspection and progress monitoring for sites and assets.'],
  ['Energy', 'Equipment data and imagery reviewed to flag what needs a visit.'],
  ['Business operations', 'Reporting, document handling and forecasting for day-to-day decisions.'],
];

export const stages = [
  { title: 'Capture', text: 'Drones fly over the field and collect high-resolution multispectral images.', img: '/images/capture.jpg', alt: 'Two drones capturing images over a crop field', caption: 'Multispectral drone imagery captured over the field' },
  { title: 'Stitch', text: 'Overlapping images are stitched into one georeferenced orthomosaic of the whole field.', img: '/images/ortho.jpg', alt: 'Orthomosaic of a crop field', caption: 'Orthomosaic generation' },
  { title: 'Analyse', text: 'Customized AI models scan the imagery and locate every plant, weed or problem area.', img: '/images/volunteer-canola.jpg', alt: 'Bounding box detections on drone imagery', caption: 'Detections through customized AI models' },
  { title: 'Map', text: 'Results are turned into maps, such as NDVI, that show field health at a glance.', img: '/images/ndvi.jpg', alt: 'NDVI field health map', caption: 'NDVI map showing field health' },
  { title: 'Act', text: 'Reports summarise what was found, how severe it is and where, so teams can act on it.', img: '/images/report.jpg', alt: 'Volunteer canola detection report', caption: 'Detection report with severity levels and counts per acre', cls: 'rp' },
];

export const features = [
  ['Seed production quality assurance', 'Detect volunteer plants and off-types that can contaminate a seed lot.'],
  ['Oilseed crop monitoring', 'Track emergence, growth and health in oilseed crops such as canola.'],
  ['Plant stand count', 'Count every plant to measure emergence and find gaps.'],
  ['Weed detection', 'Find weeds and identify the species so treatment is targeted.'],
  ['Net crop area', 'Separate non-crop land from planted area for accurate acreage.'],
  ['Crop health maps', 'NDVI maps show vigor and stress across the whole field.'],
  ['Inspection reports', 'Clear reports with counts, severity levels and maps for seed companies, inspectors and growers.'],
  ['Custom AI models', 'Models trained for your crop, variety and field conditions.'],
];

export const projects = [
  { title: 'Seed production quality assurance', text: 'Volunteer canola and other off-type plants are detected from drone imagery and counted per acre, so seed fields can be checked for purity.', img: '/images/volunteer-canola.jpg', alt: 'Volunteer canola detections in a field' },
  { title: 'Plant stand count', text: 'Every plant is detected and counted to measure emergence and stand establishment across the field.', img: '/images/stand-count.jpg', alt: 'Potato plants detected and counted' },
  { title: 'Weed detection', text: 'Weeds are located and identified by species, such as lambs quarter, kochia and wild buckwheat, so treatment can be targeted.', img: '/images/weed.jpg', alt: 'Weed species detected on drone imagery' },
  { title: 'Net crop area calculation', text: 'Non-crop areas are separated from the planted area to give accurate net crop acres for every field.', img: '/images/net-crop.jpg', alt: 'Net crop area map with field statistics' },
];

// The four projects plus two more outputs, shown on the Services page.
export const fieldAnalytics = [
  ...projects,
  { title: 'Crop health maps', text: 'NDVI maps show vigor and stress across the whole field, so scouting starts in the right place.', img: '/images/ndvi.jpg', alt: 'NDVI field health map' },
  { title: 'Inspection reports', text: 'Counts, severity levels and locations in one clear report for seed companies, inspectors and growers.', img: '/images/report.jpg', alt: 'Volunteer canola detection report', cls: 'rp' },
];

export const faqs = [
  ['What does HorizonAI do?', 'We build AI, computer vision, data analytics and software systems, and provide IT consulting and training.'],
  ['Do you only work in agriculture?', 'No. Agriculture is our flagship area, but the same methods apply to infrastructure, energy, business analytics and more.'],
  ['Can you build a custom platform for us?', 'Yes. We design and develop web and mobile platforms around your workflow, from prototype to production.'],
  ['How do we get started?', 'Send us a short description of your project through the contact page and we will reply with next steps.'],
];
