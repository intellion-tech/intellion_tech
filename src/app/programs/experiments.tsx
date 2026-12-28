"use client";

import { useState } from "react";
import { fruitSamples, stopDistance } from "@/data/curriculum";
import styles from "./programs.module.css";

export function Classifier() {
  const [mass, setMass] = useState(115);
  const nearest = fruitSamples.reduce((best, sample) =>
    Math.abs(mass - sample.grams) < Math.abs(mass - best.grams) ? sample : best);
  const x = (grams: number) => 20 + (grams - 20) * 2;
  return (
    <div className={styles.lab}>
      <div className={styles.readout}>
        <span>Predicted fruit</span>
        <output htmlFor="mass">{nearest.name}</output>
      </div>
      <svg viewBox="0 0 400 148" aria-hidden="true">
        <path d="M20 92H380" stroke="#b2d5ff" />
        {fruitSamples.map(({ grams, name }) => (
          <g key={grams} transform={`translate(${x(grams)} 92)`}>
            {grams === nearest.grams && <circle r="21" stroke="white" strokeDasharray="3 3" fill="none" />}
            <circle r="13" fill={name === "Plum" ? "var(--sky)" : "var(--sunrise)"} />
            <text y="44">{grams}</text>
          </g>
        ))}
        <text x="100" y="22">Plums</text><text x="302" y="22">Apples</text>
        <path d={`M${x(mass)} 34v27l-7-7m7 7 7-7`} stroke="white" strokeWidth="3" fill="none" />
      </svg>
      <label htmlFor="mass">Fruit mass <b>{mass} g</b></label>
      <input id="mass" type="range" min="20" max="200" step="5" value={mass}
        aria-valuetext={mass + " grams"} onChange={event => setMass(event.target.valueAsNumber)} />
      <p>Move the slider. The closest example by mass ({nearest.grams} g) decides the label. What if an apple and a plum weigh the same?</p>
    </div>
  );
}

export function Rover() {
  const [distance, setDistance] = useState(35);
  const stopped = distance <= stopDistance;
  return (
    <div className={styles.lab}>
      <div className={styles.readout}>
        <span>Motor command</span>
        <output htmlFor="distance">{stopped ? "Stop" : "Drive"}</output>
      </div>
      <svg viewBox="0 0 400 148" aria-hidden="true">
        <path d="M8 131H392" stroke="#9ab8df" />
        <path d="M362 26h24v104h-24z" fill="var(--sunrise)" />
        <g transform={`translate(${362 - distance * 4} 0)`}>
          <path d={`M0 77h${distance * 4}`} stroke={stopped ? "var(--sunrise)" : "var(--sky)"} strokeWidth="3" strokeDasharray="5 4"/>
          <path d="M-97 85l13-33h53l19 33" fill="var(--royal)" />
          <path d="M-72 60V30" stroke="white" strokeWidth="4"/>
          <circle cx="-72" cy="30" r="6" fill="var(--sunrise)" />
          <rect x="-116" y="77" width="114" height="34" rx="10" fill="var(--ice)" />
          <rect x="-24" y="66" width="24" height="22" rx="4" fill="var(--sky)" />
          {[-89, -29].map(cx => <g key={cx}>
            <circle cx={cx} cy="111" r="19" fill="var(--ocean)" stroke="#b2d5ff" strokeWidth="3" />
            <circle cx={cx} cy="111" r="8" fill="var(--sky)" />
          </g>)}
        </g>
      </svg>
      <label htmlFor="distance">Sensor reading <b>{distance} cm</b></label>
      <input id="distance" type="range" min="5" max="60" value={distance}
        aria-valuetext={distance + " centimetres"} onChange={event => setDistance(event.target.valueAsNumber)} />
      <p>Change the gap to the wall. The controller tells the motors to stop at {stopDistance} cm or closer. How would a faster rover change your choice of stopping distance?</p>
    </div>
  );
}
