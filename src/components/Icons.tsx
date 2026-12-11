// Icons from the search enhancements prototype (Material Symbols paths, TA chevron, AI sparkle) plus a few simple strokes.
type P = { className?: string };

export const Spark = ({ className = "spark" }: P) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
    <path fill="url(#spark)" d="M7 1.5l1.3 3.7L12 6.5 8.3 7.8 7 11.5 5.7 7.8 2 6.5l3.7-1.3L7 1.5zm5.5 7l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
  </svg>
);

export const Chevron = ({ className }: P) => (
  <svg className={className} viewBox="0 -960 960 960" aria-hidden="true">
    <path fill="currentColor" d="M480-372.920q-7.23 0-13.460-2.310t-11.850-7.920L274.920-562.920q-8.300-8.310-8.500-20.890-.190-12.570 8.500-21.270 8.700-8.690 21.080-8.690t21.080 8.690L480-442.150l162.920-162.930q8.310-8.300 20.890-8.500 12.570-.190 21.270 8.500 8.690 8.700 8.690 21.080t-8.690 21.080L505.310-383.150q-5.620 5.610-11.850 7.920T480-372.920" />
  </svg>
);

export const ChevronRight = ({ className = "chev" }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.75" d="M9 5l7 7-7 7" /></svg>
);

export const Send = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 2l5 5-1.06 1.06L8.75 4.87V14h-1.5V4.87L4.06 8.06 3 7l5-5z" /></svg>
);

export const Mic = () => (
  <svg viewBox="0 -960 960 960" aria-hidden="true"><path fill="currentColor" d="M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm0-240Zm-40 520v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Zm40-360q17 0 28.5-11.5T520-520v-240q0-17-11.5-28.5T480-800q-17 0-28.5 11.5T440-760v240q0 17 11.5 28.5T480-480Z" /></svg>
);

export const Check = ({ className }: P) => (
  <svg className={className} viewBox="0 -960 960 960" aria-hidden="true"><path fill="currentColor" d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
);

const stroke = (d: string) => ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export const Swap = stroke("M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7");
export const Trash = stroke("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3");
export const Plus = stroke("M12 5v14M5 12h14");
export const Phone = stroke("M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2");
export const Video = stroke("M3 7h12v10H3zM15 10l6-3v10l-6-3");
export const ChatIcon = stroke("M4 5h16v11H8l-4 4z");
export const Store = stroke("M4 10v10h16V10M3 10l2-6h14l2 6M3 10h18M10 20v-5h4v5");
export const Calendar = stroke("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4");
export const Train = stroke("M7 3h10a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM5 11h14M8 21l2-3M16 21l-2-3M9 14.5h.01M15 14.5h.01");
export const Plane = stroke("M3 13l7-1 4-7h2l-2 7 5-1 2-2h1l-1 4 1 4h-1l-2-2-5-1 2 7h-2l-4-7-7-1z");
export const Car = stroke("M5 16v3M19 16v3M3 16h18v-4l-2-5H5l-2 5zM7 13h.01M17 13h.01");
export const Info = stroke("M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z");
export const Clock = stroke("M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z");
export const Pin = stroke("M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z");
export const Close = ({ className }: P) => <img className={className} src="assets/close-icon.svg" alt="" />;
export const Bookmark = stroke("M6 3h12v18l-6-4-6 4z");
export const BookmarkFilled = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M6 3h12v18l-6-4-6 4z" /></svg>
);
export const Share = stroke("M12 3v12M7 8l5-5 5 5M5 13v7h14v-7");
export const Mail = stroke("M3 6h18v12H3zM3 7l9 6 9-6");
export const LinkIcon = stroke("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1");
