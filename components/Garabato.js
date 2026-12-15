// Garabatos dibujados a mano en SVG: chispas, asteriscos, flores y trazos.
// Son decoración pura (aria-hidden): no aportan información.
const FORMAS = {
  chispa: {
    caja: "0 0 24 24",
    trazo: <path d="M12 2c.7 5 2.4 7.6 10 10-7.6 2.4-9.3 5-10 10-.7-5-2.4-7.6-10-10 7.6-2.4 9.3-5 10-10z" />,
  },
  asterisco: {
    caja: "0 0 24 24",
    trazo: <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" />,
  },
  flor: {
    caja: "0 0 40 40",
    trazo: (
      <>
        <path d="M20 17c-4-9 6-13 6-6 0 3-3 5-6 6zM23 20c9-4 13 6 6 6-3 0-5-3-6-6zM20 23c4 9-6 13-6 6 0-3 3-5 6-6zM17 20c-9 4-13-6-6-6 3 0 5 3 6 6z" />
        <circle cx="20" cy="20" r="2.6" />
      </>
    ),
  },
  estrella: {
    caja: "0 0 40 40",
    trazo: <path d="M20 4l4.2 10.6L35 15.4l-8.4 7.2 2.9 11.2L20 27.6l-9.5 6.2 2.9-11.2L5 15.4l10.8-.8z" />,
  },
  ondas: {
    caja: "0 0 120 16",
    trazo: <path d="M2 9c8-8 14 8 22 0s14 8 22 0 14 8 22 0 14 8 22 0 14 8 22 0" />,
  },
  circulo: {
    caja: "0 0 220 90",
    trazo: <path d="M168 14C120-2 32 6 12 36c-18 28 48 48 112 44s92-24 86-46C204 12 150 2 96 8" />,
  },
  flecha: {
    caja: "0 0 80 60",
    trazo: <path d="M4 10c20 2 46 10 58 40M50 44l12 8 4-14" />,
  },
};

export default function Garabato({ forma, className = "", grosor = 1.8 }) {
  const { caja, trazo } = FORMAS[forma];
  return (
    <svg
      className={`garabato garabato--${forma} ${className}`}
      viewBox={caja}
      fill="none"
      stroke="currentColor"
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {trazo}
    </svg>
  );
}
