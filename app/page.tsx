import Header from "@/components/header";
import MotionController from "@/components/motion-controller";
import DiningTabs from "@/components/dining-tabs";
import ResponsiveImage from "@/components/responsive-image";
import { bookingUrl, instagramUrl, mapsUrl, whatsappUrl } from "@/lib/links";

const roomFeatures = [
  {
    title: "Boutique rooms",
    copy: "Poolside hideaways and spacious suites.",
    image: "room-04" as const,
    alt: "Light-filled boutique room with natural textures at Rascals",
  },
  {
    title: "Outdoor showers",
    copy: "Private, open-air and surrounded by green.",
    image: "outdoor-shower" as const,
    alt: "Signature private outdoor shower surrounded by tropical planting",
  },
  {
    title: "Poolside cabanas",
    copy: "Slow mornings and easy afternoons by the water.",
    image: "guests-drinks" as const,
    alt: "Guests sharing drinks in a private poolside cabana",
  },
];

const wellnessServices = [
  ["Yoga & Pilates", "Garden shala, premium mats and props."],
  ["Spa", "Treatments without leaving the property."],
  ["Recovery centre", "Dry sauna, two ice baths and a heated magnesium pool."],
  ["Small-group sessions", "Ninety-minute recovery sessions for up to eight guests."],
];

const islandEssentials = [
  ["Surf", "Lessons with EASYLIFE."],
  ["Yoga", "Classes in the on-site shala."],
  ["Fitness", "Train nearby at Xenofit Gym."],
  ["Eat & explore", "Local recommendations from the team."],
  ["Rascals Tours", "Hosted days out, arranged in-house."],
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <MotionController />

      <main id="main-content">
        <section className="section hero" id="home" aria-labelledby="hero-title">
          <div className="hero-column hero-left">
            <div className="hero-media hero-detail">
              <ResponsiveImage
                name="poolside-coconuts"
                alt="Fresh coconuts served beside the pool at Rascals"
                sizes="(max-width: 767px) 40vw, 20vw"
                eager
              />
            </div>
            <div className="hero-copy" data-reveal>
              <h1 id="hero-title"><span>An oasis</span><span>in Kuta</span></h1>
              <p>Three pools, open-air rooms, dining and wellness in the heart of Kuta.</p>
              <div className="button-row">
                <a className="button" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay</a>
                <a className="text-link" href="#explore">Explore Lombok</a>
              </div>
            </div>
          </div>

          <div className="hero-column hero-social-column">
            <div className="hero-media hero-social">
              <ResponsiveImage
                name="pool-dusk"
                alt="Pool and private cabanas at Rascals beneath the evening sky"
                sizes="(max-width: 767px) 100vw, 30vw"
                eager
                objectPosition="center"
              />
            </div>
            <p className="image-caption">Adults-only boutique stay</p>
          </div>

          <div className="hero-media hero-aerial">
            <ResponsiveImage
              name="pool-aerial"
              alt="Aerial view of the turquoise pool, sun loungers and tropical gardens at Rascals"
              sizes="(max-width: 767px) 100vw, 52vw"
              eager
              priority
            />
          </div>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="about-media" data-reveal>
            <ResponsiveImage
              name="garden-walk"
              alt="Guests walking through the tropical gardens and private cabanas at Rascals"
              sizes="(max-width: 1023px) 100vw, 64vw"
              objectPosition="center"
            />
          </div>
          <div className="about-copy">
            <div data-reveal>
              <h2 id="about-title">Beyond the ordinary</h2>
              <p>A calm, social boutique stay with room to explore Lombok at your own pace.</p>
              <p>Three pools are reserved for in-house guests, with cabanas and poolside service at your fingertips.</p>
            </div>
            <dl className="fact-list" data-reveal>
              <div><dt>Boutique rooms</dt><dd>60</dd></div>
              <div><dt>Swimming pools</dt><dd>3</dd></div>
              <div><dt>Established</dt><dd>2015</dd></div>
              <div><dt>Guest rating</dt><dd>9.5 / 10</dd></div>
              <div><dt>Verified reviews</dt><dd>2,400+</dd></div>
              <div><dt>Who can stay</dt><dd>Adults only</dd></div>
            </dl>
          </div>
        </section>

        <section className="section rooms" id="stay" aria-labelledby="stay-title">
          <div className="section-heading-row">
            <h2 id="stay-title" data-reveal>Open-air island living</h2>
            <div className="section-heading-aside" data-reveal>
              <p>Rooms, suites and poolside cabanas with signature outdoor showers. Villas are coming soon.</p>
              <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Check availability</a>
            </div>
          </div>
          <div className="room-panels">
            {roomFeatures.map((room, index) => (
              <figure className={`room-panel room-panel-${index + 1}`} key={room.title} data-reveal>
                <div className="room-image">
                  <ResponsiveImage
                    name={room.image}
                    alt={room.alt}
                    sizes="(max-width: 767px) 100vw, 40vw"
                    objectPosition={room.image === "outdoor-shower" ? "58% center" : "center"}
                  />
                </div>
                <figcaption>
                  <h3>{room.title}</h3>
                  <p>{room.copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section dining" id="dining" aria-labelledby="dining-title">
          <div className="section-heading-row">
            <h2 id="dining-title" data-reveal>From sun-up to sun-down</h2>
            <p data-reveal>Breakfast, fresh local flavours and cocktails, all under one roof.</p>
          </div>
          <DiningTabs />
        </section>

        <section className="section wellness" id="wellness" aria-labelledby="wellness-title">
          <div className="wellness-layout">
            <div className="wellness-primary">
              <div className="wellness-class-image" data-reveal>
                <ResponsiveImage
                  name="yoga-class"
                  alt="Restorative yoga class inside the open-air tropical Rascals shala"
                  sizes="(max-width: 767px) 100vw, 34vw"
                />
              </div>
              <div className="wellness-shala-image" data-reveal>
                <ResponsiveImage
                  name="yoga-shala"
                  alt="Thatched yoga shala surrounded by palms at Rascals"
                  sizes="(max-width: 767px) 100vw, 34vw"
                />
              </div>
            </div>

            <div className="wellness-copy">
              <div data-reveal>
                <h2 id="wellness-title">Yoga, spa & recovery</h2>
                <p>Balance island adventure with movement, hands-on treatments and deep restoration.</p>
              </div>
              <ul className="service-list" data-reveal>
                {wellnessServices.map(([title, copy]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </li>
                ))}
              </ul>
              <a className="button button-light" href={`${whatsappUrl}?text=Hello%20Rascals%2C%20I%20would%20like%20to%20ask%20about%20yoga%20and%20wellness.`} target="_blank" rel="noreferrer">
                Ask about wellness
              </a>
            </div>

            <div className="wellness-secondary">
              <div className="magnesium-image" data-reveal>
                <ResponsiveImage
                  name="magnesium-pool"
                  alt="Heated magnesium recovery pool in the Rascals wellness centre"
                  sizes="(max-width: 767px) 60vw, 26vw"
                />
              </div>
              <div className="sauna-image" data-reveal>
                <ResponsiveImage
                  name="sauna"
                  alt="Warm timber interior of the artisanal dry sauna"
                  sizes="(max-width: 767px) 40vw, 22vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section explore" id="explore" aria-labelledby="explore-title">
          <div className="explore-layout">
            <div className="explore-copy">
              <div data-reveal>
                <h2 id="explore-title">Your Lombok experience</h2>
                <p>Surf, untouched coastline and a genuinely good food scene.</p>
              </div>
              <ul className="experience-list" data-reveal>
                {islandEssentials.map(([title, copy]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </li>
                ))}
              </ul>
              <p className="small-note" data-reveal>External vendors are booked directly. The team will point you in the right direction.</p>
            </div>

            <div className="explore-media">
              <div className="surf-image" data-reveal>
                <ResponsiveImage
                  name="surf"
                  alt="Surfers and boards in clear turquoise Lombok water"
                  sizes="(max-width: 767px) 100vw, 52vw"
                  mobileName="surf-mobile"
                />
              </div>
              <div className="explore-bottom">
                <div className="island-image" data-reveal>
                  <ResponsiveImage
                    name="island-horses"
                    alt="Horse riders crossing clear shallow water near Gili Asahan"
                    sizes="(max-width: 767px) 50vw, 25vw"
                  />
                </div>
                <div className="island-cta" data-reveal>
                  <h3>Need local tips?</h3>
                  <p>Ask guest relations for the team’s current recommendations.</p>
                  <a className="text-link" href={`${whatsappUrl}?text=Hello%20Rascals%2C%20I%20would%20like%20some%20Lombok%20recommendations.`} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-layout">
            <div className="contact-team" data-reveal>
              <div className="contact-image">
                <ResponsiveImage
                  name="staff-group"
                  alt="The Rascals guest relations and hospitality team"
                  sizes="(max-width: 767px) 100vw, 31vw"
                />
              </div>
              <p>Your guest relations team</p>
            </div>
            <div className="contact-copy" data-reveal>
              <h2 id="contact-title">Your Lombok home base</h2>
              <p>Room availability, airport pickup or a longer stay—message guest relations directly.</p>
              <div className="button-row">
                <a className="button" href={`${whatsappUrl}?text=Hello%20Rascals%2C%20I%20would%20like%20to%20plan%20my%20stay.`} target="_blank" rel="noreferrer">Chat with guest relations</a>
                <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Book direct</a>
              </div>
              <div className="contact-links">
                <a href={mapsUrl} target="_blank" rel="noreferrer">Kuta, Lombok — Open in Maps</a>
                <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </div>
            <div className="contact-pool" data-reveal>
              <ResponsiveImage
                name="pool-dusk"
                alt="Pool and private cabanas at Rascals in the evening"
                sizes="(min-width: 1024px) 35vw, 1px"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="wordmark footer-wordmark" href="#home">RASCALS KUTA LOMBOK</a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#stay">Stay</a>
            <a href="#dining">Dining</a>
            <a href="#wellness">Wellness</a>
            <a href="#explore">Explore</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <div className="footer-contact">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
            <a href={mapsUrl} target="_blank" rel="noreferrer">Find us in Kuta</a>
          </div>
          <p>© 2026 Rascals Kuta Lombok. Adults only.</p>
        </div>
      </footer>
    </>
  );
}
