"use client";

import { useState } from "react";
import { ArrowUpRight, Clock3, MapPin, Search, X } from "lucide-react";
import { churches } from "../config/churches";

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export default function ChurchDirectory() {
  const [query, setQuery] = useState("");
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const results = churches.filter(church => {
    const location = normalize(`${church.name} ${church.address}`);
    return terms.every(term => location.includes(term));
  });

  return (
    <section className="church-listing" id="unidades" aria-label="Endereços e programações das igrejas">
      <div className="church-search">
        <label htmlFor="church-query">Pesquisar igreja</label>
        <div className="church-search-field">
          <Search size={20} aria-hidden="true" />
          <input id="church-query" type="search" placeholder="Busque por igreja, bairro ou cidade" value={query} onChange={event => setQuery(event.target.value)} />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Limpar pesquisa"><X size={18} /></button>}
        </div>
        <p role="status">{results.length} {results.length === 1 ? "igreja encontrada" : "igrejas encontradas"}</p>
      </div>
      {results.length === 0 ? <p className="church-empty">Nenhuma igreja encontrada. Tente outro nome, bairro ou cidade.</p> : (
        <div className="church-directory">
          {results.map(church => (
            <article className={`church-card${"featured" in church && church.featured ? " featured" : ""}`} key={church.name}>
              <div className="church-card-heading">
                <span className="church-pin"><MapPin size={17} /></span>
                <div><p className="eyebrow">Igreja Mananciais</p><h2>{church.name}</h2></div>
              </div>
              <p className="church-address">{church.address}</p>
              <div className="church-schedule">
                <p><Clock3 size={16} /> Programações</p>
                <ul>{church.schedule.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
              <a className="church-map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.address)}`} target="_blank" rel="noreferrer">Abrir no mapa <ArrowUpRight size={16} /></a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
