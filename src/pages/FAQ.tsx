import Layout from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is the Uppingham Hopper?",
    a: "The Uppingham Hopper is a free community bus service operated by Uppingham First, a local community partnership. Connecting our community since 2018, the Hopper is run entirely by volunteer drivers and provides over 100 passenger journeys every week.",
  },
  {
    q: "When does the Hopper operate?",
    a: "The Uppingham Hopper runs Monday to Friday, from 10:00 am to 4:00 pm, following a scheduled weekday route around Uppingham.",
  },
  {
    q: "Where does the bus go?",
    a: "Our scheduled route links residential areas with key locations across Uppingham, including the town centre, market, GP surgery, and the garden centre. It also connects with regional bus services to Corby, Stamford, and Oakham.",
  },
  {
    q: "Can the Hopper pick me up if I cannot easily reach a bus stop?",
    a: "Yes. The Hopper offers flexible pick-up for residents who are less able to reach designated bus stops, making sure everyone in our community can stay independent and connected.",
  },
  {
    q: "How much does it cost to ride?",
    a: "The Uppingham Hopper is completely free for everyone to use. Because it costs around £10,000 a year to keep the service on the road, voluntary passenger donations — either on board or via regular standing order — are always warmly appreciated.",
  },
  {
    q: "How is the Uppingham Hopper funded?",
    a: "The Hopper is sustained by a diversified funding mix including passenger donations, regular standing orders, community fundraising, The National Lottery Community Fund, and the Department for Transport's Bus Service Operators Grant (BSOG). Our 16-seater Mercedes Sprinter was provided by Rutland County Council through the Levelling Up Fund, with additional sponsor support from Arnold Wills.",
  },
  {
    q: "Can local community groups book the Hopper?",
    a: "Yes! Outside of its regular Monday–Friday operating hours, the Hopper minibus is available for booking by local community groups, subject to volunteer driver availability. Please visit our Contact page to enquire.",
  },
  {
    q: "How can I volunteer as a driver or help run the service?",
    a: "We are always delighted to welcome new volunteer drivers (each driver typically covers 2–4 shifts per month) as well as volunteers to support our Operations Team roles. We provide full onboarding with a welcome pack, DBS checks, and MIDAS minibus training. Visit our Contact page to get in touch!",
  },
  {
    q: "Where can I find timetables, leaflets, and newsletters?",
    a: "All of our latest timetables, leaflets, newsletters, and community updates are available to view and download for free on our Documents page.",
  },
];

const FAQ = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Frequently Asked Questions</h1>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          Find answers to common questions about the Uppingham Hopper community bus service.
        </p>

        <div className="max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card border border-border rounded-lg px-6 overflow-hidden"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Layout>
  );
};

export default FAQ;
