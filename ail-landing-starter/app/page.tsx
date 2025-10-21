import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Webcam, Users, Trophy, Rocket, ShieldCheck, Phone, Mail, Timer, CheckCircle2 } from "lucide-react";

// --------------------------------------------
// 🔧 QUICK SETTINGS — replace these with your info
// --------------------------------------------
const COMPANY_NAME = "American Income Life | Globe Life"; // shown in hero & footer
const BRAND_TAGLINE = "Build your future in virtual sales—train, earn, and grow with a winning team.";
const YOUR_NAME = "Your Name";
const CONTACT_PHONE = "(555) 123-4567";
const CONTACT_EMAIL = "you@example.com";
const DOT_CARD_URL = "https://dot.cards/opportunity_unlimited";
const WEBINAR_INFO_URL = "https://my.demio.com/ref/XU1FrjcCi0eK7Mp1"; // your webinar info link
const CALENDLY_URL = "https://calendly.com/justinknode/globe-life-american-income-benefits"; // your Calendly scheduling link
const CAL_EVENT_TITLE = "Globe / AIL : Life Insurance Review";


// Optional: set a brand accent you like (Tailwind color keyword)
const ACCENT = "indigo"; // e.g., indigo, emerald, sky, rose, violet, amber

// Utility to build Tailwind classes with your accent
const cx = (base: string) => base.replaceAll("accent", ACCENT);

export default function RecruitingLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className={cx("absolute -top-48 -right-48 h-96 w-96 rounded-full blur-3xl bg-accent-200/60")}></div>
        <div className={cx("absolute -bottom-48 -left-48 h-96 w-96 rounded-full blur-3xl bg-accent-200/60")}></div>

        <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge className={cx("mb-4 text-accent-700 bg-accent-100 border border-accent-200")}>HIRING NOW • VIRTUAL SALES</Badge>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Join a high-performing team at <span className={cx("text-accent-600")}>{COMPANY_NAME}</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                {BRAND_TAGLINE}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={WEBINAR_INFO_URL} target="_blank" rel="noreferrer">
                  <Button className={cx("bg-accent-600 hover:bg-accent-700")}>Join Today’s Webinar</Button>
                </a>
                <a href="#schedule">
                  <Button variant="outline" className={cx("border-accent-300 text-accent-700 hover:bg-accent-100")}>Or Schedule a 1:1</Button>
                </a>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a href="#schedule" className="w-full sm:w-auto">
                  <Button size="lg" className={cx("w-full h-12 text-base bg-accent-600 hover:bg-accent-700")}>Schedule a Call</Button>
                </a>
                <a href={WEBINAR_INFO_URL} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className={cx("w-full h-12 text-base border-accent-300 text-accent-700 hover:bg-accent-50")}>Attend a Webinar</Button>
                </a>
              </div>

              <div className="mt-4 flex items-center gap-3 text-sm text-gray-600">
                <ShieldCheck className={cx("h-4 w-4 text-accent-600")} />
                <span>Training provided • Growth path • Performance-based income</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <Card className="shadow-xl rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Rocket className={cx("h-5 w-5 text-accent-600")} /> Why AIL | Globe Life</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <Feature icon={Webcam} title="Virtual First" desc="Work from anywhere with proven scripts, tools, and mentorship." />
                  <Feature icon={Trophy} title="Athlete Mindset" desc="We love competitors—bring your drive, we’ll match it with opportunity." />
                  <Feature icon={Users} title="Real Team Culture" desc="Daily huddles, role-play, and feedback to sharpen your craft fast." />
                  <Feature icon={Timer} title="Fast Track" desc="Clear path from producer to leadership for top performers." />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INSPO: Bold social-proof + moving text like zillionsclub */}
      <section className={cx("border-y bg-white")}>
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <Stat kpi="100+" label="Licensed producers in our network" />
            <Stat kpi="24/7" label="Virtual-first training & mentorship" />
            <Stat kpi="$" label="Performance-based income structure" />
          </div>
          {/* simple marquee */}
          <div className={cx("mt-8 overflow-hidden rounded-xl border bg-accent-50/70 border-accent-100")}>
            <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] py-3">
              <span className={cx("mx-6 text-sm text-accent-700")}>&#8226; Remote-first culture</span>
              <span className={cx("mx-6 text-sm text-accent-700")}>&#8226; Athlete-minded team</span>
              <span className={cx("mx-6 text-sm text-accent-700")}>&#8226; Daily role-play</span>
              <span className={cx("mx-6 text-sm text-accent-700")}>&#8226; Clear promotion track</span>
              <span className={cx("mx-6 text-sm text-accent-700")}>&#8226; Leadership opportunities</span>
              <span className={cx("mx-6 text-sm text-accent-700")}>&#8226; Proven scripts</span>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE FIT TABS */}
      <section className="max-w-7xl mx-auto px-6 py-14" id="audiences">
        <h2 className="text-2xl md:text-3xl font-semibold">Is this you?</h2>
        <div className="mt-6 grid lg:grid-cols-3 gap-6">
          <Persona title="College Students" bullets={[
            "Flexible schedule around classes",
            "Learn sales, leadership, and communication",
            "Mentorship + resume-building experience",
          ]} />
          <Persona title="Athletes" bullets={[
            "Bring your competitive edge",
            "Structured playbook + daily reps",
            "Scoreboard + accountability culture",
          ]} />
          <Persona title="Licensed Pros" bullets={[
            "Plug into virtual appointments",
            "Leadership path + overrides",
            "Level up with advanced training",
          ]} />
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className={cx("bg-accent-50/60 border-y border-accent-100")}>
        <div className="max-w-7xl mx-auto px-6 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold">What our team says</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <Testimonial quote="The training and daily huddles made ramping fast and fun." name="J. Martinez" role="Former D1 Athlete → Producer" />
            <Testimonial quote="I finished my license, plugged in, and started producing within weeks." name="A. Nguyen" role="Recent Grad → Licensed Agent" />
            <Testimonial quote="The virtual system lets me work anywhere while leading a growing team." name="D. Carter" role="Producer → Supervisor" />
          </div>
        </div>
      </section>

      {/* WHAT WE’RE LOOKING FOR */}
      <section className="max-w-7xl mx-auto px-6 py-14" id="fit">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Who Thrives Here</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Bullet text="Competitive, coachable, and consistent." />
              <Bullet text="Clear communicators who listen first." />
              <Bullet text="Goal-oriented with strong work ethic." />
              <Bullet text="Current life/health license is a plus (not required)." />
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>What You’ll Do</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Bullet text="Meet families over Zoom to understand needs and present solutions." />
              <Bullet text="Follow a proven process from first call to policy issue." />
              <Bullet text="Own your schedule—attend trainings and daily team huddles." />
              <Bullet text="Track activity, celebrate wins, and level up every week." />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* WEBINAR CTA + INFO */}
      <section className={cx("bg-accent-50/60 border-y border-accent-100")}> 
        <div className="max-w-7xl mx-auto px-6 py-14" id="webinar">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold flex items-center gap-2">
                <Webcam className={cx("h-6 w-6 text-accent-600")} /> Company Overview Webinar (Daily)
              </h2>
              <p className="mt-3 text-gray-600">First step to join the team: attend our live overview. We cover the role, pay structure, training, and growth path, then answer Q&A live.</p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span className={cx("px-3 py-1 rounded-full bg-accent-100 text-accent-700 border border-accent-200")}>Daily at 9:00 AM</span>
                <span className={cx("px-3 py-1 rounded-full bg-accent-100 text-accent-700 border border-accent-200")}>12:00 PM</span>
                <span className={cx("px-3 py-1 rounded-full bg-accent-100 text-accent-700 border border-accent-200")}>6:00 PM</span>
                <span className={cx("px-3 py-1 rounded-full bg-accent-100 text-accent-700 border border-accent-200")}>8:30 PM</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={WEBINAR_INFO_URL} target="_blank" rel="noreferrer">
                  <Button className={cx("bg-accent-600 hover:bg-accent-700")}>Webinar Details</Button>
                </a>
                <a href="#schedule">
                  <Button variant="outline" className={cx("border-accent-300 text-accent-700 hover:bg-accent-100")}>Reserve a Spot</Button>
                </a>
              </div>
            </div>

            {/* Optional: embed a teaser video or image here later */}
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CalendarDays className={cx("h-5 w-5 text-accent-600")} /> Upcoming Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Use the scheduler below to lock in a webinar or a 1:1 intro meeting.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SCHEDULER */}
      <section className="max-w-7xl mx-auto px-6 py-14" id="schedule">
        <h2 className="text-2xl md:text-3xl font-semibold flex items-center gap-2">
          <CalendarDays className={cx("h-6 w-6 text-accent-600")} /> Book Your Time
        </h2>
        <p className="mt-3 text-gray-600">Choose a time for the webinar or a life insurance consultation. You’ll receive a confirmation and Zoom link instantly.</p>
        <div className={cx("mt-3 inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-sm text-accent-700")}>
          <span className="font-medium">Featured event:</span> <span>{CAL_EVENT_TITLE}</span>
        </div>
        <div className="mt-6">
          {/* Calendly inline embed — paste your link in CALENDLY_URL above */}
          <div className="w-full rounded-2xl overflow-hidden border bg-white">
            <iframe
              title="Schedule with Us"
              src={`${CALENDLY_URL}?hide_gdpr_banner=1&hide_event_type_details=1&background_color=ffffff&text_color=111827&primary_color=4f46e5`}
              className="w-full h-[900px]"
              frameBorder="0"
            />
          </div>
        </div>
      </section>

      {/* APPLY / CONTACT */}
      <section className={cx("bg-accent-50/60 border-y border-accent-100")}> 
        <div className="max-w-7xl mx-auto px-6 py-14" id="apply">
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Quick Intro Form</CardTitle>
              </CardHeader>
              <CardContent>
                {/* This is a front-end only form. Connect to your CRM or Formspree. */}
                <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="Full name" required />
                    <Input placeholder="Email" type="email" required />
                    <Input placeholder="Phone" />
                    <Input placeholder="City, State" />
                  </div>
                  <Input placeholder="Do you currently hold a life/health license? (Yes/No)" />
                  <Textarea placeholder="Tell us briefly why you’re a great fit (athletics, leadership, sales, etc.)" className="min-h-[120px]" />
                  <Button type="submit" className={cx("bg-accent-600 hover:bg-accent-700")}>Submit Interest</Button>
                  <p className="text-xs text-gray-500">By submitting, you agree to be contacted regarding opportunities with American Income Life, a division of Globe Life.</p>
                </form>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Contact & Links</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 text-sm">
                <div className="flex items-center gap-3"><Phone className={cx("h-4 w-4 text-accent-600")} /> {CONTACT_PHONE}</div>
                <div className="flex items-center gap-3"><Mail className={cx("h-4 w-4 text-accent-600")} /> {CONTACT_EMAIL}</div>
                <a className={cx("inline-flex items-center gap-2 text-accent-700 hover:underline")}
                   href={DOT_CARD_URL} target="_blank" rel="noreferrer">
                  <ShieldCheck className={cx("h-4 w-4 text-accent-600")} /> Digital Business Card
                </a>
                <a className={cx("inline-flex items-center gap-2 text-accent-700 hover:underline")}
                   href={WEBINAR_INFO_URL} target="_blank" rel="noreferrer">
                  <Webcam className={cx("h-4 w-4 text-accent-600")} /> Webinar Info
                </a>

                <div className="pt-2">
                  <h4 className="font-medium mb-2">Minimum Qualifications</h4>
                  <ul className="grid gap-2 text-gray-700">
                    <Li text="Outstanding communication and people skills" />
                    <Li text="Coachability and strong work ethic" />
                    <Li text="Comfort with Zoom-based sales" />
                    <Li text="State life/health license (preferred)" />
                  </ul>
                </div>

                <div className="pt-2">
                  <h4 className="font-medium mb-2">What We Provide</h4>
                  <ul className="grid gap-2 text-gray-700">
                    <Li text="Daily live training & role-play" />
                    <Li text="Leads & appointments structure" />
                    <Li text="Proven scripts & mentorship" />
                    <Li text="Leadership track for top performers" />
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-7xl mx-auto px-6 py-14" id="faq">
        <h2 className="text-2xl md:text-3xl font-semibold">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="mt-6">
          <AccordionItem value="item-1">
            <AccordionTrigger>Is prior insurance experience required?</AccordionTrigger>
            <AccordionContent>
              No. We provide structured training and support. A current license is a plus and can accelerate your ramp.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is this role remote?</AccordionTrigger>
            <AccordionContent>
              Yes. We conduct training, meetings, and client appointments virtually.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>How is compensation structured?</AccordionTrigger>
            <AccordionContent>
              Performance-based compensation with opportunities for bonuses and leadership overrides. Specifics are reviewed in our webinar.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="font-semibold">{COMPANY_NAME}</p>
              <p className="text-sm text-gray-600">{YOUR_NAME} • Supervising Agent</p>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2"><Phone className={cx("h-4 w-4 text-accent-600")} /> {CONTACT_PHONE}</span>
                <span className="inline-flex items-center gap-2"><Mail className={cx("h-4 w-4 text-accent-600")} /> {CONTACT_EMAIL}</span>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              <p>American Income Life is a division of Globe Life. This site is for recruiting and informational purposes only and is not a contract or offer of employment. Final terms and carrier approvals may vary by state.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="flex gap-3">
      <Icon className={cx("h-5 w-5 mt-0.5 text-accent-600")} />
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-gray-600">{desc}</p>
      </div>
    </div>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2">
      <CheckCircle2 className={cx("h-5 w-5 mt-0.5 text-accent-600")} />
      <p className="text-gray-700">{text}</p>
    </div>
  );
}

function Li({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 className={cx("h-4 w-4 mt-0.5 text-accent-600")} />
      <span>{text}</span>
    </li>
  );
}


// --- Added components for social proof & audience sections ---
function Stat({ kpi, label }: { kpi: string, label: string }) {
  return (
    <div className="p-6 rounded-2xl border bg-white shadow-sm">
      <div className={cx("text-4xl font-bold tracking-tight text-accent-700")}>{kpi}</div>
      <p className="mt-1 text-sm text-gray-600">{label}</p>
    </div>
  );
}

function Persona({ title, bullets }: { title: string, bullets: string[] }) {
  return (
    <Card className="rounded-2xl h-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        {bullets.map((b, i) => (
          <div key={i} className="flex items-start gap-2">
            <CheckCircle2 className={cx("h-4 w-4 mt-0.5 text-accent-600")} />
            <span className="text-gray-700 text-sm">{b}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Testimonial({ quote, name, role }: { quote: string, name: string, role: string }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="pt-6">
        <p className="text-gray-800">“{quote}”</p>
        <p className="mt-3 text-sm text-gray-600">{name} • {role}</p>
      </CardContent>
    </Card>
  );
}
