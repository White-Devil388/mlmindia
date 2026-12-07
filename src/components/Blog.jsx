import Section from "./Section.jsx";
import SpotlightCard from "./anim/SpotlightCard.jsx";
import { Stagger, StaggerItem } from "./anim/Stagger.jsx";
import { posts } from "../data/content.js";

export default function Blog() {
  return (
    <Section id="blog" title={<>Latest <span>Blog Posts</span></>}>
      <Stagger className="grid g3">
        {posts.map((p) => (
          <StaggerItem key={p.title}>
            <SpotlightCard as="article" className="card">
              <div className="ph blog-thumb" style={{ minHeight: 170, marginBottom: 14 }}>
                <img src={p.img} alt={`${p.title} - MLM INDIA`} loading="lazy" decoding="async" />
              </div>
              <small style={{ color: "var(--muted)" }}>{p.date}</small>
              <h3>{p.title}</h3>
              <a className="link" href="#blog">Read More →</a>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
