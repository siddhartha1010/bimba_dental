import { site, fullAddress, landmarkInline } from "./site";

export const faqs = [
  {
    q: "When does Bimba Dental Studio open?",
    a: `We open on ${site.openingDate}. You can request an appointment now and we will call to confirm.`,
  },
  {
    q: "Where is the clinic?",
    a: `${fullAddress}, ${landmarkInline}.`,
  },
  {
    q: "Do you treat children?",
    a: "Yes. Pediatric dentistry is one of our services, with short, gentle and friendly visits.",
  },
  {
    q: "Do you handle dental emergencies?",
    a: `Yes. Call ${site.phone} and we will make room for urgent cases as quickly as we can.`,
  },
  {
    q: "Does treatment hurt?",
    a: "We use local anaesthetic for anything that could be uncomfortable, and check in with you throughout.",
  },
  {
    q: "How much does a consultation cost?",
    a: `A consultation is ${site.consultationPrice}. We always share a full estimate before starting any treatment.`,
  },
];
