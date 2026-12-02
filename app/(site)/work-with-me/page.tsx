import type { Metadata } from "next";
import Link from "next/link";
import { getSite } from "@/lib/content";
import { builtWith, carePlan, faq, fmtJmd, fmtUsd, process, services, tiers } from "@/content/services";
import { Icon } from "@/components/Icon";
import { Estimator } from "@/components/Estimator";
import { ProcessArt } from "@/components/ProcessArt";

export const metadata: Metadata = {
  title: "Work with me",
  description: `Websites, web apps, redesigns, SEO and content creation. Websites from ${fmtJmd(tiers[0].from)} (about ${fmtUsd(tiers[0].from)}), with no required monthly fee.`,
};

export default async function WorkWithMe() {
  const site = await getSite();
  return (
    <>
      <section className="band">
        <div className="wrap ph1">
          <h1>
            Work <span>with me</span>
          </h1>
          <p>Websites, web apps, redesigns, SEO and content. Clear prices, a site you fully own, and a handoff that leaves you with nothing left to ask.</p>
          <div className="cta" style={{ marginTop: 28 }}>
            <a className="btn" href="#estimate">
              Estimate your project
            </a>
            <a className="btn ghost" href={`mailto:${site.email}`}>
              <Icon name="mail" />
              Email me
            </a>
          </div>
        </div>
      </section>

      <section className="band tight">
        <div className="wrap">
          <ul className="svc">
            {services.map((s) => (
              <li key={s.title} className="reveal">
                <Icon name={s.icon} />
                <b>{s.title}</b>
                <span>{s.text}</span>
                {"href" in s && s.href && (
                  <Link className="textlink" href={s.href}>
                    {s.link}
                    <Icon name="right" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tight" id="pricing">
        <div className="wrap">
          <div className="head">
            <h2>
              Website <span>pricing</span>
            </h2>
            <p>One-time prices for the build. No monthly fee unless you choose maintenance.</p>
          </div>
          <div className="tiers">
            {tiers.map((t, i) => (
              <article key={t.id} className={`tier reveal${i ? " hi" : ""}`}>
                <h3>{t.name}</h3>
                <p className="from">Starts at</p>
                <p className="price">{fmtJmd(t.from)}</p>
                <p className="conv">about {fmtUsd(t.from)}</p>
                <p className="blurb">{t.blurb}</p>
                <ul>
                  {t.includes.map((x) => (
                    <li key={x}>
                      <Icon name="check" />
                      {x}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="built reveal">
            <b>Built with</b>
            <ul>
              {builtWith.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band navy">
        <div className="wrap">
          <div className="head">
            <h2>
              How it <span>works</span>
            </h2>
            <p>Four steps, and you see the site at every one of them.</p>
          </div>
          <ol className="steps">
            {process.map((p, i) => (
              <li key={p.title} className="reveal">
                <ProcessArt name={p.art} />
                <span className="num">0{i + 1}</span>
                <b>{p.title}</b>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" id="maintenance">
        <div className="wrap care">
          <div className="reveal">
            <h2>
              No monthly fee. <span>Unless you want one.</span>
            </h2>
            <p>You pay once for the build and the site is yours. You don&apos;t need to pay me anything each month to keep it online.</p>
          </div>
          <div className="care-opt reveal">
            <p className="tagline">Optional</p>
            <h3>Maintenance plan</h3>
            <p>Prefer not to think about it? Opt in and I&apos;ll look after the site for you.</p>
            <ul>
              {carePlan.map((c) => (
                <li key={c}>
                  <Icon name="check" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="fine">Quoted separately. Entirely your choice.</p>
          </div>
        </div>
      </section>

      <section className="band tight" id="estimate">
        <div className="wrap">
          <div className="head">
            <h2>
              Estimate <span>your project</span>
            </h2>
            <p>Tick what you need and get a rough figure in seconds.</p>
          </div>
          <Estimator email={site.email} />
        </div>
      </section>

      <section className="band tight" id="faq">
        <div className="wrap collab">
          <h2>
            Common <span>questions</span>
          </h2>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q} name="faq">
                <summary>
                  {f.q}
                  <Icon name="plus" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
