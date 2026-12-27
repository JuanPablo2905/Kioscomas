// Franja de fiestas de la web pública de Kiosco+.
// Se muestra sola del 20/12 al 6/1: hasta el 30/12 dice "Felices fiestas", desde el 31/12 "Feliz <año>".
// Fuera de esas fechas no muestra nada, así que no hace falta sacarla a mano.
import React, { useState } from "react";
import "./fiestas.css";

export function temporadaFiestas(hoy = new Date()) {
  const m = hoy.getMonth() + 1;
  const d = hoy.getDate();
  if (m === 12 && d >= 20 && d <= 30) return "navidad";
  if ((m === 12 && d === 31) || (m === 1 && d <= 6)) return "anionuevo";
  return null;
}

export function FiestasBanner({ demoUrl = "#" }) {
  const [cerrado, setCerrado] = useState(() => {
    try { return sessionStorage.getItem("kp-fiestas-cerrado") === "1"; } catch { return false; }
  });
  const hoy = new Date();
  const temporada = temporadaFiestas(hoy);
  if (!temporada || cerrado) return null;
  const anio = hoy.getMonth() === 11 ? hoy.getFullYear() + 1 : hoy.getFullYear();
  const titulo = temporada === "navidad" ? "¡Felices fiestas!" : `¡Feliz ${anio}!`;
  const texto = temporada === "navidad"
    ? "Que el año que viene arranque con tu kiosco ordenado."
    : `Empezá el ${anio} con el stock, la caja y el fiado en un solo lugar.`;
  const cerrar = () => {
    setCerrado(true);
    try { sessionStorage.setItem("kp-fiestas-cerrado", "1"); } catch { /* sin almacenamiento */ }
  };
  return (
    <div className={`kp-fiestas kp-fiestas--${temporada}`} role="region" aria-label="Saludo de fiestas">
      <div className="kp-fiestas__luces" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => <span key={i} style={{ "--i": i }} />)}
      </div>
      <div className="kp-fiestas__contenido">
        <b className="kp-fiestas__titulo">{titulo}</b>
        <span className="kp-fiestas__texto">{texto}</span>
        <a className="kp-fiestas__cta" href={demoUrl}>Probar demo</a>
      </div>
      <button type="button" className="kp-fiestas__cerrar" onClick={cerrar} aria-label="Cerrar saludo">×</button>
    </div>
  );
}
