/**
 * The written guides, in one place.
 *
 * The tenure explanation and the buying tips used to live inside
 * app/how-it-works/page.tsx. That page still exists, but the guide now has
 * its own home, so the pages about tenure, about fraud and the FAQ all quote
 * the same thing instead of each inventing their own.
 *
 * Everything here is advice a buyer can act on without us. LandFlow shows
 * what a seller claims and never claims to have checked it -- so the words
 * here say plainly what we do NOT do.
 */

/* -------------------------------------------------------------------------- */
/* The short lists                                                              */
/* -------------------------------------------------------------------------- */

/** Ported from the original static LandFlow — the Uganda Land Guide. */
export const DO_THESE = [
  "Verify the land at URSB (Uganda Registration Services Bureau)",
  "Get consent from the family for mailo land transfers",
  "Use a lawyer for agreement drafting",
  "Visit the physical site before payment",
];

export const AVOID_THESE = [
  "Do not buy without proper documentation",
  "Avoid buying disputed family land",
  "Do not pay the full amount before verification",
  "Avoid verbal agreements only",
];

/* -------------------------------------------------------------------------- */
/* Warning signs                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * The sentences that should make a buyer stop.
 *
 * These are the things that are said when land is being sold twice, or by
 * someone who does not own it. They are here because a seller who is
 * honest does not say them.
 */
export const RED_FLAGS = [
  {
    sign: "The money should go to my brother, my sister's number.",
    why: "The person talking to you does not own the land and does not want to be on the paperwork. The title should be in the name of the person you are paying, or that person must have a power of attorney.",
  },
  {
    sign: "Everyone in this village is selling the same plot.",
    why: "The land is being sold more than once. Only one buyer ends up with a title, and it is not the one who paid last.",
  },
  {
    sign: "The title deed is with the lawyer, it is at home in the box.",
    why: "There is no registered title. That is an agreement sale, and it is the single most common way buyers in Uganda lose their money.",
  },
  {
    sign: "Come in the evening, the neighbours do not know about it.",
    why: "If the people who live around the plot have never heard of the sale, the seller is not the owner and the neighbours may have a claim of their own.",
  },
  {
    sign: "Sign here and we will register it afterwards.",
    why: "Registration afterwards is where buyers disappear. The agreement should be drafted by a lawyer, signed by both of you, and lodged for registration before you pay the balance.",
  },
  {
    sign: "I am the head of the family, so it is mine to sell.",
    why: "On mailo and customary land the head of the family cannot sell alone. Every family member and the clan have to consent, in writing.",
  },
  {
    sign: "Act now, there are three other people coming tomorrow.",
    why: "Urgency is the oldest trick there is. A genuine seller will let you take the land to a lawyer, a surveyor and the Lands office.",
  },
  {
    sign: "This one is freehold, I have the certificate right here.",
    why: "Check that the plot number and the area on the certificate are the ones you are standing on. A real certificate for a different plot is the oldest fraud in Uganda.",
  },
];

/* -------------------------------------------------------------------------- */
/* What each document actually is                                               */
/* -------------------------------------------------------------------------- */

export type DocumentGuide = {
  /** What the document is. */
  what: string;
  /** What to do with it. */
  check: string;
};

/**
 * What each document a seller can hold really means.
 *
 * A listing says "Title deed" or "Sale agreement". This is what those words
 * are worth — and what a buyer should actually do about them.
 */
export const DOCUMENT_GUIDE: Record<string, DocumentGuide> = {
  title_deed: {
    what: "The registered title. It is the only document that proves who owns the land, and the only one a court will treat as ownership.",
    check: "Check the name on it against the seller's national ID. Check the plot number and the area against the land you are standing on. Photograph every page, and verify it at URSB before you pay a deposit.",
  },
  sale_agreement: {
    what: "A contract for the sale of the land, usually drafted by a lawyer. It is what you sign before registration, not a substitute for a title.",
    check: "It should name both parties, the price, the plot and the dates for paying and registering. Read it before you sign it, and do not let a seller hand you one that is already filled in.",
  },
  survey: {
    what: "The measurements and boundaries of the plot, drawn by a surveyor. It is what tells you the land is really the size being sold.",
    check: "Ask to see it before money changes hands. It is what settles the argument about whether a neighbouring plot is inside the boundary.",
  },
  zoning: {
    what: "What the local council allows on the land — residential, commercial, agricultural or industrial.",
    check: "It decides what you may build and what you may not. A buyer planning a shop will be told no at the council if the plot is zoned agricultural.",
  },
  consent_to_transfer: {
    what: "The written permission of the family or clan to sell. On mailo and customary land this document decides whether the sale is valid at all.",
    check: "Every family member who has an interest should be named in it, and the consent should be witnessed. A consent produced on the spot by the seller is not a consent.",
  },
  witnessed_agreement: {
    what: "A sale agreement witnessed by local witnesses, used where there is no lawyer involved.",
    check: "It is still an agreement and it still has to be read. It is still weaker than a lawyer's sale agreement, and it is not a title.",
  },
};

/* -------------------------------------------------------------------------- */
/* The order of operations                                                       */
/* -------------------------------------------------------------------------- */

/**
 * What to do, in what order, before a shilling changes hands.
 *
 * The order matters more than the items. Most of the money in Uganda is
 * lost by people who check the title AFTER paying the deposit.
 */
export const BUYING_CHECKLIST = [
  {
    step: "Ask to see the title deed",
    body: "Or to be told plainly that there is not one. Both are fine answers. Not being shown anything is not.",
  },
  {
    step: "Check the name on the deed",
    body: "It must match the national ID of the person selling you. If it does not, you need a power of attorney from that person, drafted by a lawyer.",
  },
  {
    step: "Walk the boundaries",
    body: "With the seller and, if you can, with the neighbours. Note who is using the land and who has a gate on it.",
  },
  {
    step: "Ask who else agrees to the sale",
    body: "On mailo and customary land, every family member with an interest. Get the consent in writing, not over the phone.",
  },
  {
    step: "Get the land checked at URSB",
    body: "The Uganda Registration Services Bureau can confirm the title is real, that it is not already sold, and that it is not under a caveat.",
  },
  {
    step: "Have a lawyer draft the sale agreement",
    body: "Both of you sign it. It names the plot, the price, the deposit, the balance and the registration date.",
  },
  {
    step: "Pay a small deposit only after all of the above",
    body: "Never the full amount. Never before the title has been checked. Never to a number that does not belong to the person on the title.",
  },
  {
    step: "Register the transfer",
    body: "This is the step people skip, and it is the step that leaves you with nothing if the payment stops.",
  },
];

/* -------------------------------------------------------------------------- */
/* Questions buyers actually ask                                                */
/* -------------------------------------------------------------------------- */

export type FaqItem = {
  q: string;
  /** The answer, in plain words. */
  a: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Does LandFlow verify the land for me?",
    a: "No, and no website can. LandFlow is a marketplace: the seller states the tenure and the documents they hold, and the listing shows that plainly, including when it is nothing much. We do not inspect titles. A title is checked at URSB, by a lawyer and by a surveyor — pay for those three yourself, and pay them yourself rather than through whoever is selling you the land.",
  },
  {
    q: "Do I need a lawyer to buy land in Uganda?",
    a: "For anything other than a simple witnessed agreement, yes. A lawyer should draft the sale agreement and handle the registration. The fee is small next to what a disputed plot costs.",
  },
  {
    q: "What is the difference between mailo, freehold, leasehold and customary land?",
    a: "Freehold is full ownership with no time limit — the strongest title in Uganda. Leasehold is a lease of 49 to 99 years: you hold the lease, not the land. Mailo and customary are family and clan land, where selling needs the family's consent and that consent is where disputes come from. Agreement means there is no registered title at all. The full explanation is on the How it works page.",
  },
  {
    q: "How do I know the seller is the real owner?",
    a: "Ask for the title deed and compare the name on it with their national ID. Then take it to URSB and have it verified. If the name on the deed is not the name of the person selling, walk away.",
  },
  {
    q: "Can I buy land that has no title deed?",
    a: "You can, and it is called an agreement sale. It is the most common way people in Uganda lose their money, because you are buying somebody's promise. If you do it, have a lawyer write it, and never pay the full amount.",
  },
  {
    q: "How much should I pay for land?",
    a: "There is no honest single number. It depends on the district, the road, the title status and the size, and two plots a kilometre apart can differ by half. Ask three sellers in the same area what they are asking, and ask an agent there what comparable plots actually sold for.",
  },
  {
    q: "Does LandFlow take a commission or a fee?",
    a: "No. Browsing is free, posting is free, and LandFlow never handles your money. You pay the seller directly, and you pay your own lawyer and surveyor.",
  },
  {
    q: "Who do I deal with — a broker or the owner?",
    a: "The owner. Every listing is posted by the person who owns the land. That is the whole idea: no agents, no commission, and no one standing between you and the title.",
  },
  {
    q: "How do I sell my land?",
    a: "Post it. It is free, it takes about two minutes, and you decide who to reply to and when. You can add photos, the tenure, the documents you hold and the plot size — the details buyers actually filter on.",
  },
  {
    q: "Can I do all of this from my phone?",
    a: "Yes. Browse, save, send an enquiry and post a listing all work on a phone, and the WhatsApp line is there when you would rather just ask a question.",
  },
];
