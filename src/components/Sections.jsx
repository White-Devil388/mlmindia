import * as Fa from "react-icons/fa";
import Section from "./Section.jsx";
import Reveal from "./anim/Reveal.jsx";
import { Stagger, StaggerItem } from "./anim/Stagger.jsx";
import SpotlightCard from "./anim/SpotlightCard.jsx";
import Marquee from "./anim/Marquee.jsx";
import Magnet from "./anim/Magnet.jsx";
import Parallax from "./anim/Parallax.jsx";
import ScrollText from "./anim/ScrollText.jsx";
import { features, whyBest, stories, whyChoose } from "../data/content.js";
import { useSiteConfig } from "../data/siteConfig.js";
import { openDemoModal } from "../utils/demoActions.js";

const Tick = () => <Fa.FaCheckCircle />;

function CheckList({ items }) {
  return (
    <Stagger as="ul" className="check" gap={0.08}>
      {items.map((p) => (
        <StaggerItem as="li" key={p}><Tick />{p}</StaggerItem>
      ))}
    </Stagger>
  );
}

export function Features() {
  return (
    <Section title={<>Built to Help Your <span>MLM Business Grow</span></>} sub="Everything you need to run and scale a network marketing company.">
      <Stagger className="grid g4">
        {features.map((f) => {
          const Icon = Fa[f.icon] || Fa.FaStar;
          return (
            <StaggerItem key={f.title}>
              <SpotlightCard className={`card ${f.dark ? "dark" : ""}`} color={f.dark ? "rgba(255,255,255,0.16)" : undefined}>
                <div className="ico"><Icon /></div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}

export function WhyBest() {
  return (
    <Section alt>
      <div className="split">
        <Reveal dir="left">
          <Parallax speed={25}>
            <div className="why-img-card">
              <img src="/services/mlm-software.jpg" alt="MLM INDIA Software Dashboard & Genealogy" loading="lazy" />
            </div>
          </Parallax>
        </Reveal>
        <Reveal dir="right">
          <h2 style={{ fontSize: "2rem", marginBottom: 16 }}>{whyBest.title}</h2>
          <CheckList items={whyBest.points} />
          <Magnet className="mt14">
            <button type="button" className="btn btn-primary" onClick={() => openDemoModal("Talk to an Expert · MLM Consultation")}>
              Talk to an Expert
            </button>
          </Magnet>
        </Reveal>
      </div>
    </Section>
  );
}

function ClientPill({ c }) {
  if (c.url) {
    return (
      <a className="logo-pill" href={c.url} target="_blank" rel="noreferrer" title={`Visit ${c.name}`}>
        <img src={c.logo} alt={c.name} />
      </a>
    );
  }
  return (
    <span className="logo-pill" title={c.name}>
      <img src={c.logo} alt={c.name} />
    </span>
  );
}

export function Clients() {
  const { clients } = useSiteConfig();
  return (
    <Section title={<>Trusted by <span>Direct Selling Companies</span> Worldwide</>}>
      <Marquee speed={32}>
        {clients.map((c, idx) => <ClientPill c={c} key={`${c.name}-${idx}`} />)}
      </Marquee>
      <div className="mq-gap" />
      <Marquee reverse speed={38}>
        {[...clients].reverse().map((c, idx) => <ClientPill c={c} key={`${c.name}-r-${idx}`} />)}
      </Marquee>
    </Section>
  );
}

export function Stories() {
  return (
    <Section alt title={<>MLM Success Stories from <span>Our Clients</span></>}>
      <Stagger className="grid g3">
        {stories.map((s) => (
          <StaggerItem key={s.title}>
            <SpotlightCard className="card">
              <div className="chips"><span>{s.tag}</span></div>
              <h3 style={{ marginTop: 12 }}>{s.title}</h3>
              <p>{s.text}</p>
              <a className="link" href="#contact">Read More →</a>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

export function Statement() {
  const { statement } = useSiteConfig();
  return (
    <Section dark>
      <ScrollText className="statement" text={statement} />
    </Section>
  );
}

export function WhyChoose() {
  return (
    <Section title={<>{whyChoose.title}</>}>
      <div className="grid g2">
        <Reveal dir="left">
          <SpotlightCard className="card">
            <h3>Premium Features</h3>
            <CheckList items={whyChoose.premium} />
            <h3 style={{ marginTop: 18 }}>Built with the Latest Tech</h3>
            <Stagger className="chips" gap={0.05} style={{ marginTop: 10 }}>
              {whyChoose.tech.map((t) => <StaggerItem as="span" key={t}>{t}</StaggerItem>)}
            </Stagger>
          </SpotlightCard>
        </Reveal>
        <Reveal dir="right">
          <SpotlightCard className="card dark" color="rgba(255,255,255,0.14)">
            <h3>Enterprise-Grade Security & Compliance</h3>
            <p style={{ margin: "8px 0 16px" }}>Your data and your members' money stay protected.</p>
            <CheckList items={whyChoose.security} />
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
