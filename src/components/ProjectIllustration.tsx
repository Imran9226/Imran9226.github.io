import type { ProjectItem } from '../data/portfolio';

interface ProjectIllustrationProps {
  projectId: ProjectItem['id'];
}

export function ProjectIllustration({ projectId }: ProjectIllustrationProps) {
  switch (projectId) {
    case 'cctv-surveillance':
      return (
        <svg
          viewBox="0 0 420 156"
          fill="none"
          aria-hidden="true"
          className="h-full w-full select-none"
        >
          {/* Subtle grid */}
          <path
            d="M0 39H420M0 78H420M0 117H420M70 0V156M140 0V156M210 0V156M280 0V156M350 0V156"
            className="stroke-slate-300/45 dark:stroke-sky-400/10"
            strokeWidth="1"
          />

          {/* Connection lines from PoE switch to cameras & NVR */}
          <path
            d="M112 78H166M238 78H288M288 78V38H322M288 78V118H322M202 52V28H248"
            className="stroke-sky-500/60 dark:stroke-sky-400/55"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="4 3"
          />

          {/* Hikvision-style NVR Unit */}
          <g transform="translate(22 54)">
            <rect
              width="90"
              height="48"
              rx="8"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <rect x="10" y="13" width="44" height="5" rx="2.5" className="fill-sky-500/80" />
            <circle cx="70" cy="15.5" r="3" className="fill-emerald-500" />
            <circle cx="80" cy="15.5" r="3" className="fill-sky-400/70" />
            <text
              x="10"
              y="36"
              className="fill-slate-600 dark:fill-slate-300"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              NVR STORAGE
            </text>
          </g>

          {/* PoE Switch Node */}
          <g transform="translate(166 54)">
            <rect
              width="72"
              height="48"
              rx="8"
              className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/10 dark:stroke-sky-500/40"
              strokeWidth="1.5"
            />
            <text
              x="36"
              y="22"
              textAnchor="middle"
              className="fill-sky-700 dark:fill-sky-300"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              PoE
            </text>
            <text
              x="36"
              y="36"
              textAnchor="middle"
              className="fill-slate-600 dark:fill-slate-300"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              SWITCH
            </text>
          </g>

          {/* Hik-Connect Remote Node */}
          <g transform="translate(248 12)">
            <rect
              width="102"
              height="28"
              rx="14"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <circle cx="17" cy="14" r="4" className="fill-sky-500" />
            <text
              x="28"
              y="17.5"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              HIK-CONNECT
            </text>
          </g>

          {/* IP Camera 1 */}
          <g transform="translate(322 46)">
            <rect
              width="76"
              height="30"
              rx="7"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <circle cx="15" cy="15" r="5" className="stroke-sky-500" strokeWidth="1.75" />
            <circle cx="15" cy="15" r="2" className="fill-sky-500" />
            <text
              x="26"
              y="18.5"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              IP CAM 1
            </text>
          </g>

          {/* IP Camera 2 */}
          <g transform="translate(322 102)">
            <rect
              width="76"
              height="30"
              rx="7"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <circle cx="15" cy="15" r="5" className="stroke-sky-500" strokeWidth="1.75" />
            <circle cx="15" cy="15" r="2" className="fill-sky-500" />
            <text
              x="26"
              y="18.5"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              IP CAM 2
            </text>
          </g>
        </svg>
      );

    case 'multi-branch-it':
      return (
        <svg
          viewBox="0 0 420 156"
          fill="none"
          aria-hidden="true"
          className="h-full w-full select-none"
        >
          <path
            d="M0 39H420M0 78H420M0 117H420M70 0V156M140 0V156M210 0V156M280 0V156M350 0V156"
            className="stroke-slate-300/45 dark:stroke-sky-400/10"
            strokeWidth="1"
          />

          {/* Topology links */}
          <path
            d="M114 78H166M238 78H280M280 78V32H312M280 78H312M280 78V124H312"
            className="stroke-sky-500/60 dark:stroke-sky-400/55"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Router / WAN Gateway */}
          <g transform="translate(22 52)">
            <rect
              width="92"
              height="52"
              rx="8"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <path d="M22 18L22 11M70 18L70 11" className="stroke-sky-500" strokeWidth="2" strokeLinecap="round" />
            <text
              x="46"
              y="26"
              textAnchor="middle"
              className="fill-sky-600 dark:fill-sky-400"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              WAN / LAN
            </text>
            <text
              x="46"
              y="40"
              textAnchor="middle"
              className="fill-slate-600 dark:fill-slate-300"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              GATEWAY
            </text>
          </g>

          {/* Branch Switch */}
          <g transform="translate(166 56)">
            <rect
              width="72"
              height="44"
              rx="8"
              className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/10 dark:stroke-sky-500/40"
              strokeWidth="1.5"
            />
            <text
              x="36"
              y="20"
              textAnchor="middle"
              className="fill-sky-700 dark:fill-sky-300"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              BRANCH
            </text>
            <text
              x="36"
              y="33"
              textAnchor="middle"
              className="fill-slate-600 dark:fill-slate-300"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              TCP/IP
            </text>
          </g>

          {/* Desktops / Windows */}
          <g transform="translate(312 17)">
            <rect
              width="86"
              height="30"
              rx="7"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <circle cx="14" cy="15" r="3.5" className="fill-sky-500" />
            <text
              x="24"
              y="18.5"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              WINDOWS PC
            </text>
          </g>

          {/* POS System */}
          <g transform="translate(312 63)">
            <rect
              width="86"
              height="30"
              rx="7"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <circle cx="14" cy="15" r="3.5" className="fill-emerald-500" />
            <text
              x="24"
              y="18.5"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              POS SERVER
            </text>
          </g>

          {/* Printers */}
          <g transform="translate(312 109)">
            <rect
              width="86"
              height="30"
              rx="7"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <circle cx="14" cy="15" r="3.5" className="fill-sky-400" />
            <text
              x="24"
              y="18.5"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              PRINTERS
            </text>
          </g>
        </svg>
      );

    case 'sql-server-ops':
      return (
        <svg
          viewBox="0 0 420 156"
          fill="none"
          aria-hidden="true"
          className="h-full w-full select-none"
        >
          <path
            d="M0 39H420M0 78H420M0 117H420M70 0V156M140 0V156M210 0V156M280 0V156M350 0V156"
            className="stroke-slate-300/45 dark:stroke-sky-400/10"
            strokeWidth="1"
          />

          {/* Query connector */}
          <path
            d="M174 78H220M220 78V45H258M220 78V111H258"
            className="stroke-sky-500/60 dark:stroke-sky-400/55"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* SSMS Query Editor card */}
          <g transform="translate(24 32)">
            <rect
              width="150"
              height="92"
              rx="9"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <rect
              x="1"
              y="1"
              width="148"
              height="22"
              rx="8"
              className="fill-slate-100 dark:fill-slate-800/90"
            />
            <circle cx="14" cy="12" r="3" className="fill-sky-500" />
            <text
              x="24"
              y="15.5"
              className="fill-slate-600 dark:fill-slate-300"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              SSMS QUERY
            </text>
            <text x="14" y="42" className="fill-sky-600 dark:fill-sky-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              SELECT *
            </text>
            <text x="14" y="57" className="fill-slate-500 dark:fill-slate-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              INSERT / UPDATE
            </text>
            <text x="14" y="72" className="fill-slate-500 dark:fill-slate-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              DELETE RECORDS
            </text>
          </g>

          {/* Relational Table 1 */}
          <g transform="translate(258 22)">
            <rect
              width="138"
              height="46"
              rx="8"
              className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/10 dark:stroke-sky-500/40"
              strokeWidth="1.5"
            />
            <text
              x="14"
              y="20"
              className="fill-sky-700 dark:fill-sky-300"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              SQL SERVER
            </text>
            <text
              x="14"
              y="35"
              className="fill-slate-600 dark:fill-slate-300"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              RELATIONAL TABLES
            </text>
          </g>

          {/* Database Operations Node */}
          <g transform="translate(258 88)">
            <rect
              width="138"
              height="46"
              rx="8"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <ellipse cx="22" cy="18" rx="9" ry="4" className="stroke-sky-500" strokeWidth="1.5" />
            <path d="M13 18V29C13 31.2 17 33 22 33C27 33 31 31.2 31 29V18" className="stroke-sky-500" strokeWidth="1.5" />
            <text
              x="40"
              y="22"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              DB OPS
            </text>
            <text
              x="40"
              y="35"
              className="fill-slate-500 dark:fill-slate-400"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              FUNDAMENTALS
            </text>
          </g>
        </svg>
      );

    case 'biometric-attendance':
    default:
      return (
        <svg
          viewBox="0 0 420 156"
          fill="none"
          aria-hidden="true"
          className="h-full w-full select-none"
        >
          <path
            d="M0 39H420M0 78H420M0 117H420M70 0V156M140 0V156M210 0V156M280 0V156M350 0V156"
            className="stroke-slate-300/45 dark:stroke-sky-400/10"
            strokeWidth="1"
          />

          {/* Network sync lines */}
          <path
            d="M126 78H174M248 78H288"
            className="stroke-sky-500/60 dark:stroke-sky-400/55"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />

          {/* Biometric Terminal */}
          <g transform="translate(26 32)">
            <rect
              width="100"
              height="92"
              rx="10"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <rect
              x="14"
              y="14"
              width="72"
              height="26"
              rx="5"
              className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/15 dark:stroke-sky-500/40"
              strokeWidth="1.25"
            />
            <text
              x="50"
              y="30"
              textAnchor="middle"
              className="fill-sky-700 dark:fill-sky-300"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              ZKTECO
            </text>
            {/* Biometric scan arcs */}
            <circle cx="50" cy="64" r="14" className="stroke-sky-500/35" strokeWidth="1.5" />
            <circle cx="50" cy="64" r="9" className="stroke-sky-500/70" strokeWidth="1.5" />
            <circle cx="50" cy="64" r="4" className="fill-sky-500" />
          </g>

          {/* Network Sync Hub */}
          <g transform="translate(174 56)">
            <rect
              width="74"
              height="44"
              rx="8"
              className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/10 dark:stroke-sky-500/40"
              strokeWidth="1.5"
            />
            <text
              x="37"
              y="20"
              textAnchor="middle"
              className="fill-sky-700 dark:fill-sky-300"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              LAN
            </text>
            <text
              x="37"
              y="33"
              textAnchor="middle"
              className="fill-slate-600 dark:fill-slate-300"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              SYNC
            </text>
          </g>

          {/* Attendance System Target */}
          <g transform="translate(288 46)">
            <rect
              width="112"
              height="64"
              rx="9"
              className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <circle cx="19" cy="22" r="3.5" className="fill-emerald-500" />
            <text
              x="61"
              y="25"
              textAnchor="middle"
              className="fill-slate-700 dark:fill-slate-200"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              ATTENDANCE
            </text>
            <text
              x="56"
              y="45.5"
              textAnchor="middle"
              className="fill-slate-500 dark:fill-slate-400"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              DEVICE &amp; LOGS
            </text>
          </g>
        </svg>
      );
  }
}
