"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { legal, textoLegal, waLink } from "@/lib/club";

/**
 * Boletín sin servidor: al enviar abre WhatsApp con un mensaje de suscripción.
 * Si el club usa luego un servicio de correo (Mailchimp, Brevo…), basta con cambiar onSubmit.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <form
      className="newsletter"
      onSubmit={(e) => {
        e.preventDefault();
        if (!ok) return;
        window.open(waLink(`Hola, quiero suscribirme al boletín del club con el correo ${email}`), "_blank", "noopener");
        setSent(true);
      }}
    >
      <h3 className="newsletter__title">Boletín</h3>
      <p className="newsletter__text">
        Súmate a la hinchada guerrera y entérate primero de los partidos, resultados y noticias del barrio.
      </p>
      <label className="newsletter__field">
        <span className="sr-only">Correo electrónico</span>
        <input
          type="email"
          required
          placeholder="Tu correo electrónico *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="btn-circle" aria-label="Suscribirme" disabled={!ok}>
          <ArrowRight />
        </button>
      </label>
      <label className="newsletter__check">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>
          {textoLegal(legal.consentimientoBoletin)}{" "}
          <Link href="/privacidad">política de privacidad</Link>.
        </span>
      </label>
      <p className="newsletter__nota">{legal.avisoBoletin}</p>
      {sent && <p className="newsletter__ok">¡Gracias! Termina la suscripción en WhatsApp.</p>}
    </form>
  );
}
