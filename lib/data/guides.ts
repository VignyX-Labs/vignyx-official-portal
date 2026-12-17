/**
 * Guides: helpful articles that answer the questions pharmacy, distributor and
 * C&F owners search for. Each one links to the matching software page.
 * Add a new guide at the top of the list; it shows up on /guides, in the
 * sitemap and on the related software pages automatically.
 */
export type GuideSection = {
  h2: string;
  paras?: string[];
  list?: string[];
  after?: string[];
};

export type Guide = {
  slug: string;
  /** <title> text (the layout adds " | VignyX Labs") */
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  lead: string;
  /** ISO dates */
  published: string;
  updated: string;
  readMins: number;
  sections: GuideSection[];
  faq: [string, string][];
  /** software page slugs (lib/data/seoPages.ts) this guide supports */
  related: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "what-is-cnf-agent-in-pharma",
    title: "What Is a C&F Agent in Pharma? Role, Process and Software",
    h1: "What is a C&F agent in pharma? Role, process and the software that fits",
    description:
      "A plain guide to pharma C&F (carrying and forwarding) agents in India: what a CFA does, how stock and invoices flow from company to stockist, returns and claims, and what C&F software should handle.",
    keywords: [
      "what is C&F agent in pharma",
      "CNF agent meaning",
      "carrying and forwarding agent pharma",
      "CFA pharma",
      "C&F agent software",
      "pharma supply chain India",
    ],
    lead:
      "C&F agents sit quietly in the middle of India's medicine supply chain. Here is what they do, how the stock and paperwork move, and what to look for in software built for them.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readMins: 6,
    sections: [
      {
        h2: "C&F agent, CFA, CNF: the same job",
        paras: [
          "A C&F agent (carrying and forwarding agent, also written CFA or CNF) stores a pharma company's medicines in a region and sends them out to the company's stockists and distributors. Most companies appoint one C&F per state or per large region instead of running their own warehouse everywhere.",
          "The C&F does not usually buy the stock. It holds the company's goods, raises invoices to stockists on the company's behalf, handles returns and claims, and is paid a commission or service fee on the business it handles.",
        ],
      },
      {
        h2: "Where the C&F sits in the medicine supply chain",
        list: [
          "Pharma company or manufacturer: makes the medicine and owns the stock.",
          "C&F agent: receives the company's stock into its godown and dispatches it in the region.",
          "Stockist or distributor: buys from the company through the C&F and supplies retailers.",
          "Retail pharmacy or hospital: sells to the patient.",
        ],
        after: [
          "Because the C&F is the company's eyes in the region, a good C&F knows which batches are where, which stockists are due to pay, and which expiry or breakage claims are still open.",
        ],
      },
      {
        h2: "What a pharma C&F agent does every day",
        list: [
          "Receives stock against the company's bill or stock transfer note and checks it batch by batch.",
          "Takes orders from stockists, applies the company's schemes and free quantities, and dispatches with a tax invoice, challan and packing list.",
          "Sends stock out soonest expiry first, so short-dated batches don't stay in the godown.",
          "Accepts saleable and non-saleable returns from stockists and credits them at the price they actually paid.",
          "Raises expiry, breakage, recall, short-supply and rate claims with the company and follows them to the credit note.",
          "Moves stock between godowns and reconciles physical stock with the books at month end.",
          "Reports stock, dispatches, returns and dues back to the company.",
        ],
      },
      {
        h2: "Where C&F agents lose money and time",
        paras: [
          "Most of the pain is not in billing. It is in typing company bills by hand, returns credited at the wrong rate, the same dispatch line returned twice, claims that sit in a file until the company stops accepting them, and stock that doesn't match the ledger at audit time.",
          "Generic billing software treats a C&F like a big pharmacy, so these steps end up in Excel and WhatsApp chats.",
        ],
      },
      {
        h2: "What C&F software should handle",
        list: [
          "Stock in from the company's bill by hand, by Excel import or by scanning the invoice, locked once posted.",
          "Stock by batch and location, with soonest expiry first on every dispatch.",
          "Stockist orders with schemes, then tax invoice, challan and packing list, sent on WhatsApp.",
          "Returns valued at the price the stockist paid after discount and free units, with each dispatch line returnable only once.",
          "Claims tracked from draft to credit note, with photos and PDFs attached.",
          "Maker-checker approval for stock adjustments, so every change has a reason and a name.",
          "Physical counts and ledger-versus-inventory reconciliation per location.",
          "Separate stock and reports for each principal company, for C&Fs that work with more than one.",
        ],
        after: [
          "VignyX has a dedicated C&F workspace built with C&F agents that covers all of the above on the Android app and the web.",
        ],
      },
    ],
    faq: [
      ["What is the full form of C&F in pharma?", "C&F stands for carrying and forwarding. A C&F agent (also called CFA or CNF) stores a pharma company's stock in a region and dispatches it to stockists and distributors on the company's behalf."],
      ["Does a C&F agent own the stock?", "Usually not. The stock belongs to the pharma company until it is sold to the stockist; the C&F holds and dispatches it and earns a commission or fee."],
      ["What is the difference between a C&F agent and a stockist?", "A stockist or distributor buys medicines and resells them to retailers. A C&F agent holds the company's stock and dispatches it to stockists for the company."],
      ["Can one C&F agent work for several pharma companies?", "Yes, many do. Their software should keep stock, orders, returns and claims separate for each principal company."],
    ],
    related: ["cnf-agent-software", "pharma-distributor-software", "pharma-company-software", "pharma-expiry-claim-software"],
  },
  {
    slug: "medicine-expiry-management-medical-store",
    title: "Medicine Expiry Management for Medical Stores: A Practical Guide",
    h1: "Medicine expiry management for medical stores: stop writing off stock",
    description:
      "How Indian medical stores can cut expiry losses: sell oldest expiry first (FEFO), get near-expiry alerts, return stock before the window closes, and spot slow and dead stock early.",
    keywords: [
      "medicine expiry management",
      "near expiry medicine alert",
      "expiry management pharmacy",
      "FEFO pharmacy",
      "dead stock medicine management",
      "medical store expiry tracking",
    ],
    lead:
      "Expired medicines are one of the biggest quiet losses in a medical store. Most of it is avoidable with a few habits and the right alerts.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readMins: 5,
    sections: [
      {
        h2: "Why medicines expire on the shelf",
        list: [
          "New stock is kept in front and older batches are sold last.",
          "Slow medicines are ordered in the same quantity as fast ones.",
          "Nobody checks expiry until the batch is already expired and past the return window.",
          "Returns to the distributor are sent late or not followed up, so no credit note comes back.",
        ],
      },
      {
        h2: "1. Sell oldest expiry first (FEFO)",
        paras: [
          "FEFO means first expiry, first out. At billing, the batch that expires soonest should go out first, even if a newer batch is closer to hand. Doing this by memory fails on a busy day, so your billing software should pick the batch for you.",
        ],
      },
      {
        h2: "2. Get near-expiry alerts months ahead",
        paras: [
          "Set an alert window that fits your distributors' return policies, for example three or six months before expiry. A weekly near-expiry list lets you push those batches at the counter, move them to another branch, or return them while the distributor still accepts them.",
        ],
      },
      {
        h2: "3. Know your return-by date for each distributor",
        paras: [
          "Each distributor and company has its own rules for expiry returns. Keep the return window per supplier, and track each return until the credit note arrives. A return without a credit note is still a loss.",
        ],
      },
      {
        h2: "4. Order by sales, not by habit",
        paras: [
          "Most expiry starts at the purchase. Reorder quantities based on how fast a medicine actually sells and how long the distributor takes to deliver. Slow and dead stock reports show what to stop ordering.",
        ],
      },
      {
        h2: "5. Keep expired and damaged stock apart",
        paras: [
          "Move expired, damaged and recalled stock out of saleable stock as soon as it is found, so it can't be billed by mistake and your stock value stays honest.",
        ],
      },
      {
        h2: "A simple weekly expiry routine",
        list: [
          "Monday: open the near-expiry list and mark what to push, move or return.",
          "Midweek: send returns to distributors that are inside their window.",
          "Friday: check open returns and chase missing credit notes.",
          "Month end: review slow and dead stock and cut those reorder quantities.",
        ],
        after: [
          "VignyX does the tracking for you: oldest expiry batch first at billing, expiry risk and return-by dates, alerts on WhatsApp, slow and dead stock reports, and every return followed to the credit note.",
        ],
      },
    ],
    faq: [
      ["What is FEFO in a pharmacy?", "FEFO means first expiry, first out: the batch that expires soonest is sold or dispatched first. It is the most effective way to cut expiry losses."],
      ["How early should a medical store check near-expiry stock?", "Most stores check three to six months ahead, depending on their distributors' return windows. Weekly is a good rhythm."],
      ["Can expired medicines be returned to the distributor?", "Usually yes, within the distributor's or company's return policy. Track each return until you receive the credit note."],
    ],
    related: ["pharmacy-inventory-management-software", "pharma-expiry-claim-software", "medical-store-software", "pharmacy-billing-software"],
  },
  {
    slug: "pharma-expiry-breakage-claims",
    title: "Pharma Expiry and Breakage Claims: How to Get Every Credit Note",
    h1: "Pharma expiry and breakage claims: how to get every credit note back",
    description:
      "A step-by-step guide to expiry, breakage, recall, short-supply and rate-difference claims for pharmacies, distributors and C&F agents in India, and how to track them to the credit note.",
    keywords: [
      "expiry and breakage claim pharma",
      "expiry return software pharma",
      "credit note management pharma",
      "saleable and non saleable returns",
      "pharma claims management",
    ],
    lead:
      "Every pharma business has money stuck in claims. The difference between getting it back and writing it off is usually just tracking.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readMins: 5,
    sections: [
      {
        h2: "The five kinds of pharma claims",
        list: [
          "Expiry: batches that expired or are close to expiry, returned under the supplier's policy.",
          "Breakage or damage: goods that arrived broken, leaking or unusable.",
          "Recall: batches the company or regulator has asked to pull back.",
          "Short supply: fewer units received than billed.",
          "Rate difference: billed at a higher rate or MRP than agreed, or a scheme not applied.",
        ],
      },
      {
        h2: "Saleable and non-saleable returns",
        paras: [
          "A saleable return is good stock sent back (wrong item, over-supply) that can be sold again. A non-saleable return is expired, damaged or recalled stock that can't. Keep them separate, because they are credited and handled differently up the chain.",
        ],
      },
      {
        h2: "How a claim should move",
        list: [
          "Spot it: from the near-expiry list, a damaged delivery, a recall notice or a bill that doesn't match the order.",
          "Draft it: pick the batches and quantities, and attach photos or the PDF bill as proof.",
          "Submit it to the distributor, C&F or company before their deadline.",
          "Track it: submitted, accepted (fully or in part), or rejected with a reason.",
          "Close it only when the credit note is received and matched to the claim.",
        ],
      },
      {
        h2: "Value returns at the price actually paid",
        paras: [
          "Disputes often come from the rate. Credit a return at what the buyer actually paid after discount and free units, not at the list rate, and make sure the same invoice line can't be returned twice. Both rules protect the distributor and the C&F from quiet losses.",
        ],
      },
      {
        h2: "Why claims get lost",
        paras: [
          "Claims usually live in a notebook, a folder of photos and a WhatsApp chat. When the person who raised them is busy or leaves, nobody follows up and the deadline passes. A claims list with a status and a due date for each claim fixes most of this.",
        ],
        after: [
          "VignyX tracks expiry, damage, recall, short-supply and rate claims from draft to credit note, with photos and PDFs attached, returns valued at the paid price, and expiry risk shown early enough to return on time.",
        ],
      },
    ],
    faq: [
      ["What is a breakage claim in pharma?", "A claim for medicines that arrived broken, leaking or otherwise unusable, raised with the supplier for a credit note or replacement."],
      ["What is the difference between saleable and non-saleable returns?", "Saleable returns are good stock that can be sold again. Non-saleable returns are expired, damaged or recalled stock that can't."],
      ["How do I make sure I get the credit note?", "Track every claim with a status and due date, attach proof, and close it only when the credit note arrives and matches the claim."],
    ],
    related: ["pharma-expiry-claim-software", "cnf-agent-software", "pharma-distributor-software", "pharma-company-software"],
  },
  {
    slug: "how-to-choose-pharmacy-software-india",
    title: "How to Choose Pharmacy Billing Software in India: 12-Point Checklist",
    h1: "How to choose pharmacy billing software in India: a 12-point checklist",
    description:
      "What to check before you buy pharmacy billing or medical store software in India: GST billing, batch and expiry, Schedule H register, purchase entry, distributor payments, mobile app, data migration, support and more.",
    keywords: [
      "best pharmacy software in India",
      "how to choose pharmacy software",
      "best medical store software",
      "pharmacy billing software India",
      "medical shop software",
    ],
    lead:
      "Every pharmacy software demo looks good. This checklist helps you see which one will still work for you on a busy Monday and as your business grows.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readMins: 6,
    sections: [
      {
        h2: "At the counter",
        list: [
          "1. GST billing in seconds, for full strips and loose tablets, with GST and HSN on every line.",
          "2. Oldest expiry batch picked automatically when you bill (FEFO).",
          "3. Schedule H, H1 and X details captured at the counter for scheduled drugs.",
          "4. Bills on WhatsApp as well as print, plus udhaar (credit) tracking for regular customers.",
        ],
      },
      {
        h2: "Behind the counter",
        list: [
          "5. Purchase entry without typing: can it read a supplier bill from a photo, PDF or Excel?",
          "6. Stock by batch, expiry and rack, with low-stock and near-expiry alerts.",
          "7. Distributor bills, payments, credit notes and due dates in one place.",
          "8. GST reports your accountant can use, such as a GSTR-1 export and purchase register.",
        ],
      },
      {
        h2: "For the long run",
        list: [
          "9. Works on a phone and on the web, not only on one desktop in the shop.",
          "10. Grows with you: more shops, a central godown, stock transfers and staff roles with approvals.",
          "11. Your old data moved for you: medicines, stock and parties from your current software or Excel.",
          "12. Real support in your language, and a free trial long enough to bill a real month.",
        ],
      },
      {
        h2: "Questions to ask in the demo",
        list: [
          "Show me a purchase bill from my own distributor going into stock.",
          "Show me how you stop an expired batch from being billed.",
          "What happens to my data if I stop using the software? Can I export it?",
          "Who sets up my account and moves my data, and how long does it take?",
          "How is the price worked out for my business type, shops and users?",
        ],
      },
      {
        h2: "Desktop or cloud?",
        paras: [
          "Desktop software runs on one computer in the shop; backups and updates are your job. Cloud software runs in the browser and on the phone, so the owner can see sales and stock from anywhere and data is backed up for you. For one shop either can work; for more than one shop, or an owner who is not always at the counter, cloud is usually the better fit.",
        ],
        after: [
          "VignyX ticks every point on this list, with an Android app and a web app on one account, setup and data migration by our team, and a free first month.",
        ],
      },
    ],
    faq: [
      ["What is the best pharmacy software in India?", "The best one bills fast with GST, picks the oldest expiry batch, keeps the Schedule H register, reads supplier bills, tracks distributor payments, works on phone and web, and comes with data migration and support. Try it on a real month of billing before deciding."],
      ["Is cloud pharmacy software safe?", "Good cloud software keeps your data encrypted and backed up, and lets you export it. Ask the vendor how backups and exports work."],
      ["How much does pharmacy software cost?", "It depends on business type, number of shops and users. VignyX shares a plan and price for your business on request, usually the same day."],
    ],
    related: ["pharmacy-billing-software", "medical-store-software", "pharmacy-chain-software", "pharmacy-purchase-bill-scanner"],
  },
  {
    slug: "switch-pharmacy-software-checklist",
    title: "Switching Pharmacy Software (Marg, Desktop ERP): What to Check",
    h1: "Switching pharmacy software from Marg or another desktop ERP: what to check",
    description:
      "Thinking of moving from Marg, another desktop ERP or Excel to new pharmacy or pharma distribution software? A practical checklist for data migration, timing, staff training and running both side by side.",
    keywords: [
      "Marg ERP alternative",
      "Marg software alternative",
      "switch pharmacy software",
      "pharmacy software data migration",
      "Busy alternative for pharma",
      "Vyapar alternative for medical store",
    ],
    lead:
      "Changing software feels risky because your stock, parties and dues live in it. With a plan, a switch takes days, not months.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readMins: 5,
    sections: [
      {
        h2: "Why businesses switch",
        list: [
          "The software only runs on one computer, and the owner wants to see the business on a phone.",
          "Purchase bills still have to be typed line by line.",
          "Expiry, returns and claims are tracked outside the software.",
          "The business has grown into a chain, godown, distributorship or C&F, and the software doesn't fit.",
        ],
      },
      {
        h2: "What data to bring across",
        list: [
          "Medicine master: names, packs, HSN, GST rates, MRP and racks.",
          "Opening stock by batch and expiry, counted or exported on the switch date.",
          "Parties: distributors, customers and their GSTINs.",
          "Open balances: what you owe distributors and what customers owe you.",
          "Old bills stay in the old software or as an export for reference; you rarely need to import them.",
        ],
      },
      {
        h2: "Pick a clean switch date",
        paras: [
          "Switch at the start of a month or quarter, so GST returns for the earlier period come from the old software and the new period from the new one. Do a stock count close to that date so opening stock is correct.",
        ],
      },
      {
        h2: "Run both for a week",
        paras: [
          "For the first few days, bill in the new software and keep the old one open to look things up. Check that day-end sales and stock match what you expect, then retire the old system.",
        ],
      },
      {
        h2: "Train the counter first",
        paras: [
          "Staff at the billing counter need the new screen to feel as fast as the old one. Spend the first session only on billing and returns; purchase entry and reports can come next.",
        ],
        after: [
          "When you move to VignyX, our team moves your medicines, stock and parties from your old software or Excel and sets up your account, so you can start billing in days. The first month is free.",
        ],
      },
    ],
    faq: [
      ["Can I move my data from Marg or another software to VignyX?", "Yes. Our team moves medicines, stock and parties from your current software's exports or from Excel as part of setup."],
      ["How long does switching pharmacy software take?", "For a single shop, usually a few days including the stock count. Chains and distributors take a little longer depending on locations."],
      ["Will I lose my old bills?", "No. Old bills stay in your old software or in an export for reference. You start the new software with opening stock and balances."],
    ],
    related: ["pharmacy-billing-software", "medical-store-software", "pharma-distributor-software", "pharmacy-chain-software"],
  },
  {
    slug: "pharmacy-purchase-entry-bill-scanning",
    title: "Pharmacy Purchase Entry: How to Stop Typing Supplier Bills",
    h1: "Pharmacy purchase entry: how to stop typing supplier bills",
    description:
      "Why manual purchase entry costs pharmacies and distributors hours and money, and how AI bill scanning reads supplier bills (photo, PDF or Excel) into stock with batch, expiry, rate, MRP and GST, checked against your order.",
    keywords: [
      "purchase entry pharmacy",
      "scan bill to inventory",
      "AI bill scanning pharmacy",
      "invoice OCR medical store",
      "auto purchase entry pharmacy",
      "purchase bill scanner",
    ],
    lead:
      "A busy medical store gets many supplier bills a week, each with dozens of lines. Typing them in is slow, and every typo becomes a wrong stock or a wrong rate.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readMins: 4,
    sections: [
      {
        h2: "What goes wrong with manual purchase entry",
        list: [
          "Wrong batch or expiry typed, so FEFO and expiry alerts are wrong too.",
          "A rate or MRP change from the distributor goes unnoticed.",
          "Short supply isn't caught because nobody compares the bill with the order.",
          "The same bill is entered twice.",
          "Bills pile up, so stock in the software is days behind the shelf.",
        ],
      },
      {
        h2: "How AI bill scanning works",
        paras: [
          "You upload the supplier bill as a photo, PDF or Excel file. The software reads every line (medicine, batch, expiry, free units, rate, MRP, GST, HSN and discount), matches each line to a medicine in your master, and fills the purchase entry for you to check and confirm.",
        ],
      },
      {
        h2: "What good bill scanning should also check",
        list: [
          "Bill total against the printed total.",
          "Each line against your purchase order, flagging short supply and rate or MRP changes.",
          "Duplicate bills: same invoice number, same supplier, same financial year.",
          "The payment due date from the distributor's credit days.",
        ],
        after: [
          "It should never guess a rate or GST it couldn't read. Anything unclear should be flagged for you to fill in, not filled in silently.",
        ],
      },
      {
        h2: "Where it saves the most",
        paras: [
          "Stores and godowns with many distributors, chains where one person enters bills for several branches, and distributors and C&F agents posting large company bills get the biggest gain, because typing time and error checks grow with every line.",
        ],
        after: [
          "The VignyX AI Bill Reader reads photo, PDF and Excel bills from any distributor, learns each layout, checks the bill against your order and stops duplicates before the stock is posted.",
        ],
      },
    ],
    faq: [
      ["Can software read a pharmacy purchase bill from a photo?", "Yes. AI bill scanning reads a photo, PDF or Excel bill and fills the purchase entry with batch, expiry, rate, MRP and GST for you to confirm."],
      ["Does it work with every distributor's bill format?", "VignyX reads bills from any distributor and learns each layout over time."],
      ["What if the scan reads something wrong?", "You review every entry before it is posted, and anything the reader isn't sure of is flagged instead of guessed."],
    ],
    related: ["pharmacy-purchase-bill-scanner", "pharmacy-inventory-management-software", "pharmacy-billing-software", "godown-inventory-software"],
  },
];

export const GUIDE_MAP = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));

export function guidesFor(pageSlug: string) {
  return GUIDES.filter((g) => g.related.includes(pageSlug));
}
