import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CrossDivider } from "@/components/decorative/CrossDivider";

export const metadata: Metadata = {
  title: "About",
  description:
    "About this devotional site — its mission, theological grounding, and the disclaimer regarding miracles and apparitions.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Mission"
        title="About"
        description="A digital companion for those who love Mary, and for those still learning to."
      />
      <article className="px-6 pb-24">
        <div className="mx-auto max-w-3xl prose-marian space-y-12">
          <section>
            <h2 className="font-serif text-3xl text-marian mb-4">Mission</h2>
            <p className="leading-[1.85]">
              This site exists to honor the Mother of God by sharing — clearly,
              reverently, and accurately — the great Marian devotions of the
              Catholic Church, the apparitions she has given to her children
              across the world, the documented miracles she has worked, and the
              prayers her saints have left us. It is for the lifelong devotee
              and for the curious seeker; for the daily rosary-prayer and for
              the one returning to faith after long absence.
            </p>
          </section>

          <CrossDivider />

          <section>
            <h2 className="font-serif text-3xl text-marian mb-4">
              Theological Grounding
            </h2>
            <p className="leading-[1.85] mb-4">
              All Marian devotion is, by definition,{" "}
              <em>relative</em> — it terminates in Christ, of whom Mary is the
              Mother and the first disciple. The Church teaches with{" "}
              <em>Lumen Gentium</em> §53 that Mary, &ldquo;by reason of the gift
              and role of divine maternity, by which she is united with her Son
              the Redeemer, and by reason of her singular graces and offices, is
              also intimately united with the Church.&rdquo; And §66:
              &ldquo;Mary is rightly honored by a special cult in the Church
              ... that this cult, although altogether singular, differs
              essentially from the cult of adoration which is offered to the
              Incarnate Word, as well to the Father and the Holy Spirit.&rdquo;
            </p>
            <p className="leading-[1.85] mb-4">
              The United States Conference of Catholic Bishops (USCCB) summarizes
              it succinctly: &ldquo;Authentic devotion to the Mother of God is
              always also a way of approaching her Son.&rdquo; Every prayer here,
              every story, points beyond Mary to Jesus.
            </p>
            <p className="leading-[1.85]">
              The four Marian dogmas — Mother of God (Ephesus, 431), Perpetual
              Virginity (Lateran, 649), the Immaculate Conception (Pius IX,
              1854), and the Assumption (Pius XII, 1950) — together with the
              Catechism §§487–511 and §§963–975, are the immovable theological
              ground beneath everything we present.
            </p>
          </section>

          <CrossDivider />

          <section>
            <h2 className="font-serif text-3xl text-marian mb-4">
              On Apparitions and Miracles
            </h2>
            <p className="leading-[1.85] mb-4">
              The miracles and apparitions shared on this site are limited to
              those investigated and recognized by the Catholic Church. Public
              revelation closed with the death of the last Apostle; private
              revelations — even those formally approved — do not add to
              Scripture or Tradition but invite us to live the Gospel more
              deeply (cf. Catechism §67).
            </p>
            <p className="leading-[1.85] mb-4">
              Approval of an apparition by the local bishop, with the consent of
              the Holy See, means that the Church judges the phenomena
              &ldquo;worthy of belief&rdquo; — that nothing in them contradicts
              faith and morals, and that the faithful may with prudence accept
              them. Belief in any private revelation is never required for
              salvation.
            </p>
            <p className="leading-[1.85]">
              Where a miracle has been declared canonically — for example among
              the seventy cures formally recognized by the Lourdes Medical
              Bureau and the local bishop — we say so. Where an account is
              traditional or pious without formal approval, we will indicate
              that as well.
            </p>
          </section>

          <CrossDivider />

          <section>
            <h2 className="font-serif text-3xl text-marian mb-4">A Note on Sources</h2>
            <p className="leading-[1.85]">
              Imagery on this site is drawn from Wikimedia Commons (public
              domain or Creative Commons) and is attributed beneath each
              picture. Texts of prayers are taken from public liturgical use.
              Historical accounts draw on the official records of the
              respective shrines, the standard reference works (e.g., Laurentin
              on Lourdes, Bertone on Fátima), and the Acta of the Holy See.
            </p>
          </section>

          <section className="text-center pt-8">
            <p className="font-sans italic font-light text-xl text-marian">
              &ldquo;Behold your Mother.&rdquo;
            </p>
            <p className="text-sm text-charcoal/60 mt-2">— John 19:27</p>
          </section>
        </div>
      </article>
    </>
  );
}
