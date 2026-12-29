import Image from "next/image";
import styles from "./leadership.module.css";

const founders = [
  { name: "Muhammad Abdullah", role: "CEO and Founder", image: "muhammad-abdullah-ceo" },
  { name: "Muhammad Tayyab", role: "Director and Founder", image: "muhammad-tayyab-director" },
];

const advisors = [
  {
    name: "Adv. Bilal Hassan Gondal",
    role: "Advisor",
    image: "bilal-hassan-gondal",
    position: "50% 52%",
    bio: "An advocate and associate with an LL.B. from the University of the Punjab, Bilal advises on contracts, compliance and governance. His work includes civil and criminal litigation and legal advice on youth initiatives.",
  },
  {
    name: "Adv. Muhammad Huzaifa Bashir",
    role: "Legal Team",
    image: "muhammad-huzaifa-bashir",
    position: "50% 0%",
    bio: "Huzaifa is a principal associate at Just Law Company (LLP). His practice covers corporate matters, cyberlaw and regulatory disputes, with experience in negotiation and alternative dispute resolution.",
  },
  {
    name: "Adv. Zain Ul Abideen Gondal",
    role: "Legal Team",
    image: "zain-ul-abideen-gondal",
    position: "50% 19%",
    bio: "Advocate and associate.",
  },
];

export function Leadership() {
  return (
    <section className={styles.people} aria-labelledby="leadership-title" data-theme="light">
      <div className="horizon-width">
        <div className={styles.leaders} data-rise>
          <p className="chapter">05 / Our team</p>
          <h2 id="leadership-title">Leadership<span>.</span></h2>
        </div>
        <h3>Founders</h3>
        <div className={styles.founderCards} data-sequence>
          {founders.map(({ name, role, image }) => (
            <article key={name}>
              <div className={styles.portrait}>
                <Image alt={name} src={`/images/team/${image}.png`} fill
                  sizes="(max-width: 720px) 88vw, 29vw" style={{ objectFit: "contain", objectPosition: "50% 50%", background: "#fff" }} />
              </div>
              <p className={styles.role}>{role}</p>
              <h4>{name}</h4>
            </article>
          ))}
        </div>
        <h3>Advisor &amp; Legal Team</h3>
        <div className={styles.advisors} data-sequence>
          {advisors.map(({ name, role, image, position, bio }) => (
            <article key={name}>
              <div className={styles.portrait}>
                <Image alt={name} src={`/images/team/${image}.jpg`} fill
                  sizes="(max-width: 720px) 88vw, 29vw" style={{ objectFit: "cover", objectPosition: position }} />
              </div>
              <p className={styles.role}>{role}</p>
              <h4>{name}</h4>
              <p>{bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
