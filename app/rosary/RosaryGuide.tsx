"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Crown,
  Sun,
  Heart,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { CrossDivider } from "@/components/decorative/CrossDivider";

type MysterySet = "Joyful" | "Sorrowful" | "Glorious" | "Luminous";

const MYSTERIES: Record<MysterySet, { name: string; reflection: string }[]> = {
  Joyful: [
    { name: "The Annunciation", reflection: "Luke 1:26–38 — Mary's fiat: 'Be it done unto me according to thy word.' Fruit: Humility." },
    { name: "The Visitation", reflection: "Luke 1:39–56 — Mary hastens to Elizabeth and proclaims the Magnificat. Fruit: Love of neighbor." },
    { name: "The Nativity", reflection: "Luke 2:1–20 — The Word becomes flesh in Bethlehem. Fruit: Poverty of spirit." },
    { name: "The Presentation in the Temple", reflection: "Luke 2:22–38 — Simeon prophesies the sword that will pierce Mary's heart. Fruit: Obedience." },
    { name: "The Finding of Jesus in the Temple", reflection: "Luke 2:41–52 — 'Did you not know I must be in my Father's house?' Fruit: Joy in finding Jesus." },
  ],
  Sorrowful: [
    { name: "The Agony in the Garden", reflection: "Matthew 26:36–46 — 'Not my will, but thine, be done.' Fruit: Sorrow for sin." },
    { name: "The Scourging at the Pillar", reflection: "Matthew 27:26 — Christ is bound and beaten for our healing. Fruit: Purity." },
    { name: "The Crowning with Thorns", reflection: "Matthew 27:27–31 — He who is King is mocked. Fruit: Moral courage." },
    { name: "The Carrying of the Cross", reflection: "Luke 23:26–32 — Simon helps; Mary follows in silent agony. Fruit: Patience." },
    { name: "The Crucifixion and Death of Our Lord", reflection: "John 19:25–30 — 'Behold thy mother.' Fruit: Self-denial and salvation." },
  ],
  Glorious: [
    { name: "The Resurrection", reflection: "Mark 16:1–8 — He is risen, as he said. Fruit: Faith." },
    { name: "The Ascension", reflection: "Acts 1:6–11 — He goes to prepare a place for us. Fruit: Hope." },
    { name: "The Descent of the Holy Spirit", reflection: "Acts 2:1–13 — Pentecost; Mary in the Upper Room. Fruit: Love of God." },
    { name: "The Assumption of Mary", reflection: "Defined dogma 1950 — Mary is taken body and soul into heaven. Fruit: Devotion to Mary." },
    { name: "The Coronation of Mary", reflection: "Revelation 12:1 — Crowned with twelve stars, Queen of Heaven. Fruit: Eternal happiness." },
  ],
  Luminous: [
    { name: "The Baptism of Jesus", reflection: "Matthew 3:13–17 — 'This is my beloved Son.' Fruit: Openness to the Holy Spirit." },
    { name: "The Wedding at Cana", reflection: "John 2:1–11 — 'Do whatever he tells you.' Fruit: Confidence in Mary's intercession." },
    { name: "The Proclamation of the Kingdom", reflection: "Mark 1:14–15 — 'Repent and believe in the Gospel.' Fruit: Trust in God's mercy." },
    { name: "The Transfiguration", reflection: "Matthew 17:1–8 — 'Listen to him.' Fruit: Spiritual courage." },
    { name: "The Institution of the Eucharist", reflection: "Matthew 26:26–28 — 'This is my Body.' Fruit: Love of the Eucharist." },
  ],
};

const MYSTERY_META: Record<
  MysterySet,
  {
    days: string;
    icon: typeof Heart;
    accent: string;
    glow: string;
    description: string;
  }
> = {
  Joyful: {
    days: "Monday & Saturday",
    icon: Heart,
    accent: "from-rose-200/40 via-gold-light/30 to-warm",
    glow: "bg-gold/40",
    description: "The dawn of salvation — incarnation, visitation, nativity.",
  },
  Sorrowful: {
    days: "Tuesday & Friday",
    icon: Star,
    accent: "from-marian-deep/30 via-marian/20 to-warm",
    glow: "bg-marian/40",
    description: "The Passion — agony, scourging, crucifixion, the silent grief.",
  },
  Glorious: {
    days: "Wednesday & Sunday",
    icon: Crown,
    accent: "from-gold/30 via-gold-light/40 to-warm",
    glow: "bg-gold-deep/40",
    description: "The triumph — resurrection, ascension, Mary crowned.",
  },
  Luminous: {
    days: "Thursday",
    icon: Sun,
    accent: "from-marian-glow/30 via-marian-light/30 to-warm",
    glow: "bg-marian-light/40",
    description: "The light of Christ — baptism, Cana, the kingdom proclaimed.",
  },
};

const PRAYERS = {
  signOfTheCross:
    "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
  apostlesCreed:
    "I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
  ourFather:
    "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
  hailMary:
    "Hail Mary, full of grace, the Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
  gloryBe:
    "Glory be to the Father, and to the Son, and to the Holy Spirit; as it was in the beginning, is now, and ever shall be, world without end. Amen.",
  fatima:
    "O my Jesus, forgive us our sins, save us from the fires of hell, and lead all souls to Heaven, especially those in most need of thy mercy.",
  hailHolyQueen:
    "Hail, holy Queen, Mother of Mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious Advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Amen.",
};

type Step = { label: string; text: string; highlight?: boolean };

function buildSteps(set: MysterySet): Step[] {
  const steps: Step[] = [];
  steps.push({ label: "Sign of the Cross", text: PRAYERS.signOfTheCross });
  steps.push({ label: "Apostles' Creed", text: PRAYERS.apostlesCreed });
  steps.push({ label: "Our Father", text: PRAYERS.ourFather });
  steps.push({ label: "Hail Mary (1 of 3 — for Faith)", text: PRAYERS.hailMary });
  steps.push({ label: "Hail Mary (2 of 3 — for Hope)", text: PRAYERS.hailMary });
  steps.push({ label: "Hail Mary (3 of 3 — for Charity)", text: PRAYERS.hailMary });
  steps.push({ label: "Glory Be", text: PRAYERS.gloryBe });

  MYSTERIES[set].forEach((m, i) => {
    steps.push({
      label: `${ordinal(i + 1)} Mystery — ${m.name}`,
      text: m.reflection,
      highlight: true,
    });
    steps.push({ label: "Our Father", text: PRAYERS.ourFather });
    for (let j = 1; j <= 10; j++) {
      steps.push({ label: `Hail Mary (${j} of 10)`, text: PRAYERS.hailMary });
    }
    steps.push({ label: "Glory Be", text: PRAYERS.gloryBe });
    steps.push({ label: "Fátima Prayer", text: PRAYERS.fatima });
  });

  steps.push({ label: "Hail Holy Queen", text: PRAYERS.hailHolyQueen });
  steps.push({ label: "Sign of the Cross", text: PRAYERS.signOfTheCross });
  return steps;
}

function ordinal(n: number) {
  return ["First", "Second", "Third", "Fourth", "Fifth"][n - 1] ?? `${n}th`;
}

const DAY_DEFAULT: Record<number, MysterySet> = {
  0: "Glorious", 1: "Joyful", 2: "Sorrowful", 3: "Glorious",
  4: "Luminous", 5: "Sorrowful", 6: "Joyful",
};

const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

export function RosaryGuide() {
  const [set, setSet] = useState<MysterySet | null>(null);
  const [step, setStep] = useState(0);
  const [audio, setAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (audio) {
      a.volume = 0.35;
      a.play().catch(() => setAudio(false));
    } else {
      a.pause();
    }
  }, [audio]);

  const today = useMemo(() => new Date(), []);
  const todayDefault = DAY_DEFAULT[today.getDay()];
  const dayName = DAY_NAMES[today.getDay()];
  const steps = useMemo(() => (set ? buildSteps(set) : []), [set]);
  const progress = steps.length ? Math.round(((step + 1) / steps.length) * 100) : 0;

  // ── Mystery picker ────────────────────────────────────────────
  if (!set) {
    return (
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-6xl">
          {/* Today banner */}
          <div className="glass-card rounded-3xl p-6 lg:p-8 mb-10 flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-64 h-64 bg-gold/25 rounded-full blur-3xl"
            />
            <div className="relative">
              <p className="text-[10px] uppercase tracking-[0.4em] text-gold-deep font-semibold mb-1">
                ✦ Today is {dayName}
              </p>
              <p className="font-serif uppercase text-2xl lg:text-3xl text-marian-deep tracking-tight">
                Tradition suggests the{" "}
                <span className="text-gradient-gold">{todayDefault}</span> Mysteries
              </p>
            </div>
            <button
              onClick={() => {
                setSet(todayDefault);
                setStep(0);
              }}
              className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-marian-deep to-marian-light text-white text-xs uppercase tracking-[0.2em] font-semibold shadow-glass hover:shadow-glass-lg transition-all whitespace-nowrap"
            >
              <Sparkles size={14} />
              Begin {todayDefault}
            </button>
          </div>

          <div className="text-center mb-10">
            <p className="text-[11px] uppercase tracking-[0.35em] text-marian/60 font-semibold">
              Or choose a set yourself
            </p>
          </div>

          {/* Mystery cards — 2x2 on desktop */}
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {(Object.keys(MYSTERIES) as MysterySet[]).map((m, idx) => {
              const meta = MYSTERY_META[m];
              const Icon = meta.icon;
              const isToday = m === todayDefault;
              return (
                <button
                  key={m}
                  onClick={() => {
                    setSet(m);
                    setStep(0);
                  }}
                  className="group relative text-left glass-card rounded-3xl p-8 lg:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-glass-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 overflow-hidden"
                >
                  {/* color glow */}
                  <div
                    aria-hidden="true"
                    className={`absolute -top-24 -right-24 w-64 h-64 ${meta.glow} rounded-full blur-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-700`}
                  />

                  {isToday && (
                    <span className="absolute top-5 right-5 text-[9px] uppercase tracking-[0.3em] bg-marian-deep text-white px-3 py-1 rounded-full font-semibold">
                      ✦ Today
                    </span>
                  )}

                  <div className="relative">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl glass-pill flex items-center justify-center text-marian-deep">
                        <Icon size={24} strokeWidth={1.5} />
                      </div>
                      <span className="font-serif text-5xl text-marian/15 group-hover:text-marian/30 transition-colors">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep font-semibold mb-2">
                      {meta.days}
                    </p>
                    <h3 className="font-serif uppercase font-medium text-3xl lg:text-4xl text-gradient-marian mb-1 tracking-tight">
                      {m}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.25em] text-marian/60 mb-5 font-semibold">
                      Mysteries
                    </p>

                    <p className="text-sm italic font-light text-charcoal/70 leading-relaxed mb-6">
                      {meta.description}
                    </p>

                    <ol className="space-y-1.5">
                      {MYSTERIES[m].map((x, i) => (
                        <li
                          key={x.name}
                          className="flex items-start gap-3 text-sm text-charcoal/85"
                        >
                          <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-deep" />
                          <span>
                            <span className="text-marian-deep font-semibold mr-1.5">
                              {ordinal(i + 1)}.
                            </span>
                            {x.name}
                          </span>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-7 pt-5 border-t border-gold/20 flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.25em] text-marian-deep font-semibold opacity-70 group-hover:opacity-100 transition-opacity">
                        Pray these mysteries
                      </span>
                      <ChevronRight
                        size={18}
                        className="text-marian-deep group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ── Step screen ───────────────────────────────────────────────
  const current = steps[step];
  const isLast = step === steps.length - 1;
  const meta = MYSTERY_META[set];

  return (
    <section className="px-6 pb-24">
      <div className="mx-auto max-w-3xl">
        {/* top bar */}
        <div className="flex items-center justify-between mb-4 text-xs">
          <button
            onClick={() => setSet(null)}
            className="inline-flex items-center gap-1 uppercase tracking-[0.2em] text-charcoal/60 hover:text-marian-deep font-semibold"
          >
            <ChevronLeft size={14} />
            Choose mysteries
          </button>
          <span className="tracking-[0.25em] uppercase text-marian-deep font-semibold flex items-center gap-1.5">
            <meta.icon size={13} className="text-gold-deep" />
            {set} Mysteries
          </span>
          <button
            aria-pressed={audio}
            aria-label={audio ? "Disable Gregorian chant" : "Enable Gregorian chant"}
            onClick={() => setAudio((a) => !a)}
            title="Gregorian chant (Schola Gregoriana — Ave Maria)"
            className="text-charcoal/60 hover:text-marian transition-colors"
          >
            {audio ? <Volume2 size={18} className="text-marian" /> : <VolumeX size={18} />}
          </button>
          <audio
            ref={audioRef}
            src="/audio-ave-maria.ogg"
            loop
            preload="none"
            aria-hidden="true"
          />
        </div>

        {/* progress */}
        <div className="relative h-1.5 bg-white/40 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-marian-deep via-marian-light to-gold transition-all duration-500"
            style={{ width: `${progress}%` }}
            aria-hidden="true"
          />
        </div>
        <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-8 text-center">
          Step {step + 1} of {steps.length} — {progress}%
        </p>

        <article
          className={cn(
            "relative rounded-3xl p-10 lg:p-14 min-h-[360px] flex flex-col justify-center overflow-hidden",
            current.highlight
              ? "glass-card border-2 border-marian-light/40 shadow-glow"
              : "glass-card"
          )}
          aria-live="polite"
        >
          {current.highlight && (
            <div
              aria-hidden="true"
              className={`absolute -top-24 -right-24 w-72 h-72 ${meta.glow} rounded-full blur-3xl`}
            />
          )}
          <div className="relative">
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold-deep mb-4 font-semibold">
              {current.highlight ? "✦ Mystery" : "Prayer"}
            </p>
            <h2 className="font-serif uppercase font-medium text-3xl lg:text-5xl text-gradient-marian mb-6 tracking-tight leading-[0.95]">
              {current.label}
            </h2>
            <CrossDivider className="my-4 [&>span]:w-12" />
            <p className="font-sans italic font-light text-lg lg:text-xl text-charcoal/85 leading-[1.75] mt-6">
              {current.text}
            </p>
          </div>
        </article>

        {/* nav */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center px-5 py-3 text-xs uppercase tracking-[0.2em] font-semibold rounded-full glass-pill disabled:opacity-30 hover:bg-white/80 transition-colors"
          >
            <ChevronLeft size={14} className="mr-1" />
            Previous
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-charcoal/60 hover:text-marian-deep font-semibold"
            aria-label="Restart"
          >
            <RotateCcw size={12} className="mr-1" />
            Restart
          </button>
          {isLast ? (
            <button
              onClick={() => {
                setSet(null);
                setStep(0);
              }}
              className="inline-flex items-center gap-1.5 px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold rounded-full bg-gradient-to-r from-marian-deep to-marian-light text-white shadow-glass hover:shadow-glass-lg transition-all"
            >
              <Sparkles size={14} />
              Amen
            </button>
          ) : (
            <button
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              className="inline-flex items-center px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold rounded-full bg-gradient-to-r from-marian-deep to-marian-light text-white shadow-glass hover:shadow-glass-lg transition-all"
            >
              Next
              <ChevronRight size={14} className="ml-1" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
