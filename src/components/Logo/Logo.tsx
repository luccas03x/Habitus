/** Logo do Habitus: um anel em pedaços coloridos, como o anel do dia, com um check no meio. */
export function Logo({ tamanho = 40 }: Readonly<{ tamanho?: number }>) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#1d5b4f" />
      <g fill="none" strokeWidth="4.4" strokeLinecap="round">
        <path d="M24 10.5a13.5 13.5 0 0 1 12.9 9.5" stroke="#00b894" />
        <path d="M37.2 28.2A13.5 13.5 0 0 1 28 36.9" stroke="#f2a600" />
        <path d="M19.8 36.8A13.5 13.5 0 0 1 10.8 27" stroke="#ee7fac" />
        <path d="M11.1 19.6A13.5 13.5 0 0 1 16.5 12.8" stroke="#338ced" />
      </g>
      <path
        d="m18.5 24.2 3.8 3.8 7.4-7.6"
        fill="none"
        stroke="#fff"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
