import { useId } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "../auth.jsx";
import { Button } from "@/components/ui/button";

/**
 * Shown for any URL no route matches. A project or task the API can't find
 * is a different case: those pages show their own errors.
 *
 * The illustration animates with CSS only (index.css, "The 404 page"). Each
 * moving part is an inner <g> inside a positioned outer <g>, because a CSS
 * transform replaces an SVG transform attribute on the same element.
 */
export default function NotFound() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // "default" is the entry CAMP was opened on: going back from there leaves the app
  const canGoBack = location.key !== "default";
  const home = user
    ? { to: "/", label: "Back to dashboard" }
    : loading
      ? { to: "/", label: "Go to home" }
      : { to: "/login", label: "Go to sign in" };
  const id = useId().replace(/[^\w-]/g, "");

  return (
    <main className="dark relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#1b3157_0%,#101b35_50%,#0c162d_100%)] px-4 py-10 text-white sm:px-6 sm:py-14">
      <div className="relative w-full max-w-[800px]">
        {/* the slow glow behind the scene, centred where the original drew it */}
        <div
          aria-hidden="true"
          className="not-found__pulse pointer-events-none absolute top-[56.818%] left-1/2 aspect-square w-[87.5%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2c68b7]"
        />
        <svg
          viewBox="0 50 800 440"
          aria-hidden="true"
          focusable="false"
          className="relative block h-auto w-full overflow-visible"
        >
          <defs>
            <linearGradient id={`${id}-lens`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#3988ff" stopOpacity="0.2" />
            </linearGradient>
            {/* soft shadows from gradients rather than filters, which would re-blur every frame */}
            <radialGradient id={`${id}-board-shadow`}>
              <stop offset="55%" stopColor="#030b1d" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#030b1d" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${id}-card-shadow`}>
              <stop offset="55%" stopColor="#05142a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#05142a" stopOpacity="0" />
            </radialGradient>
          </defs>

          <text
            x="400"
            y="380"
            fontSize="240"
            fontWeight="900"
            fill="#ffffff"
            opacity="0.03"
            textAnchor="middle"
            letterSpacing="-8"
          >
            404
          </text>

          {/* the board, one card short */}
          <g transform="translate(70, 140)">
            <g className="not-found__board">
              <rect
                x="-32"
                y="-16"
                width="374"
                height="294"
                fill={`url(#${id}-board-shadow)`}
              />
              <rect width="310" height="230" rx="16" fill="#f7faff" />
              <path
                d="M0 16 a 16 16 0 0 1 16 -16 h 278 a 16 16 0 0 1 16 16 v 32 H 0 z"
                fill="#e9f1fc"
              />
              <circle cx="20" cy="24" r="5" fill="#b2c3d9" />
              <circle cx="36" cy="24" r="5" fill="#b2c3d9" />
              <circle cx="52" cy="24" r="5" fill="#b2c3d9" />
              <rect
                x="18"
                y="64"
                width="82"
                height="150"
                rx="10"
                fill="#edf3fc"
              />
              <rect
                x="114"
                y="64"
                width="82"
                height="150"
                rx="10"
                fill="#edf3fc"
              />
              <rect
                x="210"
                y="64"
                width="82"
                height="150"
                rx="10"
                fill="#edf3fc"
              />
              <rect x="28" y="78" width="28" height="6" rx="3" fill="#3988ff" />
              <rect
                x="124"
                y="78"
                width="28"
                height="6"
                rx="3"
                fill="#f4ba63"
              />
              <rect
                x="220"
                y="78"
                width="28"
                height="6"
                rx="3"
                fill="#55c7b8"
              />
              <rect
                x="26"
                y="96"
                width="66"
                height="46"
                rx="6"
                fill="#ffffff"
              />
              <rect
                x="34"
                y="106"
                width="32"
                height="4"
                rx="2"
                fill="#d4e0ef"
              />
              <rect
                x="34"
                y="116"
                width="46"
                height="4"
                rx="2"
                fill="#e7eef7"
              />
              <rect
                x="26"
                y="152"
                width="66"
                height="46"
                rx="6"
                fill="#ffffff"
              />
              <rect
                x="34"
                y="162"
                width="40"
                height="4"
                rx="2"
                fill="#d4e0ef"
              />
              <rect
                x="122"
                y="96"
                width="66"
                height="46"
                rx="6"
                fill="#ffffff"
              />
              <rect
                x="130"
                y="106"
                width="42"
                height="4"
                rx="2"
                fill="#d4e0ef"
              />
              <rect
                x="130"
                y="116"
                width="30"
                height="4"
                rx="2"
                fill="#e7eef7"
              />
              <rect
                x="218"
                y="96"
                width="66"
                height="46"
                rx="6"
                fill="none"
                stroke="#b2c3d9"
                strokeWidth="2"
                strokeDasharray="4 4"
                opacity="0.6"
              />
              <rect
                x="218"
                y="152"
                width="66"
                height="46"
                rx="6"
                fill="#ffffff"
              />
              <rect
                x="226"
                y="162"
                width="36"
                height="4"
                rx="2"
                fill="#d4e0ef"
              />
              <rect
                x="226"
                y="172"
                width="48"
                height="4"
                rx="2"
                fill="#e7eef7"
              />
            </g>
          </g>

          <path
            className="not-found__trail"
            d="M 330 270 C 400 270 440 210 550 210"
            fill="none"
            stroke="#3988ff"
            strokeWidth="3"
            strokeDasharray="6 10"
            strokeLinecap="round"
            opacity="0.7"
          />
          <ellipse
            cx="400"
            cy="460"
            rx="90"
            ry="12"
            fill="#030814"
            opacity="0.6"
          />

          {/* the searcher */}
          <g transform="translate(400, 460)">
            <path
              d="M -15,-230 Q -40,-170 -15,-120"
              fill="none"
              stroke="#45a798"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <circle cx="-15" cy="-120" r="9" fill="#FCD3B6" />
            <rect
              x="-24"
              y="-130"
              width="20"
              height="125"
              rx="10"
              fill="#0c162d"
            />
            <rect
              x="-35"
              y="-16"
              width="30"
              height="16"
              rx="8"
              fill="#2c68b7"
            />
            <rect
              x="8"
              y="-135"
              width="20"
              height="130"
              rx="10"
              fill="#101b35"
            />
            <rect x="-2" y="-16" width="30" height="16" rx="8" fill="#3988ff" />
            <path
              d="M -16,-235 C 15,-245 28,-230 28,-180 L 22,-115 L -18,-115 L -26,-180 C -26,-210 -22,-230 -16,-235 Z"
              fill="#55c7b8"
              stroke="#55c7b8"
              strokeWidth="14"
              strokeLinejoin="round"
            />
            <path
              d="M -16,-245 C 5,-245 12,-235 12,-220"
              fill="none"
              stroke="#45a798"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="-5" y="-260" width="16" height="24" fill="#FCD3B6" />
            <rect x="-5" y="-242" width="16" height="6" fill="#e6b89c" />
            <circle cx="3" cy="-276" r="26" fill="#FCD3B6" />
            <path
              d="M -23,-276 A 26,26 0 0,0 29,-276 L 18,-242 Q 3,-230 -14,-242 Z"
              fill="#0c162d"
            />
            <path
              d="M -23,-276 A 26,26 0 0,1 29,-276 C 29,-300 -23,-300 -23,-276 Z"
              fill="#0c162d"
            />
            <circle cx="-18" cy="-272" r="5" fill="#FCD3B6" />
            {/* Eyes */}
            <circle cx="-7" cy="-282" r="3" fill="#0c162d" />
            <circle cx="12" cy="-282" r="3" fill="#0c162d" />

            {/* Eyebrows */}
            <path
              d="M -12,-290 Q -7,-293 -2,-290"
              fill="none"
              stroke="#0c162d"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 7,-290 Q 12,-294 17,-290"
              fill="none"
              stroke="#0c162d"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* the arm swings around the shoulder: its group's origin */}
            <g transform="translate(15, -230)">
              <g className="not-found__arm">
                <path
                  d="M 0,0 Q 25,50 65,40"
                  fill="none"
                  stroke="#55c7b8"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <circle cx="65" cy="40" r="9" fill="#FCD3B6" />
                <line
                  x1="65"
                  y1="40"
                  x2="82"
                  y2="18"
                  stroke="#f4ba63"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <line
                  x1="62"
                  y1="44"
                  x2="70"
                  y2="34"
                  stroke="#d99d45"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <circle
                  cx="95"
                  cy="0"
                  r="24"
                  fill={`url(#${id}-lens)`}
                  stroke="#3988ff"
                  strokeWidth="7"
                />
                <path
                  d="M 78,-10 A 18,18 0 0,1 105,-15"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>
            </g>
            <text
              x="0"
              y="-310"
              fontSize="28"
              fontWeight="900"
              fill="#f4ba63"
              className="not-found__question"
            >
              ?
            </text>
            <text
              x="25"
              y="-330"
              fontSize="20"
              fontWeight="900"
              fill="#55c7b8"
              className="not-found__question not-found__question--2"
            >
              ?
            </text>
          </g>

          {/* the missing card, drifting away */}
          <g transform="translate(560, 160)">
            <g className="not-found__card">
              <rect
                x="-24"
                y="-12"
                width="178"
                height="136"
                fill={`url(#${id}-card-shadow)`}
              />
              <rect width="130" height="88" rx="12" fill="#ffffff" />
              <rect x="16" y="16" width="38" height="8" rx="4" fill="#f4ba63" />
              <rect x="16" y="36" width="98" height="8" rx="4" fill="#d5e2f1" />
              <rect x="16" y="52" width="70" height="8" rx="4" fill="#e7eef7" />
              <circle cx="98" cy="70" r="10" fill="#e0f6f2" />
              <path
                d="M 94 70 l 3 3 l 6 -7"
                fill="none"
                stroke="#55c7b8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>

          <circle
            cx="700"
            cy="380"
            r="7"
            fill="#f4ba63"
            opacity="0.5"
            className="not-found__dot not-found__dot--1"
          />
          <circle
            cx="90"
            cy="420"
            r="5"
            fill="#55c7b8"
            opacity="0.6"
            className="not-found__dot not-found__dot--2"
          />
        </svg>
      </div>

      <div className="relative mt-2 max-w-xl text-center">
        <h1 className="text-[26px] leading-tight font-extrabold tracking-[-0.5px] sm:text-[34px]">
          <span className="sr-only">Error 404: </span>This page wandered off
        </h1>
        <p className="mt-2 text-[15px] leading-6 font-medium text-[#bac7dc] sm:text-base">
          We couldn&apos;t find the task or board you were looking for.
        </p>
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          {canGoBack && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => navigate(-1)}
              className="border-white/20 text-white hover:bg-white/10 focus-visible:ring-offset-[#101b35]"
            >
              <ArrowLeft aria-hidden="true" /> Go back
            </Button>
          )}
          <Button
            variant="solid"
            size="lg"
            asChild
            className="focus-visible:ring-offset-[#101b35]"
          >
            <Link to={home.to}>{home.label}</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
