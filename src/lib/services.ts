export type Service = {
  slug: string;
  title: string;
  /** Short line shown on the home page card. */
  summary: string;
  icon: IconKey;
  /** Meta description for the service page (~150 chars). */
  metaDescription: string;
  intro: string;
  treatments: { name: string; text: string }[];
  keywords: string[];
};

export type IconKey =
  | "check"
  | "sparkle"
  | "tooth"
  | "root"
  | "braces"
  | "gum"
  | "smile"
  | "surgery"
  | "xray"
  | "emergency"
  | "implant"
  | "star";

export const services: Service[] = [
  {
    slug: "general-dentistry",
    title: "General dentistry",
    summary: "Check-ups · Cleanings · Fillings",
    icon: "check",
    metaDescription:
      "Dental check-ups, scaling and cleaning, and tooth-coloured fillings at Bimba Dental Studio, Mulpani, Kathmandu. Gentle routine care for the whole family.",
    intro:
      "Regular check-ups catch small problems before they become painful or expensive. At every visit we examine your teeth and gums, explain what we see, and agree a plan with you.",
    treatments: [
      { name: "Dental check-up", text: "A full examination of teeth, gums and bite, with advice you can actually use at home." },
      { name: "Scaling and polishing", text: "Professional cleaning that removes tartar and stains to keep gums healthy." },
      { name: "Tooth-coloured fillings", text: "Composite fillings that repair cavities and blend in with your natural teeth." },
    ],
    keywords: ["dental check-up Kathmandu", "teeth cleaning Mulpani", "scaling and polishing Kathmandu", "tooth filling Kathmandu"],
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic dentistry",
    summary: "Whitening · Veneers · Smile makeovers",
    icon: "sparkle",
    metaDescription:
      "Teeth whitening, veneers and smile makeovers in Mulpani, Kathmandu. Bimba Dental Studio plans every cosmetic treatment around your natural smile.",
    intro:
      "Cosmetic dentistry should look like you, only brighter. We start by listening to what you want to change, then show you the options, timelines and costs before anything begins.",
    treatments: [
      { name: "Teeth whitening", text: "Safe, professionally supervised whitening to lift stains and brighten your smile." },
      { name: "Veneers", text: "Thin, natural-looking shells that correct the shape, colour or spacing of front teeth." },
      { name: "Smile makeover", text: "A combined plan that may include whitening, bonding, veneers or orthodontics." },
    ],
    keywords: ["teeth whitening Kathmandu", "veneers in Nepal", "smile makeover Kathmandu", "cosmetic dentist Kathmandu"],
  },
  {
    slug: "restorative-dentistry",
    title: "Restorative dentistry",
    summary: "Crowns · Bridges · Implants",
    icon: "tooth",
    metaDescription:
      "Dental crowns, bridges and implants in Mulpani, Kathmandu. Restore broken or missing teeth for comfortable chewing and a confident smile.",
    intro:
      "When a tooth is broken, heavily filled or missing, restorative treatment brings back strength, comfort and appearance. We explain each option so you can choose what fits your needs and budget.",
    treatments: [
      { name: "Dental crowns", text: "Caps that protect and strengthen weakened or root-treated teeth." },
      { name: "Dental bridges", text: "A fixed way to replace one or more missing teeth using neighbouring teeth for support." },
      { name: "Implant-supported restorations", text: "Crowns and bridges fixed on dental implants for a stable, natural feel." },
    ],
    keywords: ["dental crown Kathmandu", "dental bridge Nepal", "missing tooth replacement Kathmandu"],
  },
  {
    slug: "root-canal-treatment",
    title: "Root canal treatment",
    summary: "Pain-free · Advanced technology",
    icon: "root",
    metaDescription:
      "Comfortable root canal treatment (RCT) in Mulpani, Kathmandu. Save an infected or painful tooth with modern techniques at Bimba Dental Studio.",
    intro:
      "A root canal treatment removes infection from inside a tooth so you can keep it. With local anaesthetic and modern instruments, most patients find it no more uncomfortable than a filling.",
    treatments: [
      { name: "Diagnosis", text: "Examination and X-rays to confirm whether a root canal is the right choice." },
      { name: "Cleaning and sealing", text: "The infected pulp is removed and the canals cleaned, shaped and sealed." },
      { name: "Protecting the tooth", text: "A filling or crown restores strength after treatment." },
    ],
    keywords: ["root canal treatment Kathmandu", "RCT in Kathmandu", "painless root canal Nepal", "tooth pain treatment Mulpani"],
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    summary: "Braces · Aligners",
    icon: "braces",
    metaDescription:
      "Braces and clear aligners in Mulpani, Kathmandu for children, teens and adults. Straighten teeth and improve your bite at Bimba Dental Studio.",
    intro:
      "Straighter teeth are easier to clean and can improve your bite as well as your smile. We assess your teeth and jaw, then recommend the approach that suits your age and lifestyle.",
    treatments: [
      { name: "Metal and ceramic braces", text: "Reliable fixed braces, including tooth-coloured ceramic options." },
      { name: "Clear aligners", text: "Removable, nearly invisible trays for suitable adult and teen cases." },
      { name: "Retainers", text: "Keep your new smile in place after treatment." },
    ],
    keywords: ["braces in Kathmandu", "clear aligners Nepal", "orthodontist Kathmandu", "teeth straightening Kathmandu"],
  },
  {
    slug: "periodontics",
    title: "Periodontics",
    summary: "Gum care · Deep cleaning",
    icon: "gum",
    metaDescription:
      "Gum disease treatment and deep cleaning in Mulpani, Kathmandu. Treat bleeding gums and bad breath early at Bimba Dental Studio.",
    intro:
      "Bleeding gums, bad breath and loose teeth are often signs of gum disease. Treated early, it can usually be controlled and your teeth kept healthy for life.",
    treatments: [
      { name: "Gum assessment", text: "Measuring gum health so we can track improvement over time." },
      { name: "Deep cleaning", text: "Cleaning below the gum line to remove bacteria and hardened deposits." },
      { name: "Maintenance care", text: "Regular follow-up visits to keep gum disease under control." },
    ],
    keywords: ["gum treatment Kathmandu", "bleeding gums treatment Nepal", "deep cleaning teeth Kathmandu"],
  },
  {
    slug: "pediatric-dentistry",
    title: "Pediatric dentistry",
    summary: "Happy smiles · Healthy habits",
    icon: "smile",
    metaDescription:
      "Gentle children's dentistry in Mulpani, Kathmandu. Check-ups, fluoride, sealants and fillings for kids at Bimba Dental Studio.",
    intro:
      "Good dental habits start early. We keep children's visits short, friendly and calm, and show parents simple ways to protect their child's teeth at home.",
    treatments: [
      { name: "Children's check-ups", text: "Gentle exams that help children feel comfortable at the dentist." },
      { name: "Fluoride and sealants", text: "Preventive care that helps protect young teeth from decay." },
      { name: "Fillings for milk teeth", text: "Treating cavities early to prevent pain and infection." },
    ],
    keywords: ["child dentist Kathmandu", "pediatric dentist Nepal", "kids dental clinic Mulpani"],
  },
  {
    slug: "oral-surgery",
    title: "Oral surgery",
    summary: "Extractions · Wisdom teeth",
    icon: "surgery",
    metaDescription:
      "Tooth extraction and wisdom tooth removal in Mulpani, Kathmandu. Careful, comfortable oral surgery at Bimba Dental Studio.",
    intro:
      "Sometimes removing a tooth is the healthiest option. We make sure you are numb and comfortable, and give clear aftercare instructions so healing goes smoothly.",
    treatments: [
      { name: "Simple extractions", text: "Removal of teeth that cannot be saved." },
      { name: "Wisdom tooth removal", text: "Treatment for impacted or painful wisdom teeth." },
      { name: "Aftercare", text: "Written instructions and follow-up to support healing." },
    ],
    keywords: ["tooth extraction Kathmandu", "wisdom tooth removal Kathmandu", "oral surgery Nepal"],
  },
  {
    slug: "dental-x-rays",
    title: "Dental X-rays & diagnostics",
    summary: "Digital X-rays · Accurate diagnosis",
    icon: "xray",
    metaDescription:
      "Digital dental X-rays in Mulpani, Kathmandu for accurate diagnosis and treatment planning at Bimba Dental Studio.",
    intro:
      "Some problems can't be seen with the eye alone. Digital X-rays let us spot decay, infection and bone changes early, using lower radiation than traditional film.",
    treatments: [
      { name: "Digital X-rays", text: "Quick, low-dose images shown to you on screen." },
      { name: "Diagnosis", text: "Clear explanation of what the images show." },
      { name: "Treatment planning", text: "A written plan with costs before treatment starts." },
    ],
    keywords: ["dental x-ray Kathmandu", "digital x-ray dental Nepal"],
  },
  {
    slug: "emergency-dental-care",
    title: "Emergency dental care",
    summary: "For your urgent needs",
    icon: "emergency",
    metaDescription:
      "Emergency dentist in Mulpani, Kathmandu for toothache, broken teeth, swelling and injuries. Call Bimba Dental Studio for an urgent appointment.",
    intro:
      "Toothache, swelling, a broken tooth or an injury can't always wait. Call us and we will make room for urgent cases as quickly as we can.",
    treatments: [
      { name: "Severe toothache", text: "Finding the cause and relieving pain quickly." },
      { name: "Broken or knocked-out teeth", text: "Prompt repair or re-positioning where possible." },
      { name: "Swelling and infection", text: "Treating infection and preventing it from spreading." },
    ],
    keywords: ["emergency dentist Kathmandu", "toothache treatment Kathmandu", "urgent dental care Nepal"],
  },
  {
    slug: "dental-implants",
    title: "Dental implants",
    summary: "Permanent solutions · Natural look",
    icon: "implant",
    metaDescription:
      "Dental implants in Mulpani, Kathmandu. A permanent, natural-looking way to replace missing teeth at Bimba Dental Studio.",
    intro:
      "A dental implant replaces the root of a missing tooth and supports a crown that looks and feels natural. We check your bone and gum health first and explain each stage and cost.",
    treatments: [
      { name: "Implant assessment", text: "Examination and imaging to check suitability." },
      { name: "Implant placement", text: "Placing the implant under local anaesthetic." },
      { name: "Implant crown", text: "A custom crown fitted once the implant has healed." },
    ],
    keywords: ["dental implants Kathmandu", "dental implant cost Nepal", "tooth implant Mulpani"],
  },
  {
    slug: "aesthetic-dentistry",
    title: "Advanced aesthetic dentistry",
    summary: "Design · Function · Confidence",
    icon: "star",
    metaDescription:
      "Advanced aesthetic dentistry and smile design in Kathmandu. Balanced, natural results at Bimba Dental Studio, Mulpani.",
    intro:
      "Aesthetic dentistry balances how your teeth look with how they work. We plan the shape, shade and proportion of your smile with you before treatment begins.",
    treatments: [
      { name: "Smile design", text: "Planning a smile that suits your face and features." },
      { name: "Composite bonding", text: "Reshaping chipped or uneven teeth without drilling much tooth away." },
      { name: "Gum contouring", text: "Evening out the gum line for a balanced smile." },
    ],
    keywords: ["smile design Kathmandu", "aesthetic dentist Nepal", "composite bonding Kathmandu"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
