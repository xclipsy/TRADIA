"use client";

import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  type CSSProperties,
} from "react";
import { animate, useMotionValue } from "framer-motion";

export type IconSvgElement = readonly (readonly [string, Record<string, string | number>])[];

export const Tick02Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M5 14L8.5 17.5L19 6.5",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const SparklesIcon: IconSvgElement = [
  [
    "path",
    {
      d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z",
      stroke: "currentColor",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z",
      stroke: "currentColor",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const PlusSignIcon: IconSvgElement = [
  [
    "path",
    {
      d: "M12 4V20M20 12H4",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const Mic01Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M7 6.5C7 4.01472 9.01472 2 11.5 2C13.9853 2 16 4.01472 16 6.5V11.5C16 13.9853 13.9853 16 11.5 16C9.01472 16 7 13.9853 7 11.5V6.5Z",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M11.5 19H11.0828C7.57267 19 4.57706 16.4623 4 13M11.5 19H11.9172C15.4273 19 18.4229 16.4623 19 13M11.5 19V22",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const Mail01Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M2 6L8.91302 9.91697C11.4616 11.361 12.5384 11.361 15.087 9.91697L22 6",
      stroke: "currentColor",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M2.01577 13.4756C2.08114 16.5412 2.11383 18.0739 3.24496 19.2094C4.37608 20.3448 5.95033 20.3843 9.09883 20.4634C11.0393 20.5122 12.9607 20.5122 14.9012 20.4634C18.0497 20.3843 19.6239 20.3448 20.7551 19.2094C21.8862 18.0739 21.9189 16.5412 21.9842 13.4756C22.0053 12.4899 22.0053 11.5101 21.9842 10.5244C21.9189 7.45886 21.8862 5.92609 20.7551 4.79066C19.6239 3.65523 18.0497 3.61568 14.9012 3.53657C12.9607 3.48781 11.0393 3.48781 9.09882 3.53656C5.95033 3.61566 4.37608 3.65521 3.24495 4.79065C2.11382 5.92608 2.08114 7.45885 2.01576 10.5244C1.99474 11.5101 1.99475 12.4899 2.01577 13.4756Z",
      stroke: "currentColor",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const HelpCircleIcon: IconSvgElement = [
  [
    "circle",
    {
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M9.5 9.5C9.5 8.11929 10.6193 7 12 7C13.3807 7 14.5 8.11929 14.5 9.5C14.5 10.3569 14.0689 11.1131 13.4117 11.5636C12.7283 12.0319 12 12.6716 12 13.5",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M12.125 16.75H12M12.25 16.75C12.25 16.8881 12.1381 17 12 17C11.8619 17 11.75 16.8881 11.75 16.75C11.75 16.6119 11.8619 16.5 12 16.5C12.1381 16.5 12.25 16.6119 12.25 16.75Z",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const Globe02Icon: IconSvgElement = [
  [
    "circle",
    { cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "1.5" },
  ],
  [
    "path",
    {
      d: "M8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2C12 2 8 6 8 12Z",
      stroke: "currentColor",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M21 15H3",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M21 9H3",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const File02Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M8 17H16",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M8 13H12",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const ChartLineData01Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M21 21H10C6.70017 21 5.05025 21 4.02513 19.9749C3 18.9497 3 17.2998 3 14V3",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M5 20C5.43938 16.8438 7.67642 8.7643 10.4282 8.7643C12.3301 8.7643 12.8226 12.6353 14.6864 12.6353C17.8931 12.6353 17.4282 4 21 4",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const Cancel01Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M18 6L6.00081 17.9992M17.9992 18L6 6.00085",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const Calendar03Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M16 2V6M8 2V6",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M3 10H21",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      d: "M12.1258 14H12.0008M12.1258 18H12.0008M7.625 14H7.5M7.625 18H7.5M16.625 14H16.5M12.2508 14C12.2508 14.1381 12.1389 14.25 12.0008 14.25C11.8628 14.25 11.7508 14.1381 11.7508 14C11.7508 13.8619 11.8628 13.75 12.0008 13.75C12.1389 13.75 12.2508 13.8619 12.2508 14ZM12.2508 18C12.2508 18.1381 12.1389 18.25 12.0008 18.25C11.8628 18.25 11.7508 18.1381 11.7508 18C11.7508 17.8619 11.8628 17.75 12.0008 17.75C12.1389 17.75 12.2508 17.8619 12.2508 18ZM7.75 14C7.75 14.1381 7.63807 14.25 7.5 14.25C7.36193 14.25 7.25 14.1381 7.25 14C7.25 13.8619 7.36193 13.75 7.5 13.75C7.63807 13.75 7.75 13.8619 7.75 14ZM7.75 18C7.75 18.1381 7.63807 18.25 7.5 18.25C7.36193 18.25 7.25 18.1381 7.25 18C7.25 17.8619 7.36193 17.75 7.5 17.75C7.63807 17.75 7.75 17.8619 7.75 18ZM16.75 14C16.75 14.1381 16.6381 14.25 16.5 14.25C16.3619 14.25 16.25 14.1381 16.25 14C16.25 13.8619 16.3619 13.75 16.5 13.75C16.6381 13.75 16.75 13.8619 16.75 14Z",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const Attachment01Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M5.82338 12L4.27922 10.4558C2.57359 8.75022 2.57359 5.98485 4.27922 4.27922C5.98485 2.57359 8.75022 2.57359 10.4558 4.27922L19.7208 13.5442C21.4264 15.2498 21.4264 18.0152 19.7208 19.7208C18.0152 21.4264 15.2498 21.4264 13.5442 19.7208L10.0698 16.2464C9.00379 15.1804 9.00379 13.4521 10.0698 12.386C11.1358 11.32 12.8642 11.32 13.9302 12.386L15.8604 14.3162",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const ArrowDown01Icon: IconSvgElement = [
  [
    "path",
    {
      d: "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
];

export const renderIconSvg = (
  shapes: IconSvgElement,
  size: number | string = 16,
  strokeWidth: number = 1.5,
  fill: string = "none"
) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {shapes.map(([tag, attributes], idx) => {
        return React.createElement(tag, { ...attributes, key: idx });
      })}
    </svg>
  );
};

export interface PromptBarSource {
  key: string;
  name: string;
  description?: string;
  icon?: IconSvgElement;
  attach?: boolean;
}

export interface PromptBarCommand {
  key: string;
  name: string;
  description?: string;
}

export interface PromptBarModel {
  key: string;
  name: string;
  tag?: string;
}

export interface PromptBarSendDetail {
  attachments: PromptBarAttachment[];
  model?: PromptBarModel;
  effort?: string;
}

export interface PromptBarAttachment {
  name: string;
  mime_type: string;
  data: string;
}

export interface PromptBarProps {
  placeholder?: string;
  initialDraft?: string;
  sources?: PromptBarSource[];
  commands?: PromptBarCommand[];
  models?: PromptBarModel[];
  defaultModel?: string;
  efforts?: string[];
  defaultEffort?: string;
  onEffortChange?: (effort: string) => void;
  onModelChange?: (model: PromptBarModel) => void;
  busy?: boolean;
  onSend?: (text: string, detail: PromptBarSendDetail) => void;
  onStop?: () => void;
  onAttach?: () => string | string[] | void | Promise<string | string[] | void>;
  onDictate?: () => string | void | Promise<string | void>;
  background?: string;
  color?: string;
  menuBackground?: string;
  sparkColor?: string;
  sparkBoost?: number;
  width?: number;
  radius?: number;
  maxRows?: number;
  morphDuration?: number;
  squash?: number;
  tilt?: number;
  pressScale?: number;
  className?: string;
}

type Row = {
  key: string;
  name: string;
  description?: string;
  tag?: string;
  icon?: IconSvgElement;
  attach?: boolean;
};

type Token = { kind: "at" | "slash"; query: string; start: number };

type Spark = {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  life: number;
  span: number;
};

const ARROW_UP = [12, 4.5, 18.5, 11, 14.25, 11, 14.25, 19.5, 9.75, 19.5, 9.75, 11, 5.5, 11];
const SQUARE = [12, 6, 18, 6, 18, 12, 18, 18, 6, 18, 6, 12, 6, 6];
const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];
const LINE = 22;
const EDGE = 11;

export const DEFAULT_SOURCES: PromptBarSource[] = [
  {
    key: "images",
    name: "Subir imágenes",
    description: "PNG, JPG o WebP · hasta 4",
    icon: Attachment01Icon,
    attach: true,
  },
];

export const DEFAULT_COMMANDS: PromptBarCommand[] = [
  { key: "summarize", name: "/summarize", description: "Digest the thread so far" },
  { key: "compare", name: "/compare", description: "Two options side by side" },
  { key: "draft", name: "/draft", description: "Write a first version" },
  { key: "explain", name: "/explain", description: "A plain-language walkthrough" },
  { key: "tasks", name: "/tasks", description: "Turn this into a to-do list" },
];

export const DEFAULT_MODELS: PromptBarModel[] = [
  { key: "gemini", name: "Gemini", tag: "Google" },
  { key: "openai", name: "OpenAI", tag: "OpenAI" },
  { key: "claude", name: "Claude", tag: "Anthropic" },
];

export const DEFAULT_EFFORTS = ["Low", "Medium", "High", "Extra", "Max"];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const pathAt = (a: number[], b: number[], t: number) => {
  let d = "";
  for (let i = 0; i < a.length; i += 2) {
    d += `${i ? "L" : "M"}${mix(a[i], b[i], t).toFixed(2)} ${mix(a[i + 1], b[i + 1], t).toFixed(2)}`;
  }
  return `${d}Z`;
};

const parseToken = (draftText: string): Token | null => {
  const m = /(^|\s)([@/])([\w-]*)$/.exec(draftText);
  if (!m) return null;
  return {
    kind: m[2] === "@" ? "at" : "slash",
    query: m[3].toLowerCase(),
    start: m.index + m[1].length,
  };
};

export const PromptBar: React.FC<PromptBarProps> = ({
  placeholder = "Ask anything",
  initialDraft = "",
  sources = DEFAULT_SOURCES,
  commands = DEFAULT_COMMANDS,
  models = DEFAULT_MODELS,
  defaultModel = "",
  efforts = DEFAULT_EFFORTS,
  defaultEffort = "",
  onEffortChange,
  onModelChange,
  busy = false,
  onSend,
  onStop,
  onAttach,
  onDictate,
  background = "#0c101c",
  color = "#F5EFE9",
  menuBackground = "#13192b",
  sparkColor = "#4b98ef",
  sparkBoost = 1,
  width = 760,
  radius = 18,
  maxRows = 5,
  morphDuration = 240,
  squash = 0.12,
  tilt = 8,
  pressScale = 0.96,
  className = "",
}) => {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduce(media.matches);
    const timer = window.setTimeout(change, 0);
    media.addEventListener("change", change);
    return () => { window.clearTimeout(timer); media.removeEventListener("change", change); };
  }, []);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const glowRef = useRef<HTMLSpanElement | null>(null);
  const sparkRef = useRef<HTMLCanvasElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const typing = useRef({ energy: 0, strokes: 0 });
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpen = useRef<string | null>(null);
  const dictation = useRef(0);

  const [draft, setDraft] = useState(initialDraft);
  const [attachments, setAttachments] = useState<PromptBarAttachment[]>([]);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [modelKey, setModelKey] = useState(defaultModel || (models[0]?.key ?? ""));
  const [plusOpen, setPlusOpen] = useState(false);
  const [modelOpen, setModelOpen] = useState(false);
  const [effortOpen, setEffortOpen] = useState(false);

  const providedEffortIndex = efforts.indexOf(defaultEffort);
  const initialEffortIndex = providedEffortIndex >= 0 ? providedEffortIndex : Math.max(0, Math.floor((efforts.length - 1) / 2));

  const [effortIndex, setEffortIndex] = useState(initialEffortIndex);
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(0);
  const [listening, setListening] = useState(false);
  const [pressed, setPressed] = useState(false);

  const model = models.find((m) => m.key === modelKey) ?? models[0];
  const token = dismissed ? null : parseToken(draft);
  const open = plusOpen
    ? "at"
    : (token?.kind ?? (modelOpen ? "model" : effortOpen ? "effort" : null));
  const query = plusOpen ? "" : (token?.query ?? "");

  const list: Row[] = (() => {
    if (open === "at") {
      return sources.filter((s) => s.name.toLowerCase().includes(query));
    }
    if (open === "slash") {
      return commands.filter((c) =>
        c.name.replace(/^\//, "").toLowerCase().startsWith(query)
      );
    }
    if (open === "model") {
      return models;
    }
    return [];
  })();

  const cursor = Math.min(active, Math.max(0, list.length - 1));
  const canSend = draft.trim().length > 0 || attachments.length > 0;
  const armed = busy || canSend;
  const level = efforts[effortIndex] ?? "";
  const maxed = efforts.length > 1 && effortIndex === efforts.length - 1;

  const focusInput = useCallback(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const closeMenus = useCallback(() => {
    setPlusOpen(false);
    setModelOpen(false);
    setEffortOpen(false);
  }, [setPlusOpen, setModelOpen, setEffortOpen]);

  // Morphing glyph animation with squash and tilt
  const tMotion = useMotionValue(busy ? 1 : 0);
  const prevBusy = useRef(busy);

  useEffect(() => {
    if (prevBusy.current === busy) return;
    prevBusy.current = busy;
    const controls = animate(
      tMotion,
      busy ? 1 : 0,
      reduce
        ? { duration: 0 }
        : { duration: morphDuration / 1000, ease: EASE_IN_OUT }
    );
    return () => controls.stop();
  }, [busy, reduce, morphDuration, tMotion]);

  useEffect(() => {
    const unsubscribe = tMotion.on("change", (v) => {
      if (pathRef.current) {
        pathRef.current.setAttribute("d", pathAt(ARROW_UP, SQUARE, v));
      }
      if (svgRef.current) {
        const goo = reduce ? 0 : Math.sin(v * Math.PI);
        const sx = 1 - squash * goo;
        const direction = busy ? 1 : -1;
        svgRef.current.style.transform = goo
          ? `rotate(${direction * tilt * goo}deg) scale(${sx}, ${1 / sx})`
          : "";
      }
    });
    return () => unsubscribe();
  }, [tMotion, squash, tilt, reduce, busy]);

  // Glow item position update
  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || !open) return;
    const row = rowRefs.current[cursor];
    if (!row) {
      glow.style.opacity = "0";
      return;
    }
    const fresh = lastOpen.current !== open;
    lastOpen.current = open;
    if (fresh) glow.style.transition = "none";
    glow.style.top = `${row.offsetTop}px`;
    glow.style.height = `${row.offsetHeight}px`;
    glow.style.opacity = "1";
    if (fresh) {
      void glow.offsetHeight;
      glow.style.transition = "";
    }
  }, [open, cursor, list]);

  useEffect(() => {
    if (!open) lastOpen.current = null;
  }, [open]);

  // Close menus on outside click
  useEffect(() => {
    if (!plusOpen && !modelOpen && !effortOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        closeMenus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [plusOpen, modelOpen, effortOpen, closeMenus]);

  // Auto-resize textarea
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "0px";
    const max = LINE * maxRows;
    el.style.height = `${Math.min(el.scrollHeight, max)}px`;
    el.style.overflowY = el.scrollHeight > max ? "auto" : "hidden";
  }, [draft, maxRows]);

  // Canvas Sparks Effect at Top Effort
  useEffect(() => {
    const canvas = sparkRef.current;
    if (!maxed || reduce || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    typing.current.strokes = 0;
    let raf = 0;
    let last = performance.now();
    let w = 0;
    let h = 0;
    let due = 0;
    let speed = 1;
    let pulse = 0;
    const parts: Spark[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (burst: boolean) => {
      parts.push({
        x: Math.random() * w,
        y: burst ? h * (0.2 + Math.random() * 0.8) : h + 3,
        r: 0.9 + Math.random() * 1.1,
        vy: -(7 + Math.random() * 9),
        sway: (Math.random() - 0.5) * 10,
        phase: Math.random() * Math.PI * 2,
        life: burst ? Math.random() * 1.2 : 0,
        span: 2.4 + Math.random() * 2.4,
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const typed = typing.current;
      const gain = sparkBoost;
      typed.energy *= Math.exp(-dt / 0.8);
      pulse *= Math.exp(-dt / 0.16);
      if (typed.strokes > 0) {
        typed.strokes = 0;
        if (gain > 0) pulse = 1;
      }
      const energy = typed.energy * gain;
      speed += (1 + energy * 6 - speed) * (1 - Math.exp(-dt / 0.15));
      due += dt;
      while (due > 0.14) {
        due -= 0.14;
        if (parts.length < 30) spawn(false);
      }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = sparkColor;
      ctx.shadowColor = sparkColor;
      ctx.shadowBlur = 6 + energy * 10 + pulse * 6;
      for (let i = parts.length - 1; i >= 0; i -= 1) {
        const p = parts[i];
        p.life += dt;
        if (p.life > p.span) {
          parts.splice(i, 1);
          continue;
        }
        const k = p.life / p.span;
        const twinkle = 0.7 + 0.3 * Math.sin((now / 160) * (1 + energy) + p.phase);
        p.y += p.vy * dt * speed;
        if (p.y < -4) {
          p.y = h + 3;
          p.x = Math.random() * w;
        }
        const edge = Math.min(1, Math.max(0, p.y / 14), Math.max(0, (h - p.y) / 14));
        ctx.globalAlpha =
          Math.min(1, Math.sin(k * Math.PI) * (0.9 + energy * 0.25) * twinkle) * edge;
        ctx.beginPath();
        ctx.arc(
          p.x + Math.sin((now / 900) * (1 + energy * 0.8) + p.phase) * p.sway,
          p.y,
          p.r * twinkle * (1 + energy * 0.35),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    for (let i = 0; i < 26; i += 1) spawn(true);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      ctx.clearRect(0, 0, w, h);
    };
  }, [maxed, reduce, sparkColor, sparkBoost]);

  const setEffort = (i: number) => {
    const next = Math.max(0, Math.min(efforts.length - 1, i));
    if (next === effortIndex) return;
    setEffortIndex(next);
    onEffortChange?.(efforts[next]);
  };

  const effortFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const k = (e.clientX - rect.left - EDGE) / Math.max(1, rect.width - 2 * EDGE);
    setEffort(Math.round(k * (efforts.length - 1)));
  };

  const onEffortKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowUp"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowDown"
        ? -1
        : 0;
    if (step) {
      e.preventDefault();
      setEffort(effortIndex + step);
    } else if (e.key === "Home") {
      e.preventDefault();
      setEffort(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setEffort(efforts.length - 1);
    } else if (e.key === "Escape") {
      setEffortOpen(false);
      focusInput();
    }
  };

  const stepAt = (i: number) =>
    `calc(${EDGE}px + (100% - ${EDGE * 2}px) * ${i / Math.max(1, efforts.length - 1)})`;
  const fillAt = (i: number) =>
    i === efforts.length - 1 ? "100%" : `calc(${stepAt(i)} + 7px)`;

  const pick = (row: Row) => {
    if (open === "model") {
      setModelKey(row.key);
      const selected = models.find((candidate) => candidate.key === row.key);
      if (selected) onModelChange?.(selected);
      setModelOpen(false);
      focusInput();
      return;
    }
    const head = token ? draft.slice(0, token.start) : draft;
    if (row.attach) {
      setDraft(head);
      if (onAttach) {
        Promise.resolve(onAttach()).catch(() => setFileError("No se pudo abrir el archivo."));
      } else {
        fileInputRef.current?.click();
      }
    } else if (open === "at") {
      setDraft(`${head}@${row.name} `);
    } else {
      setDraft(`${head}${row.name} `);
    }
    setPlusOpen(false);
    setDismissed(false);
    focusInput();
  };

  const send = () => {
    if (!canSend || busy) return;
    onSend?.(draft.trim(), { attachments, model, effort: level });
    setDraft("");
    setAttachments([]);
    setDismissed(false);
    closeMenus();
    focusInput();
  };

  const addImages = async (files: FileList | null) => {
    if (!files) return;
    setFileError("");
    const selected = Array.from(files);
    if (attachments.length + selected.length > 4) {
      setFileError("Puedes adjuntar hasta 4 imágenes.");
      return;
    }
    if (selected.some((file) => !["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024)) {
      setFileError("Usa PNG, JPG o WebP de hasta 5 MB cada una.");
      return;
    }
    const loaded = await Promise.all(selected.map((file) => new Promise<PromptBarAttachment>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ name: file.name, mime_type: file.type, data: String(reader.result).split(",")[1] });
      reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
      reader.readAsDataURL(file);
    })));
    setAttachments((current) => [...current, ...loaded]);
  };

  const toggleListen = () => {
    if (listening) {
      dictation.current += 1;
      setListening(false);
      return;
    }
    const seq = ++dictation.current;
    setListening(true);
    Promise.resolve(onDictate?.()).then(
      (text) => {
        if (seq !== dictation.current) return;
        setListening(false);
        if (text) setDraft((d) => (d.trim() ? `${d.trimEnd()} ${text}` : text));
        focusInput();
      },
      () => {
        if (seq === dictation.current) setListening(false);
      }
    );
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (open && list.length) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setActive((cursor + (e.key === "ArrowDown" ? 1 : list.length - 1)) % list.length);
        return;
      }
      if ((e.key === "Enter" && !e.shiftKey) || e.key === "Tab") {
        e.preventDefault();
        pick(list[cursor]);
        return;
      }
    }
    if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setDismissed(true);
        closeMenus();
      }
      return;
    }
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };

  const down = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || !armed) return;
    setPressed(true);
  };
  const up = () => setPressed(false);

  return (
    <div
      ref={rootRef}
      className={`group relative text-[14px] leading-[22px] w-full max-w-full font-sans select-none ${className}`}
      data-busy={busy ? "" : undefined}
      data-max={maxed ? "" : undefined}
      style={
        {
          "--pb-bg": background,
          "--pb-ink": color,
          "--pb-menu": menuBackground,
          "--pb-w": `${width}px`,
          "--pb-radius": `${radius}px`,
          "--pb-spark": sparkColor,
          "--pb-press": pressScale,
          color: "var(--pb-ink)",
          maxWidth: "min(var(--pb-w), 100%)",
        } as CSSProperties
      }
    >
      <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp" multiple className="sr-only" aria-label="Seleccionar imágenes" onChange={(event) => { void addImages(event.currentTarget.files).catch(() => setFileError("No se pudo leer la imagen.")); event.currentTarget.value = ""; }} />
      {/* Popovers: Sources (@ / +), Commands (/), Model Picker, Effort Slider */}
      {open && (
        <div
          className={`absolute inset-x-0 bottom-[calc(100%+8px)] z-30 origin-bottom rounded-2xl p-1 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.5),0_1px_2px_rgba(0,0,0,0.12)] border border-white/10 animate-[prompt-bar-pop_180ms_cubic-bezier(0.23,1,0.32,1)_both] [background:var(--pb-menu)] ${
            open === "model"
              ? "right-auto w-[210px] origin-bottom-left"
              : open === "effort"
              ? "right-auto w-[258px] origin-bottom-left px-3.5 pt-3 pb-3.5"
              : ""
          }`}
          role={open === "effort" ? "dialog" : "listbox"}
          aria-label={
            open === "at"
              ? "Sources"
              : open === "slash"
              ? "Commands"
              : open === "model"
              ? "Models"
              : "Effort"
          }
        >
          {open === "effort" ? (
            <div>
              <div className="flex items-center gap-2 text-[13px] leading-[18px]">
                <span className="text-slate-400">Effort</span>
                <span className="font-semibold text-white">{level}</span>
                <span
                  className="ml-auto inline-flex text-slate-400"
                  title="Higher effort thinks longer before answering"
                >
                  {renderIconSvg(HelpCircleIcon, 14, 1.8, "none")}
                </span>
              </div>
              <div className="mt-2.5 flex justify-between text-[11px] leading-4 text-slate-400 font-mono">
                <span>Faster</span>
                <span>Smarter</span>
              </div>
              <div
                className="relative mt-2 h-[22px] cursor-pointer touch-none rounded-[11px] outline-none select-none bg-white/[0.08]"
                role="slider"
                tabIndex={0}
                aria-label="Effort"
                aria-valuemin={0}
                aria-valuemax={efforts.length - 1}
                aria-valuenow={effortIndex}
                aria-valuetext={level}
                style={
                  {
                    "--pb-effort-x": stepAt(effortIndex),
                    "--pb-effort-fill": fillAt(effortIndex),
                  } as CSSProperties
                }
                onPointerDown={(e) => {
                  if (e.button !== 0) return;
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {}
                  e.currentTarget.focus({ preventScroll: true });
                  effortFromPointer(e);
                }}
                onPointerMove={(e) => {
                  if (e.buttons & 1) effortFromPointer(e);
                }}
                onKeyDown={onEffortKey}
              >
                <span
                  className="absolute inset-y-0 left-0 rounded-[11px] [width:var(--pb-effort-fill)] bg-white/20 transition-[width,background-color] duration-200 group-data-[max]:bg-blue-500/40"
                />
                {efforts.map((_, i) => (
                  <i
                    key={i}
                    className="absolute top-1/2 -mt-0.5 -ml-0.5 h-1 w-1 rounded-full bg-white/40"
                    style={{ left: stepAt(i) }}
                  />
                ))}
                <span
                  className="absolute -top-[3px] -ml-[7px] h-7 w-3.5 rounded-[7px] shadow-[0_2px_8px_rgba(0,0,0,0.4)] [left:var(--pb-effort-x)] bg-white transition-[left,background-color] duration-200 group-data-[max]:bg-blue-400"
                />
              </div>
            </div>
          ) : (
            <>
              <span
                ref={glowRef}
                className="pointer-events-none absolute inset-x-1 rounded-lg opacity-0 bg-white/[0.08] transition-[top,height,opacity] duration-200"
                aria-hidden="true"
              />
              <div className="max-h-60 overflow-y-auto">
                {list.map((row, i) => (
                  <button
                    key={row.key}
                    ref={(el) => {
                      rowRefs.current[i] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={i === cursor}
                    className="relative z-[1] flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg border-0 bg-transparent px-2.5 text-left text-inherit outline-none hover:bg-white/5 transition-colors"
                    onMouseDown={(e) => e.preventDefault()}
                    onPointerEnter={() => setActive(i)}
                    onClick={() => pick(row)}
                  >
                    {open === "at" && (
                      <span className="inline-flex w-5 flex-none justify-center text-slate-400">
                        {row.icon && renderIconSvg(row.icon, 15, 1.8)}
                      </span>
                    )}
                    <span className="flex-none text-[13px] font-medium text-white">
                      {row.name}
                    </span>
                    {row.description && (
                      <span className="min-w-0 flex-auto truncate text-[12px] text-slate-400">
                        {row.description}
                      </span>
                    )}
                    {open === "model" && (
                      <>
                        <span className="ml-auto flex-none text-[11px] font-mono text-slate-400">
                          {row.tag}
                        </span>
                        <span
                          className={`inline-flex w-4 flex-none justify-center text-blue-400 ${
                            row.key === model?.key ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          {renderIconSvg(Tick02Icon, 13, 2.5, "none")}
                        </span>
                      </>
                    )}
                  </button>
                ))}
                {list.length === 0 && (
                  <div className="flex h-9 items-center px-3 text-[12px] text-slate-400">
                    No matches for &ldquo;{query}&rdquo;
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Main Bar Surface with Radial Glow and Canvas Sparks */}
      <div
        className="relative isolate flex cursor-text flex-col gap-2 p-3.5 [background:var(--pb-bg)] [border-radius:var(--pb-radius)] border border-white/10 shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:border-white/20 focus-within:border-blue-500/80 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:opacity-0 before:content-[''] before:[background:radial-gradient(140%_120%_at_0%_100%,rgba(75,152,239,0.22),transparent_62%)] before:transition-opacity before:duration-500 group-data-[max]:before:opacity-100"
        role="presentation"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget || e.target === inputRef.current) {
            closeMenus();
          }
        }}
        onClick={focusInput}
      >
        <canvas
          ref={sparkRef}
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full rounded-[inherit]"
          aria-hidden="true"
        />

        {/* Attachment Chips */}
        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {attachments.map((file, i) => (
              <span
                key={i}
                className="inline-flex h-[26px] items-center gap-1.5 rounded-lg pr-1.5 pl-2 text-[12px] animate-[prompt-bar-pop_200ms_cubic-bezier(0.23,1,0.32,1)_both] bg-white/[0.08] text-slate-200 border border-white/10"
              >
                {renderIconSvg(File02Icon, 12, 2, "none")}
                <span className="max-w-[144px] truncate">{file.name}</span>
                <button
                  type="button"
                  className="inline-grid h-[18px] w-[18px] cursor-pointer place-items-center rounded-[5px] border-0 bg-transparent p-0 text-inherit opacity-60 outline-none hover:opacity-100 hover:bg-white/10 transition-opacity"
                  aria-label={`Quitar ${file.name}`}
                  onClick={() => setAttachments((a) => a.filter((_, j) => j !== i))}
                >
                  {renderIconSvg(Cancel01Icon, 10, 2.5, "none")}
                </button>
              </span>
            ))}
          </div>
        )}
        {fileError && <p role="alert" className="text-xs text-rose-300">{fileError}</p>}

        {/* Text Input Area */}
        <textarea
          ref={inputRef}
          className="block w-full resize-none border-0 bg-transparent p-0 text-[14px] leading-[22px] text-white outline-none font-sans overflow-wrap-anywhere placeholder:text-slate-400/80"
          rows={1}
          value={draft}
          placeholder={listening ? "Listening…" : placeholder}
          aria-label="Escribe tu consulta"
          onInput={(e) => {
            const val = e.currentTarget.value;
            setDraft(val);
            typing.current.energy = Math.min(1.6, typing.current.energy + 0.22);
            typing.current.strokes = Math.min(4, typing.current.strokes + 1);
            setDismissed(false);
            closeMenus();
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />

        {/* Bottom Toolbar Controls */}
        <div className="flex items-center gap-1.5 pt-1 border-t border-white/5">
          {/* Plus / Add Sources Button */}
          <button
            type="button"
            className={`inline-grid h-7 w-7 flex-none cursor-pointer place-items-center rounded-lg border-0 bg-transparent p-0 outline-none select-none text-slate-400 transition-all active:scale-95 hover:bg-white/10 hover:text-white ${
              plusOpen ? "bg-white/10 text-white" : ""
            }`}
            aria-label="Añadir imágenes"
            aria-expanded={plusOpen}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setModelOpen(false);
              setEffortOpen(false);
              setActive(0);
              setPlusOpen((v) => !v);
              focusInput();
            }}
          >
            {renderIconSvg(PlusSignIcon, 16, 2, "none")}
          </button>

          {/* Model Picker Trigger */}
          {models.length > 0 && (
            <button
              type="button"
              className={`inline-flex h-7 flex-none cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-transparent px-2 text-[12px] font-medium outline-none select-none text-slate-300 hover:bg-white/10 hover:text-white transition-colors ${
                modelOpen ? "bg-white/10 text-white" : ""
              } group-data-[max]:text-blue-400`}
              aria-label="Elegir proveedor de IA"
              aria-expanded={modelOpen}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setPlusOpen(false);
                setEffortOpen(false);
                setActive(Math.max(0, models.indexOf(model)));
                setModelOpen((v) => !v);
                focusInput();
              }}
            >
              <span>{model.name}</span>
              {renderIconSvg(ArrowDown01Icon, 12, 2.4, "none")}
            </button>
          )}

          {/* Effort Picker Trigger */}
          {efforts.length > 0 && (
            <button
              type="button"
              className={`inline-flex h-7 flex-none cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-transparent px-2 text-[12px] font-medium outline-none select-none text-slate-300 hover:bg-white/10 hover:text-white transition-colors ${
                effortOpen ? "bg-white/10 text-white" : ""
              } group-data-[max]:text-blue-400`}
              aria-label="Choose effort"
              aria-expanded={effortOpen}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setPlusOpen(false);
                setModelOpen(false);
                setEffortOpen((v) => !v);
                focusInput();
              }}
            >
              {renderIconSvg(SparklesIcon, 13, 2, "none")}
              <span>{level}</span>
            </button>
          )}

          <span className="flex-auto" />

          {/* Optional Dictation Mic Button */}
          {onDictate && (
            <button
              type="button"
              className={`inline-grid h-7 w-7 flex-none cursor-pointer place-items-center rounded-lg border-0 bg-transparent p-0 outline-none select-none text-slate-400 transition-all active:scale-95 hover:bg-white/10 hover:text-white ${
                listening ? "bg-white/10 text-white" : ""
              }`}
              aria-label={listening ? "Stop dictation" : "Dictate"}
              aria-pressed={listening}
              onMouseDown={(e) => e.preventDefault()}
              onClick={toggleListen}
            >
              {listening ? (
                <span
                  className="flex h-3.5 items-center gap-[2.5px] [&>i]:block [&>i]:h-full [&>i]:w-[2.5px] [&>i]:origin-center [&>i]:rounded-full [&>i]:bg-current [&>i]:animate-[prompt-bar-eq_900ms_ease-in-out_infinite] [&>i:nth-child(2)]:[animation-delay:150ms] [&>i:nth-child(3)]:[animation-delay:300ms]"
                  aria-hidden="true"
                >
                  <i /> <i /> <i />
                </span>
              ) : (
                renderIconSvg(Mic01Icon, 15, 2, "none")
              )}
            </button>
          )}

          {/* Morphing Send / Stop Button with Dynamic Interpolation */}
          <button
            type="button"
            className={`relative inline-grid h-7 w-7 flex-none cursor-pointer place-items-center rounded-xl border-0 p-0 outline-none select-none transition-all duration-200 ${
              armed
                ? "bg-[#4b98ef] text-white shadow-md shadow-blue-500/25 hover:brightness-110 active:scale-95"
                : "bg-white/10 text-slate-500 cursor-not-allowed opacity-50"
            } ${pressed ? "scale-[0.96]" : ""}`}
            disabled={!armed}
            aria-label={busy ? "Detener" : "Enviar"}
            onMouseDown={(e) => e.preventDefault()}
            onPointerDown={down}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerLeave={up}
            onClick={() => {
              if (busy) onStop?.();
              else send();
            }}
          >
            <svg
              ref={svgRef}
              className="block h-4 w-4 origin-center transition-transform"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path ref={pathRef} d={pathAt(ARROW_UP, SQUARE, busy ? 1 : 0)} />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptBar;
