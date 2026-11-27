import Motion from "@/components/Motion";
import Reveal from "@/components/Reveal";

// เปลี่ยนข้อมูลตรงนี้: ใส่ไฟล์ภาพที่ public/works แล้วระบุ src เช่น "/works/01.jpg"
const works = [
  { title: "ชื่อผลงาน 1", tag: "แบรนด์ดิ้ง", src: "" },
  { title: "ชื่อผลงาน 2", tag: "เว็บไซต์", src: "" },
  { title: "ชื่อผลงาน 3", tag: "ภาพประกอบ", src: "" },
  { title: "ชื่อผลงาน 4", tag: "แพ็กเกจจิ้ง", src: "" },
  { title: "ชื่อผลงาน 5", tag: "โปสเตอร์", src: "" },
];

export default function Home() {
  return (
    <Motion>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav className="flex items-center gap-1 rounded-pill bg-paper/90 p-1.5 shadow-[0_8px_30px_-12px_rgba(15,81,50,.35)] ring-1 ring-forest/10 backdrop-blur">
          <a href="#works" className="rounded-pill px-4 py-2 text-sm font-medium hover:bg-mint">ผลงาน</a>
          <a href="#about" className="rounded-pill px-4 py-2 text-sm font-medium hover:bg-mint">เกี่ยวกับฉัน</a>
          <a href="#contact" className="rounded-pill bg-forest px-4 py-2 text-sm font-medium text-paper hover:bg-ink">ติดต่อ</a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-6 md:px-16">
          <div aria-hidden className="hero-blob absolute -right-10 top-24 h-64 w-64 rounded-[60%_40%_55%_45%] bg-lime md:h-96 md:w-96" />
          <div aria-hidden className="hero-blob absolute bottom-16 right-1/4 h-40 w-40 rounded-pill bg-leaf md:h-56 md:w-56" />
          <div aria-hidden className="hero-blob absolute -left-16 bottom-0 h-56 w-56 rounded-[45%_55%_40%_60%] bg-mint md:h-80 md:w-80" />

          <div className="relative z-10 max-w-4xl">
            <h1 className="font-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold leading-[0.95] tracking-tight text-forest">
              <span className="block overflow-hidden pb-2"><span className="hero-line block">สวัสดี ฉันคือ</span></span>
              <span className="block overflow-hidden pb-2"><span className="hero-line block">ชื่อของคุณ</span></span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed">
              นักออกแบบที่ชอบทำของให้ดูเป็นมิตร อ่านง่าย และมีรอยยิ้มซ่อนอยู่ในรายละเอียด
            </p>
            <a href="#works" className="mt-8 inline-block rounded-pill bg-forest px-7 py-3.5 font-medium text-paper transition hover:bg-ink">
              ดูผลงานทั้งหมด
            </a>
          </div>
        </section>

        {/* WORKS: pin + horizontal scroll (md ขึ้นไป) / เลื่อนปัดข้างบนมือถือ */}
        <section id="works" className="overflow-hidden bg-mint md:h-screen md:py-0">
          <div className="flex h-full flex-col justify-center py-16 md:py-0">
            <h2 className="px-6 font-display text-4xl font-bold text-forest md:px-16 md:text-6xl">ผลงานที่ภูมิใจ</h2>
            <div id="works-track" className="mt-10 flex w-max gap-6 overflow-x-auto px-6 pb-4 snap-x md:overflow-visible md:px-16">
              {works.map((w, i) => (
                <article key={i} className="w-[78vw] shrink-0 snap-center md:w-[34vw]">
                  <div className={`slot aspect-[4/5] ${i % 2 ? "rounded-[3.5rem_1.5rem_3.5rem_1.5rem]" : "rounded-[1.5rem_3.5rem_1.5rem_3.5rem]"} bg-paper`}>
                    {w.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={w.src} alt={w.title} className="work-img" />
                    ) : (
                      <div className="work-img flex h-full items-center justify-center text-sm text-forest/60">วางภาพผลงานที่นี่</div>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-forest">{w.title}</h3>
                  <p className="text-sm text-ink/70">{w.tag}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="px-4 py-24 md:px-10">
          <div id="about-panel" className="mx-auto grid max-w-6xl gap-10 bg-forest p-8 text-paper md:grid-cols-[1fr_1.2fr] md:p-16">
            <div className="slot aspect-square rounded-[40%_60%_50%_50%] bg-leaf/30">
              <div className="flex h-full items-center justify-center text-sm text-paper/70">ภาพของคุณ</div>
            </div>
            <div className="self-center">
              <Reveal><h2 className="font-display text-4xl font-bold md:text-5xl">เล่าเรื่องฉันสั้น ๆ</h2></Reveal>
              <Reveal delay={120}>
                <p className="mt-5 max-w-prose leading-relaxed text-paper/85">
                  เขียนแนะนำตัวที่นี่ บอกว่าคุณทำงานด้านไหน ใช้เครื่องมืออะไร และชอบทำงานแบบไหน 2–3 ประโยคก็พอ
                </p>
              </Reveal>
              <Reveal delay={240}>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {["ดีไซน์", "ภาพประกอบ", "เว็บ"].map((t) => (
                    <li key={t} className="rounded-pill bg-lime px-4 py-1.5 text-sm font-medium text-ink">{t}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-6 pb-24 pt-8 text-center md:px-16">
          <Reveal>
            <h2 className="font-display text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-none text-forest">มาทำงานด้วยกันไหม</h2>
          </Reveal>
          <Reveal delay={120}>
            <a href="mailto:hello@example.com" className="mt-8 inline-block rounded-pill bg-lime px-8 py-4 text-lg font-medium text-ink transition hover:bg-leaf hover:text-paper">
              hello@example.com
            </a>
          </Reveal>
        </section>
      </main>
    </Motion>
  );
}
