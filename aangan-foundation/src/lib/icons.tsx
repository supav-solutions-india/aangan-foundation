const paths: Record<string, string> = {
  heart: 'M20.8 8.6c0 4.2-8.8 9.4-8.8 9.4S3.2 12.8 3.2 8.6a4.5 4.5 0 0 1 8.8-1.1 4.5 4.5 0 0 1 8.8 1.1Z',
  arrow: 'M4.5 12h14m-5-5 5 5-5 5',
  diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'm6 9 6 6 6-6',
  people: 'M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m19 0v-2a4 4 0 0 0-3-3.9M16 4a4 4 0 0 1 0 8M13.5 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  book: 'M12 6v15M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v14h-4a6 6 0 0 0-5 3 6 6 0 0 0-5-3H3Z',
  health: 'M20.8 8.6c0 4.2-8.8 9.4-8.8 9.4S3.2 12.8 3.2 8.6a4.5 4.5 0 0 1 8.8-1.1 4.5 4.5 0 0 1 8.8 1.1ZM9 11h6m-3-3v6',
  leaf: 'M20 4c-2.5 1-6 .4-9 1.7C7 7.4 5.2 11.5 7.5 15c2.4 3.6 7 3.4 9.7.1 2.2-2.7 2.8-7 2.8-11.1ZM4 20l10-10',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm6 6 12 12M18 6 6 18',
  check: 'm5 12 4 4L19 6',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  calendar: 'M4 6h16v14H4zm0 5h16M8 4v4m8-4v4',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  search: 'M15.5 15.5 21 21M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  plus: 'M12 5v14M5 12h14',
}

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name] || paths.leaf} /></svg>
}

export { paths }
