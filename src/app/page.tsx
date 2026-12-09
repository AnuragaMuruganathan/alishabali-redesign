import { preload } from "react-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Pic from "@/components/Pic";
import Type from "@/components/Type";
import Hut from "@/components/Hut";
import HeroSlides from "@/components/HeroSlides";
import Treatments from "@/components/Treatments";
import Marquee from "@/components/Marquee";
import RetreatTabs from "@/components/RetreatTabs";
import Guestbook from "@/components/Guestbook";
import BookingForm from "@/components/BookingForm";
import {
  AMENITIES,
  BREAKFAST,
  CONTACT,
  RATES,
  RITUALS,
  ROOM_PHOTOS,
  WELLNESS_TILES,
} from "@/data/content";

export default function Home() {
  // Hero LCP image: one preload per breakpoint so phones never fetch the desktop file.
  preload("/img/hero-pool-m.webp", { as: "image", media: "(max-width: 767px)", fetchPriority: "high" });
  preload("/img/hero-pool.webp", { as: "image", media: "(min-width: 768px)", fetchPriority: "high" });
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        {/* Hero */}
        <section id="home" className="frame hero" aria-label="Welcome">
          <div className="tile tile--text bg-mint hero__intro">
            <Hut className="text-coral" size={72} />
            <Type as="h1" text="Welcome to Al-Isha" className="h1" />
            <p className="h3 script text-coral">Home for spiritual travelers</p>
            <p className="lead" style={{ maxWidth: "40ch" }}>
              A homey bed and breakfast in Kuta with Ayurveda, morning yoga and vegetarian food. Out of
              your routine, never far from home.
            </p>
            <div className="hero__actions">
              <a href="#contact" className="btn btn--coral">
                Book your stay <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href="#rooms" className="btn btn--ghost">
                See the rooms
              </a>
            </div>
          </div>
          <div className="hero__badges">
            <div className="tile tile--text bg-teal" style={{ justifyContent: "center", gap: 8 }}>
              <p className="h3">From 30 USD a night</p>
              <p className="small">Vegetarian breakfast, morning yoga and the Agni Hotra ceremony included.</p>
            </div>
            <div className="tile zoom">
              <div className="ph">
                <Pic name="sign" alt="Al-Isha, Home for Spiritual Travellers sign at the gate" sizes="(max-width: 1023px) 50vw, 22vw" />
              </div>
            </div>
          </div>
          <HeroSlides />
        </section>

        {/* About */}
        <section id="about" className="frame about" aria-label="About Al-Isha">
          <div className="tile about__door" data-parallax data-reveal>
            <div className="parallax-inner">
              <div className="ph">
                <Pic name="door" alt="Carved Balinese door in the Al-Isha garden" position="50% 40%" sizes="(max-width: 1023px) 100vw, 34vw" />
              </div>
            </div>
          </div>
          <div className="tile tile--text bg-teal about__story" data-reveal>
            <Type text="Not merely a hotel" className="h2" />
            <p className="lead" style={{ maxWidth: "46ch" }}>
              A home for spiritual travelers, whether your journey has just begun or is well under way. Rest
              the body, cleanse the mind, beautify the soul.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <span style={{ background: "#fff", display: "inline-block", padding: 4 }}>
                <Pic name="tripadvisor" alt="Tripadvisor Travelers' Choice 2015" fill={false} sizes="190px" style={{ width: 190, height: "auto" }} />
              </span>
              <a href="#rooms" className="btn btn--ink btn--sm">
                Stay with us <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="tile tile--text tile--split bg-white about__rituals" data-reveal>
            <div className="stack">
              <h3 className="h3">Every stay includes</h3>
              <p className="small muted">Morning rituals to cleanse and refresh, free for every guest.</p>
            </div>
            <ul className="ledger">
              {RITUALS.map((r) => (
                <li key={r.name}>
                  <span className="k" translate="no">{r.name}</span>
                  <span className="v text-teal">{r.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="tile zoom about__pool" data-reveal>
            <div className="ph">
              <Pic name="pool-small" alt="Crystal-energized healing pool" sizes="(max-width: 1023px) 50vw, 33vw" />
            </div>
            <p className="label">Crystal-energized healing pool</p>
          </div>
          <div className="tile zoom about__garden" data-reveal>
            <div className="ph">
              <Pic name="garden" alt="Secret Garden of the Divine Mother" sizes="(max-width: 1023px) 50vw, 33vw" />
            </div>
            <p className="label">Secret Garden of the Divine Mother</p>
          </div>
        </section>

        {/* Rooms */}
        <section id="rooms" className="frame rooms" aria-label="Rooms">
          {ROOM_PHOTOS.map((p) => (
            <div key={p.name} className={`tile zoom ${p.cls}`} data-reveal>
              <div className="ph">
                <Pic name={p.name} alt={p.label} sizes="(max-width: 1023px) 50vw, 33vw" />
              </div>
              <p className="label">{p.label}</p>
            </div>
          ))}
          <div className="tile tile--text tile--split bg-mint rooms__info" data-reveal>
            <div className="stack">
              <Type text="Rooms" className="h2" />
              <p className="lead">Newly renovated, simple and quiet. Up to 2 guests per room.</p>
            </div>
            <ul className="ledger">
              {RATES.map((r) => (
                <li key={r.k}>
                  <span className="k">{r.k}</span>
                  <span className="v text-coral" style={{ fontWeight: 700 }}>{r.v}</span>
                </li>
              ))}
              <li>
                <span className="k">Check-in</span>
                <span className="v">2:00 pm</span>
              </li>
              <li>
                <span className="k">Check-out</span>
                <span className="v">12:00 noon</span>
              </li>
              <li>
                <span className="k">Breakfast</span>
                <span className="v">8:00 to 10:00 am</span>
              </li>
            </ul>
            <div className="chips text-teal">
              {AMENITIES.map((a) => (
                <span key={a} className="chip">
                  {a}
                </span>
              ))}
            </div>
            <div className="stack">
              <p className="small muted">Vegetarian food only. No smoking, alcohol, drugs or pets.</p>
              <div>
                <a href="#contact" className="btn btn--coral">
                  Book a room <span className="arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Wellness */}
        <section id="wellness" className="frame wellness" aria-label="Wellness">
          <Treatments />
          {WELLNESS_TILES.map((t) => (
            <div key={t.name} className={`tile zoom ${t.cls}`} data-reveal>
              <div className="ph">
                <Pic name={t.name} alt={t.label} position={t.position} sizes="(max-width: 1023px) 50vw, 17vw" />
              </div>
              <p className="label">{t.label}</p>
            </div>
          ))}
        </section>

        {/* Cafe */}
        <section id="cafe" className="frame cafe" aria-label="Vegetarian cafe">
          <div className="tile tile--text tile--split bg-mint cafe__intro" data-reveal>
            <Type text="Al-Isha vegetarian cafe" className="h2" />
            <p className="lead">
              Comfort food from Indonesia, India and Italy. Never deep fried, always vegetarian, loved by
              non-vegetarians too.
            </p>
            <div>
              <a href={CONTACT.phone1Href} className="btn btn--ink btn--sm">
                Call for delivery
              </a>
            </div>
          </div>
          <div className="tile tile--text tile--split bg-teal cafe__menu" data-reveal>
            <div className="stack">
              <h3 className="h3">Breakfast menu</h3>
              <p className="small">Fruit juice or platter, tea or coffee, and a choice of:</p>
            </div>
            <ul className="ledger">
              {BREAKFAST.map((b) => (
                <li key={b}>
                  <span className="k">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <Marquee />
        </section>

        {/* Retreats */}
        <section id="retreats" className="frame retreats" aria-label="Retreats">
          <div className="tile tile--text tile--split bg-teal retreats__intro" data-reveal>
            <Type text="Retreats with L'Ayurveda" className="h2" />
            <blockquote className="quote script" style={{ maxWidth: "34ch" }}>
              “More than a holiday, sometimes we need to retreat. To reflect, to recharge, to heal.”
            </blockquote>
            <p className="small">Private room, vegetarian meals and airport pick-up included.</p>
          </div>
          <RetreatTabs />
        </section>

        {/* Reviews */}
        <section id="reviews" className="frame reviews" aria-label="Guest reviews and location">
          <Guestbook />
          <div className="tile zoom reviews__s1" data-reveal>
            <div className="ph">
              <Pic name="exterior" alt="The Al-Isha guest house from the street" sizes="(max-width: 1023px) 50vw, 29vw" />
            </div>
          </div>
          <div className="tile zoom reviews__s2" data-reveal>
            <div className="ph">
              <Pic name="welcome-drink" alt="Welcome drink served to Al-Isha guests" sizes="(max-width: 1023px) 50vw, 29vw" />
            </div>
          </div>
          <div className="tile reviews__photo" data-parallax data-reveal>
            <div className="parallax-inner">
              <div className="ph">
                <Pic name="guest-room" alt="A guest resting in her room at Al-Isha" sizes="(max-width: 1023px) 100vw, 42vw" />
              </div>
            </div>
          </div>
          <div className="tile tile--text bg-coral reviews__where" data-reveal>
            <div className="stack">
              <h3 className="h2">Sunset Road, Kuta</h3>
              <p className="lead">{CONTACT.address}</p>
              <p className="small">30 minutes from the airport and a 20-minute walk to Kuta Beach.</p>
            </div>
            <div>
              <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="btn btn--white btn--sm">
                Get directions <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* Booking */}
        <section id="contact" className="frame frame--last contact" aria-label="Booking enquiry">
          <div className="tile tile--text bg-white contact__form" data-reveal>
            <div className="stack">
              <Type text="Booking enquiry" className="h2" />
              <p className="small muted">
                Tell us your dates and room. Prefer to talk? Call{" "}
                <a href={CONTACT.phone1Href} className="text-coral" style={{ fontWeight: 700 }}>{CONTACT.phone1}</a>.
              </p>
            </div>
            <BookingForm />
          </div>
          <div className="tile contact__map" data-reveal>
            <iframe
              src={CONTACT.mapEmbed}
              title="Map to Al-Isha Bali on Sunset Road, Kuta"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
      <Footer />
      <Motion />
    </>
  );
}
