import { Link } from "react-router-dom";
import { FileText, History, HelpCircle, Mail, Users, MapPin, HeartHandshake, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import logo from "@/assets/logo.jpeg";

const features = [
  {
    icon: FileText,
    title: "Documents",
    description: "Access timetables, leaflets, newsletters, and community updates.",
    link: "/documents",
  },
  {
    icon: History,
    title: "Our History",
    description: "Discover the story and milestones of the Uppingham Hopper since 2018.",
    link: "/history",
  },
  {
    icon: HelpCircle,
    title: "FAQ",
    description: "Find answers about routes, hours, flexible pick-ups, bookings, and volunteering.",
    link: "/faq",
  },
  {
    icon: Mail,
    title: "Contact Us",
    description: "Get in touch to volunteer as a driver, book the bus, or ask a question.",
    link: "/contact",
  },
];

const highlights = [
  {
    icon: Users,
    stat: "100+",
    label: "Passenger Journeys Every Week",
    detail: "A vital free-to-use service keeping residents connected across Uppingham.",
  },
  {
    icon: Clock,
    stat: "Mon–Fri",
    label: "10:00 am to 4:00 pm",
    detail: "Scheduled route linking the GP surgery, town centre, market, garden centre & regional buses.",
  },
  {
    icon: HeartHandshake,
    stat: "100%",
    label: "Powered by Community",
    detail: "Operated by Uppingham First and run entirely by a dedicated team of volunteer drivers.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 py-20 md:py-28 text-center">
          <img
            src={logo}
            alt="Uppingham Hopper"
            className="mx-auto h-32 md:h-40 w-32 md:w-40 object-cover mb-6 rounded-full shadow-lg bg-card p-1.5"
          />

          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Uppingham Hopper<br />Community Bus Service
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto mb-8">
            More than a bus — it's a connection. A free community bus service operated by Uppingham First, connecting residents to the town centre, GP surgery, shops, and social life since 2018.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/documents"
              className="inline-flex items-center gap-2 bg-card text-primary font-semibold px-6 py-3 rounded-lg hover:bg-muted transition-colors shadow"
            >
              <FileText size={18} />
              Browse Documents
            </Link>
            <Link
              to="/history"
              className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 font-semibold px-6 py-3 rounded-lg hover:bg-primary-foreground/20 transition-colors"
            >
              <History size={18} />
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* At a Glance */}
      <section className="border-b border-border bg-card/60">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="bg-card border border-border rounded-xl p-6 text-center shadow-sm"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/15 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="text-accent" size={24} />
                </div>
                <div className="font-display text-2xl font-bold text-primary">{item.stat}</div>
                <div className="font-semibold text-foreground mt-1">{item.label}</div>
                <p className="text-sm text-muted-foreground mt-2">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-12">
          Explore the Uppingham Hopper
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <Link
              key={f.title}
              to={f.link}
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all animate-fade-in"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Community Voices */}
      <section className="border-t border-border" style={{ background: "var(--section-gradient)" }}>
        <div className="container mx-auto px-4 py-14">
          <div className="flex items-center justify-center gap-2 text-secondary mb-3">
            <MapPin size={18} />
            <span className="text-sm font-semibold uppercase tracking-wider">From Lifeline to Legacy</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <blockquote className="bg-card border border-border border-l-4 border-l-accent rounded-xl p-6 shadow-sm">
              <p className="font-display text-lg text-foreground italic">
                “The Hopper is my lifeline, without it I would not get out.”
              </p>
              <footer className="text-xs text-muted-foreground mt-3">— Uppingham Hopper Passenger</footer>
            </blockquote>
            <blockquote className="bg-card border border-border border-l-4 border-l-secondary rounded-xl p-6 shadow-sm">
              <p className="font-display text-lg text-foreground italic">
                “I would not have been able to get out to town and wouldn't have got to speak to anyone today without the Hopper.”
              </p>
              <footer className="text-xs text-muted-foreground mt-3">— Uppingham Hopper Passenger</footer>
            </blockquote>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;