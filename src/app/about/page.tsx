import Image from "next/image";
import { CtaSection } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { Icon } from "@/components/ui";
import { aboutValues } from "@/data/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Our Company",
  "Over 10 years of experience in general contracting, remodeling and residential improvements in Connecticut.",
  "/about",
);

const photos = [
  { src: "/images/folder/project-kitchen-1.jpg", alt: "Remodeled kitchen with island and pendant lights", width: 1200, height: 800 },
  { src: "/images/folder/project-bathroom-1.jpg", alt: "Bathroom with glass shower and soaking tub", width: 1200, height: 800 },
  { src: "/images/folder/project-basement-1.jpg", alt: "Finished basement living room", width: 1200, height: 800 },
];

export default function AboutPage() {
  const [intro, role, mission] = site.about.paragraphs;
  return (
    <>
      <section className="about-folder">
        <div className="container">
          <div className="about-sheet">
            <h1 className="about-ribbon">About Our Company</h1>
            <div className="about-body">
              <div className="about-text">
                <p>{intro}</p>
                <p>
                  As a <strong>General Contractor</strong> and a certified <strong>Project Manager</strong> through UMass
                  Lowell University, {role.split("University, ")[1]}
                </p>
                <p>{mission}</p>
                <div className="about-sign">
                  <div>
                    <span className="about-script">Mark</span>
                    <p>
                      <strong>Mark</strong>
                      <br />
                      General Contractor
                      <br />
                      Certified Project Manager
                      <br />
                      (UMass Lowell University)
                    </p>
                  </div>
                  <div className="about-umass">
                    <Image
                      src="/images/umass-lowell.png"
                      alt="UMass Lowell"
                      width={122}
                      height={147}
                      className="about-umass-mark"
                    />
                    <div>
                      <span className="about-umass-logo">UMASS</span>
                      <span className="about-umass-sub">LOWELL</span>
                      <p>
                        Certified
                        <br />
                        Project Manager
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="about-photos">
                {photos.map((p) => (
                  <Photo key={p.src} photo={p} sizes="(min-width: 860px) 380px, 100vw" className="about-photo" />
                ))}
              </div>
            </div>
            <ul className="about-values">
              {aboutValues.map((v) => (
                <li key={v.title}>
                  <Icon name={v.icon} />
                  <span>{v.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
