import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { churches } from "../config/churches";

export const metadata: Metadata = {
  title: "Sala de Oração | Igreja Mananciais",
  description: "Confira os horários da Sala de Oração nas igrejas Mananciais.",
};

export default function PrayerRoomPage() {
  return (
    <main className="directory-page">
      <header className="directory-header">
        <Link href="/" className="directory-brand" aria-label="Igreja Mananciais — início">
          <span className="brand-mark"><Image src="/images/logo-m-branca.png" alt="" width={24} height={24} /></span>
          <span>MANANCIAIS</span>
        </Link>
        <Link href="/igrejas" className="directory-back"><ArrowLeft size={16} /> Nossas igrejas</Link>
      </header>
      <section className="directory-intro">
        <p className="eyebrow">Programações</p>
        <h1>Sala de <em>oração.</em></h1>
        <p>Confira os horários da Sala de Oração em cada igreja. Consulte a unidade antes de visitar.</p>
      </section>
      <section className="church-directory" aria-label="Horários da Sala de Oração">
        {churches.flatMap(church => church.schedule.filter(item => /sala de oração/i.test(item)).map(item => (
          <article className="church-card prayer-card" key={church.name}>
            <p className="eyebrow">Igreja Mananciais</p>
            <h2>{church.name}</h2>
            <p className="church-address">{church.address}</p>
            <div className="church-schedule"><p><Clock3 size={16} /> Horários</p><span>{item.replace(/^sala de oração:\s*/i, "")}</span></div>
          </article>
        )))}
      </section>
    </main>
  );
}
