"use client";

import {
  Aperture, ArrowLeft, ArrowRight, Bot, BrainCircuit, CalendarDays, Camera,
  CircuitBoard, Expand, GraduationCap, Images, LayoutGrid, ShieldCheck, X,
} from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { filters, photos, type Filter, type Photo } from "@/data/gallery";
import styles from "./gallery.module.css";

const icons = {
  All: LayoutGrid, Training: GraduationCap, Robotics: Bot,
  AI: BrainCircuit, Projects: CircuitBoard, Events: CalendarDays,
};

function source(photo: Photo) {
  return `/images/gallery/${photo.id}.jpg`;
}

function Caption({ photo }: { photo: Photo }) {
  const details = [photo.location, photo.date].filter(Boolean).join(" · ");
  return <span>{photo.caption}{details && <small>{details}</small>}</span>;
}

type Selection = { collection: Photo[]; index: number };

function Viewer({ selection, close }: { selection: Selection; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(selection.index);
  const { collection } = selection;
  const photo = collection[index];
  const total = collection.length;

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  function move(delta: number) {
    setIndex(i => (i + delta + total) % total);
  }

  return (
    <dialog ref={dialog} className={styles.viewer} aria-label="Photo viewer"
      onCancel={close}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        switch (event.key) {
          case "ArrowLeft": move(-1); break;
          case "ArrowRight": move(1); break;
          case "Home": setIndex(0); break;
          case "End": setIndex(total - 1); break;
          default: return;
        }
        event.preventDefault();
      }}
    >
      <div className={styles.bar}>
        <span><Images size={18} aria-hidden="true" /> Photo {index + 1} of {total}</span>
        <button type="button" onClick={close} aria-label="Close viewer"><X /></button>
      </div>
      <div className={styles.stage}>
        <Image key={photo.id} src={source(photo)} alt={photo.alt} fill unoptimized loading="eager" />
      </div>
      <div className={styles.controls}>
        <button type="button" disabled={total < 2} aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">Photo {index + 1} of {total}. </span>
          <Caption photo={photo} />
        </div>
        <button type="button" disabled={total < 2} aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
      </div>
    </dialog>
  );
}

const featured = photos.find(photo => photo.featured) ?? photos[0];

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selection, setSelection] = useState<Selection | null>(null);
  const visible = filter === "All" ? photos : photos.filter(photo => photo.categories.includes(filter));
  const allButton = useRef<HTMLButtonElement>(null);

  return (
    <div className={styles.gallery}>
      <section className={styles.hero} aria-labelledby="gallery-title">
        <div className={`horizon-width ${styles.intro}`}>
          <div>
            <span className={styles.stamp} data-stamp><Aperture size={20} aria-hidden="true" /> Gallery</span>
            <h1 id="gallery-title">
              <span data-line>Inside the World</span>{" "}
              <span data-line>of <strong>Intellion Tech</strong></span>
            </h1>
            <p data-copy>Explore the training activities, technology and project work that bring practical AI and robotics education to life.</p>
          </div>
          {featured && (
            <button type="button" className={styles.stack} aria-haspopup="dialog"
              aria-label={`Open featured photo, ${featured.caption}`}
              onClick={() => setSelection({ collection: photos, index: photos.indexOf(featured) })}>
              <svg viewBox="0 0 600 400" fill="none" aria-hidden="true" className={styles.orbit}>
                <ellipse cx="300" cy="200" rx="297" ry="137" transform="rotate(-23 300 200)"
                  stroke="currentColor" strokeDasharray="5 7" strokeWidth="1.4" />
                <circle cx="53" cy="350" r="6" fill="var(--sky)" />
                <path d="M511 50l14-28m-1 42 30-16m-23 31 22-1" stroke="var(--amber)" strokeWidth="5" strokeLinecap="round" />
              </svg>
              {[...photos.filter(p => p !== featured).slice(0, 2), featured].map(photo => (
                <span className={styles.print} key={photo.id}>
                  <Image fill src={source(photo)} alt={photo === featured ? photo.alt : ""}
                    sizes="(max-width: 760px) 68vw, (max-width: 1600px) 32vw, 512px"
                    loading={photo === featured ? "eager" : "lazy"}
                    fetchPriority={photo === featured ? "high" : "low"} />
                </span>
              ))}
              <span className={styles.expand}><Expand size={19} aria-hidden="true" /></span>
            </button>
          )}
        </div>
      </section>
      <section aria-label="Photo collection" className={styles.collection}>
        <div className="horizon-width">
          <div className={styles.toolbar}>
            <div role="group" aria-label="Filter photos" className={styles.filters}>
              {filters.map(category => {
                const Icon = icons[category];
                return (
                  <button key={category} type="button" ref={category === "All" ? allButton : undefined}
                    aria-pressed={filter === category} onClick={() => setFilter(category)}>
                    <Icon size={17} aria-hidden="true" />{category}
                  </button>
                );
              })}
            </div>
            <span className={styles.count} role="status" aria-atomic="true">
              <Images size={17} aria-hidden="true" />
              <span className="sr-only">{filter} · </span>{visible.length} {visible.length === 1 ? "photo" : "photos"}
            </span>
          </div>
          {visible.length ? (
            <ul className={styles.grid} key={filter}>
              {visible.map((photo, index) => (
                <li key={photo.id}>
                  <button type="button" aria-haspopup="dialog"
                    onClick={() => setSelection({ collection: visible, index })}>
                    <span className={styles.frame}>
                      <Image fill src={source(photo)} alt={photo.alt} style={{ objectPosition: photo.position }}
                        sizes="(max-width: 579px) 88vw, (max-width: 959px) 43vw, (max-width: 1600px) 28vw, 454px" />
                      <span className={styles.expand}><Expand size={17} aria-hidden="true" /></span>
                    </span>
                    <span className={styles.caption}>
                      <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      <Caption photo={photo} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.empty}>
              <Camera size={34} aria-hidden="true" />
              <h2>{filter === "All" ? "Our gallery is taking shape" : `No ${filter === "AI" ? filter : filter.toLowerCase()} photos yet`}</h2>
              <p>We’ll add photos here as we document more activities and projects.</p>
              {photos.length > 0 && <button className="horizon-button" type="button" onClick={() => {
                setFilter("All");
                allButton.current?.focus();
              }}>View all photos <ArrowRight aria-hidden="true" /></button>}
            </div>
          )}
          <p className={styles.note}><ShieldCheck size={18} aria-hidden="true" />Gallery photos are shared with appropriate permission.</p>
        </div>
      </section>
      {selection && <Viewer selection={selection} close={() => setSelection(null)} />}
    </div>
  );
}
