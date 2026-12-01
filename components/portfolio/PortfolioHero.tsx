import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { PortfolioProject } from "@/constants/portfolio";
import { FillLink, SolidLink } from "@/components/ui/LinkButtons";
import styles from "./Portfolio.module.css";

const STORIES = [
  {
    slug: "ammoun-sweets",
    theme: "ammoun",
    title: (
      <>
        A local favourite.
        <br />A new way to order.
      </>
    ),
  },
  {
    slug: "qazi",
    theme: "qazi",
    title: (
      <>
        An online presence
        <br />
        built on trust.
      </>
    ),
  },
  {
    slug: "philliez",
    theme: "philliez",
    title: (
      <>
        Big flavour.
        <br />
        Built for the small screen.
      </>
    ),
  },
  {
    slug: "aladdin-shawarma",
    theme: "aladdin",
    title: (
      <>
        A menu with personality,
        <br />
        ready to order.
      </>
    ),
  },
] as const;

export function PortfolioHero({ projects }: { projects: PortfolioProject[] }) {
  const stories = STORIES.flatMap((story) => {
    const project = projects.find((item) => item.slug === story.slug);
    return project ? [{ ...story, project }] : [];
  });

  return (
    <section className="overflow-hidden bg-background-alt" aria-labelledby="portfolio-heading">
      <div className={"container " + styles.heroLayout}>
        <div className={styles.intro}>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span aria-hidden className="h-px w-8 bg-current" />
            Our work
          </p>
          <h1
            id="portfolio-heading"
            className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl xl:text-6xl"
          >
            Real businesses. <span className="lg:block">Exceptional digital</span>{" "}
            experiences.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-foreground/70 sm:text-lg">
            From the first online order to a smarter booking flow. Explore the websites, apps and AI
            workflows we&apos;ve built around real business needs.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <SolidLink href="#all-projects">Explore our work</SolidLink>
            <FillLink href="/contact" className="rounded-lg px-6 py-3">
              Let&apos;s Talk
            </FillLink>
          </div>
          <p className={styles.buildNote}>
            Designed, engineered and shipped.
            <br />
            Every project has a business behind it.
          </p>
        </div>

        <div className={styles.storyWall} aria-label="Selected client stories">
          {[stories.slice(0, 2), stories.slice(2)].map((column, index) => (
            <div className={styles.storyColumn} key={index}>
              {column.map((story) => (
                <HeroStory key={story.slug} story={story} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroStory({ story }: { story: (typeof STORIES)[number] & { project: PortfolioProject } }) {
  const { project, theme } = story;
  const isPhoto = theme === "ammoun" || theme === "aladdin";

  return (
    <Link
      href={"/portfolio/" + project.slug}
      className={[styles.story, styles[theme]].join(" ")}
      aria-label={"Explore the " + project.clientName + " case study"}
    >
      {isPhoto && (
        <div className={styles.storyPhoto} aria-hidden="true">
          <Image
            src={project.screenshot.src}
            alt=""
            fill
            priority={theme === "ammoun"}
            sizes="(min-width: 1280px) 960px, (min-width: 768px) 720px, 560px"
            className={styles.photoImage}
          />
        </div>
      )}
      <span className={styles.brand} aria-hidden="true">
        {theme === "ammoun" && (
          <>
            AMMOUN<small>SWEETS</small>
          </>
        )}
        {theme === "qazi" && (
          <>
            Qazi<small>Marriage Celebrant</small>
          </>
        )}
        {theme === "philliez" && "Philliez"}
        {theme === "aladdin" && (
          <>
            Aladdin<small>Shawarma</small>
          </>
        )}
      </span>
      {theme === "qazi" && (
        <div className={styles.browserPreview} aria-hidden="true">
          <Image
            src={project.screenshot.src}
            alt=""
            width={960}
            height={540}
            sizes="(min-width: 1280px) 300px, 220px"
          />
        </div>
      )}
      {theme === "philliez" && (
        <div className={styles.phonePreview} aria-hidden="true">
          <Image
            src={project.screenshot.src}
            alt=""
            width={750}
            height={1624}
            priority
            sizes="(min-width: 1280px) 180px, 140px"
          />
        </div>
      )}
      <span className={styles.storyFooter}>
        <span className={styles.storyTitle}>{story.title}</span>
        <span className={styles.storyLink}>
          Explore the project <ArrowRight size={17} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
