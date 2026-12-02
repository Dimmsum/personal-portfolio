"use client";
import { useEffect, useRef, useState } from "react";
import { addons, fmtJmd, fmtUsd, PRICE_PER_EXTRA_PAGE, tiers, type TierId } from "@/content/services";
import { Icon } from "./Icon";

/* Eases the displayed total towards the real one whenever it changes. */
function useEased(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const dur = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450;
    const start = from.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = dur ? Math.min(1, (t - t0) / dur) : 1;
      const v = start + (target - start) * (1 - (1 - p) ** 3);
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

export function Estimator({ email }: { email: string }) {
  const [tierId, setTierId] = useState<TierId>("starter");
  const [picked, setPicked] = useState<string[]>([]);
  const [pages, setPages] = useState(0);
  const [care, setCare] = useState(false);

  const tier = tiers.find((t) => t.id === tierId)!;
  const included = (a: (typeof addons)[number]) => a.includedIn?.includes(tierId) ?? false;
  const chosen = addons.filter((a) => picked.includes(a.id) && !included(a));
  const total = tier.from + chosen.reduce((s, a) => s + a.price, 0) + pages * PRICE_PER_EXTRA_PAGE;
  const shown = useEased(total);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const lines = [
    `Package: ${tier.name} (from ${fmtJmd(tier.from)})`,
    ...chosen.map((a) => `+ ${a.label}`),
    pages ? `+ ${pages} extra page${pages > 1 ? "s" : ""}` : "",
    `Monthly maintenance: ${care ? "yes, please quote it" : "no"}`,
    "",
    `Estimate: ${fmtJmd(total)} (about ${fmtUsd(total)})`,
    "",
    "About my business:",
    "",
  ].filter((l, i, all) => l !== "" || all[i - 1] !== "");
  const mailto = `mailto:${email}?subject=${encodeURIComponent("Website estimate")}&body=${encodeURIComponent(lines.join("\n"))}`;

  return (
    <div className="est">
      <div className="est-form">
        <fieldset>
          <legend>1. Pick a starting point</legend>
          <div className="est-tiers">
            {tiers.map((t) => (
              <label key={t.id} className="pick">
                <input type="radio" name="tier" checked={tierId === t.id} onChange={() => setTierId(t.id)} />
                <span>
                  <b>{t.name}</b>
                  <em>from {fmtJmd(t.from)}</em>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>2. Add what you need</legend>
          <div className="est-opts">
            {addons.map((a) => {
              const inc = included(a);
              return (
                <label key={a.id} className={`pick${inc ? " inc" : ""}`}>
                  <input type="checkbox" checked={inc || picked.includes(a.id)} disabled={inc} onChange={() => toggle(a.id)} />
                  <span>
                    <b>{a.label}</b>
                    <small>{a.hint}</small>
                  </span>
                  <em>{inc ? "Included" : `+${fmtJmd(a.price)}`}</em>
                </label>
              );
            })}
          </div>
          <div className="stepper">
            <span>
              <b>Extra pages</b>
              <small>Beyond what the package covers, {fmtJmd(PRICE_PER_EXTRA_PAGE)} each</small>
            </span>
            <div>
              <button type="button" onClick={() => setPages((n) => Math.max(0, n - 1))} disabled={pages === 0} aria-label="One fewer extra page">
                <Icon name="minus" />
              </button>
              <output aria-live="polite">{pages}</output>
              <button type="button" onClick={() => setPages((n) => Math.min(30, n + 1))} aria-label="One more extra page">
                <Icon name="plus" />
              </button>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>3. After launch</legend>
          <label className="pick">
            <input type="checkbox" checked={care} onChange={() => setCare((c) => !c)} />
            <span>
              <b>I&apos;d like monthly maintenance</b>
              <small>Optional. Leave it off and there is no monthly fee.</small>
            </span>
            <em>Quoted separately</em>
          </label>
        </fieldset>
      </div>

      <aside className="est-out" aria-label="Your estimate">
        <p className="lbl">Your estimate</p>
        <p className="sum" aria-live="polite" aria-atomic="true">
          {fmtJmd(shown)}
        </p>
        <p className="conv">about {fmtUsd(shown)}</p>
        <ul>
          <li>
            <span>{tier.name} website</span>
            <span>{fmtJmd(tier.from)}</span>
          </li>
          {chosen.map((a) => (
            <li key={a.id}>
              <span>{a.label}</span>
              <span>+{fmtJmd(a.price)}</span>
            </li>
          ))}
          {pages > 0 && (
            <li>
              <span>
                {pages} extra page{pages > 1 ? "s" : ""}
              </span>
              <span>+{fmtJmd(pages * PRICE_PER_EXTRA_PAGE)}</span>
            </li>
          )}
          <li>
            <span>Monthly fee</span>
            <span>{care ? "Quoted separately" : "None"}</span>
          </li>
        </ul>
        <a className="btn" href={mailto}>
          <Icon name="mail" />
          Email me this estimate
        </a>
        <p className="fine">A rough guide, not a quote. You get a fixed price after a short chat about what you need.</p>
      </aside>
    </div>
  );
}
