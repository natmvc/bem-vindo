import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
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
        <div className="directory-actions">
          <a className="directory-main-cta directory-main-cta-primary" href="#unidades">Ver endereços e horários <ArrowDown size={16} /></a>
          <Link className="directory-main-cta" href="/sala-de-oracao">Ver horários da Sala de Oração <ArrowDown size={16} /></Link>
        </div>
      </section>

      <ChurchDirectory />

      <footer className="directory-footer">
        <p>Os horários podem ser atualizados. Consulte a unidade antes de sua visita.</p>
        <Link href="/">Igreja Mananciais · Há um lugar para você</Link>
      </footer>
    </main>
  );
}
