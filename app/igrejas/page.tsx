import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { churches } from "../config/churches";
import ChurchDirectory from "./ChurchDirectory";

export const metadata: Metadata = {
  title: "Nossas Igrejas | Igreja Mananciais",
  description: "Encontre uma Igreja Mananciais, confira os endereços e horários de cultos e programações.",
};

export default function ChurchesPage() {
  return (
    <main className="directory-page">
      <header className="directory-header">
        <Link href="/" className="directory-brand" aria-label="Igreja Mananciais — início">
          <span className="brand-mark"><Image src="/images/logo-m-branca.png" alt="" width={24} height={24} /></span>
          <span>MANANCIAIS</span>
        </Link>
        <Link href="/" className="directory-back"><ArrowLeft size={16} /> Voltar ao site</Link>
      </header>

      <section className="directory-intro">
        <p className="eyebrow">Há um lugar para você</p>
        <h1>Nossas <em>igrejas.</em></h1>
        <p>Escolha uma de nossas igrejas para ver o endereço e as programações. Será um prazer receber você.</p>
        <a className="directory-main-cta" href="#unidades">Ver endereços e horários <ArrowDown size={16} /></a>
      </section>

      <section className="directory-intro" id="sala-de-oracao">
        <p className="eyebrow">Programações</p>
        <h2>Sala de <em>oração.</em></h2>
        <p>Confira os horários informados por cada igreja. Consulte a unidade antes de visitar.</p>
        <div className="church-schedule">
          <ul>{churches.flatMap(church => church.schedule.filter(item => /sala de oração/i.test(item)).map(item => <li key={church.name}><strong>{church.name}</strong> · {item}</li>))}</ul>
        </div>
        <a className="directory-main-cta" href="#unidades">Ver todas as igrejas <ArrowDown size={16} /></a>
      </section>

      <ChurchDirectory />

      <footer className="directory-footer">
        <p>Os horários podem ser atualizados. Consulte a unidade antes de sua visita.</p>
        <Link href="/">Igreja Mananciais · Há um lugar para você</Link>
      </footer>
    </main>
  );
}
