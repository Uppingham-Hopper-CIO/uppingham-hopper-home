import { Mail, Clock, MapPin, HeartHandshake, Users } from "lucide-react";
import Layout from "@/components/Layout";

const Contact = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Contact Us</h1>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          We'd love to hear from you. Whether you have a question about the route, want to volunteer as a driver, or would like to enquire about booking the Hopper for a local community group — please get in touch by email.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          <div className="bg-card border border-border rounded-xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="text-primary" size={20} />
                </div>
                <h2 className="font-display text-xl font-bold">Direct Contact</h2>
              </div>

              <div className="space-y-5 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <Mail className="text-primary mt-0.5 shrink-0" size={18} />
                  <div>
                    <strong className="text-foreground block">Email</strong>
                    <a
                      href="mailto:uppinghamhopper@gmail.com"
                      className="underline hover:text-primary transition-colors break-all"
                    >
                      uppinghamhopper@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-primary mt-0.5 shrink-0" size={18} />
                  <div>
                    <strong className="text-foreground block">Operating Hours</strong>
                    Monday – Friday, 10:00 am – 4:00 pm
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="text-primary mt-0.5 shrink-0" size={18} />
                  <div>
                    <strong className="text-foreground block">Service Area</strong>
                    Uppingham, Rutland (operated by Uppingham First)
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="mailto:uppinghamhopper@gmail.com"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Mail size={16} />
                Email Us
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-muted rounded-xl p-8">
              <div className="flex items-center gap-3 mb-3">
                <HeartHandshake className="text-primary shrink-0" size={22} />
                <h2 className="font-display text-xl font-bold">Drive for Your Community</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Interested in becoming a volunteer driver (2–4 shifts a month, full DBS &amp; MIDAS training provided) or helping on the Operations Team? Send us an email and we'll be happy to chat.
              </p>
            </div>

            <div className="bg-muted rounded-xl p-8">
              <div className="flex items-center gap-3 mb-3">
                <Users className="text-primary shrink-0" size={22} />
                <h2 className="font-display text-xl font-bold">Community Group Bookings</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The Hopper is available for local community groups outside regular weekday hours, subject to driver availability. Email us with your preferred dates and group details to enquire.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;