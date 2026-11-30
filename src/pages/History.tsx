import Layout from "@/components/Layout";

const milestones = [
  {
    year: "2018",
    title: "Launching the Uppingham Hopper",
    description:
      "Uppingham First launched the Uppingham Hopper with an interest-free loan from Rutland County Council for the first bus, creating a free local service to help residents navigate Uppingham and reach the town centre, shops, and GP surgery.",
  },
  {
    year: "2018–2024",
    title: "Becoming a Community Lifeline",
    description:
      "Run entirely by a dedicated team of 15–20 volunteer drivers, the Hopper grew to provide over 100 passenger journeys every week — operating Monday to Friday, 10:00 am to 4:00 pm, with flexible pick-ups and connections to Corby, Stamford, and Oakham bus services.",
  },
  {
    year: "2024–2025",
    title: "A New 16-Seater Mercedes Sprinter",
    description:
      "Rutland County Council provided a modern 16-seater Mercedes Sprinter minibus funded by the central government Levelling Up Fund. Ongoing running costs of around £10,000 a year continue to be sustained by passenger donations, The National Lottery Community Fund, Arnold Wills, and the DfT's Bus Service Operators Grant (BSOG).",
  },
  {
    year: "2026",
    title: "Evolving to Shared Leadership",
    description:
      "To build a resilient future for the service, the Hopper evolved into a collaborative Hopper Operations Team — sharing responsibilities across a Vehicle Coordinator, Rota Coordinator, Admin & Finance Lead, and Volunteer & Recruitment Lead.",
  },
  {
    year: "2026+",
    title: "From Lifeline to Legacy",
    description:
      "With our 'Drive for Your Community' campaign aiming for 20+ active volunteer drivers and a diversified multi-year funding model, our goal is to ensure the Uppingham Hopper remains not just a lifeline for today, but a lasting legacy for tomorrow.",
  },
];


const HistoryPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Our History</h1>
        <p className="text-muted-foreground mb-12 max-w-2xl">
          The story of how our community built and sustained the Uppingham Hopper — connecting residents across Uppingham since 2018.
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {milestones.map((m, i) =>
            <div
              key={i}
              className={`relative flex flex-col md:flex-row items-start gap-6 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`
              }>
              
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background -translate-x-1/2 mt-1 z-10" />

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                  <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full mb-2">
                    {m.year}
                  </span>
                  <h3 className="text-xl font-display font-bold mb-2">{m.title}</h3>
                  <p className="text-muted-foreground">{m.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>);

};

export default HistoryPage;