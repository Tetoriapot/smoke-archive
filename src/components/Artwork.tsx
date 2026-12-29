import { useState } from "react";
import type { Category, Item } from "../types";

const thumbnails = import.meta.glob<string>("../assets/thumbnails/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

export function ItemArtwork({
  item,
  eager = false,
}: {
  item: Item;
  eager?: boolean;
}) {
  const src = thumbnails[`../assets/thumbnails/${item.id}.webp`];
  const [failedSrc, setFailedSrc] = useState<string>();
  return (
    <span className="item-artwork">
      {src && src !== failedSrc ? (
        <img
          src={src}
          alt={`${item.name}のイメージ図`}
          width={720}
          height={405}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <>
          <Silhouette category={item.category} />
          <span>画像を読み込めません。分類図を表示しています。</span>
        </>
      )}
    </span>
  );
}

export function Silhouette({
  category,
  className = "",
}: {
  category: Category;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 150"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {category === "handgun" && (
          <>
            <path d="M36 40h151v23l-12 5 21 56h-47l-16-49H93l-8-12H36z" fill="currentColor" fillOpacity=".055" />
            <path d="M36 58h150M42 40v-5h7v5M167 40v-5h11v5M112 75q0 17 21 13l4-2M123 75q0 6 5 8M141 69h28l17 48h-31zM147 45l-3 9m10-9-3 9m10-9-3 9m10-9-3 9" />
          </>
        )}
        {category === "rifle" && (
          <g transform="rotate(16 120 75)">
            <path d="M16 63h101v-4h36l6 7 61 5v30l-54-19-15-3H70l-6-6H16z" fill="currentColor" fillOpacity=".055" />
            <path d="M16 68h102M24 63v-8h5v8m34 4v6m10-10v16m45-20v20m31-20v20m-28 0q-1 14 13 13l19-2-7-10m-14-1q-2 6 4 8m77-16v27" />
          </g>
        )}
        {category === "antique" && (
          <g transform="rotate(-13 120 75)">
            <path d="M21 83q4-15 22-20l53-6h119v12H101q-43 0-60 36z" fill="currentColor" fillOpacity=".055" />
            <path d="M98 57q-15-34-24-12l-6 15M88 58q-10-25-14 3M108 57v12m84-12v12M97 63h118M66 79q9 13 25-9m-11 2 1 6M38 83l12-9" />
          </g>
        )}
        {category === "japanese" && (
          <>
            <path d="M120 128 37 68Q120-16 203 68z" fill="currentColor" fillOpacity=".055" />
            <path d="m44 62 76 59 76-59M61 48l59 73 59-73M79 37l41 84 41-84m-61-90 20 90 20-90M120 27v94M88 95q32-29 64 0" />
            <circle cx="120" cy="121" r="2.5" />
          </>
        )}
        {category === "shield" && (
          <>
            <circle cx="120" cy="75" r="54" fill="currentColor" fillOpacity=".055" />
            <circle cx="120" cy="75" r="48" />
            <circle cx="120" cy="75" r="39" strokeDasharray="1 9.2" strokeWidth="3" />
            <circle cx="120" cy="75" r="25" />
            <circle cx="120" cy="75" r="19" />
            <path d="M108 75q0-11 11-12" />
          </>
        )}
        {category === "armor" && (
          <>
            <path d="M79 27l22-6q19 27 38 0l22 6q-5 40 13 48l-5 51q-49 9-98 0l-5-51q18-8 13-48z" fill="currentColor" fillOpacity=".055" />
            <path d="M95 23q25 42 50 0m-65 8 18-5 6 14-20 7zM160 31l-18-5-6 14 20 7zM68 89h37v20H70m102-20h-37v20h35M73 120q47 9 94 0" />
          </>
        )}
        {category === "alarm" && (
          <g transform="rotate(25 120 75)">
            <rect x="93" y="34" width="54" height="78" rx="20" fill="currentColor" fillOpacity=".055" />
            <circle cx="120" cy="92" r="9" />
            <circle cx="120" cy="24" r="10" />
            <path d="M109 53h22m-26 8h30m-26 8h22M117 112q-11 27 3 27t3-27" />
          </g>
        )}
        {category === "knife" && (
          <g transform="rotate(-29 120 75)">
            <path d="M20 57h110v38H86Q42 95 20 57Z" fill="currentColor" fillOpacity=".055" />
            <path d="M20 57q32 27 68 27h32V57m10-7h8v52h-8z" />
            <path d="M138 59q28 3 68-2 14-2 14 16v13q0 9-10 6-38-9-72 0z" fill="currentColor" fillOpacity=".09" />
            <circle cx="153" cy="75" r="3" />
            <circle cx="202" cy="74" r="3" />
          </g>
        )}
        {category === "cigarette" && (
          <>
            <path
              d="M66 41l55-8 18 10v79l-55 9-18-11z"
              fill="currentColor"
              fillOpacity=".055"
            />
            <path d="M66 41l18 11 55-9M84 52v79M67 61l17 10 55-8M92 84l37-6M92 89l37-6M98 105l24-4M121 33v9" />
            <path d="M162 36l9 1-12 91-9-1zM154 99l9 1M155 94l9 1" />
            <path d="M167 26c-8-7 10-11 4-20" opacity=".3" />
          </>
        )}
        {category === "cigar" && (
          <>
            <path
              d="M48 105l133-55c12-5 19 11 7 17L55 122c-11 4-17-12-7-17z"
              fill="currentColor"
              fillOpacity=".07"
            />
            <path d="M114 78l7 17M132 71l7 16M118 76l7 17M50 105l7 17M66 103l22-9M145 75l25-11" />
            <ellipse cx="176" cy="110" rx="23" ry="13" />
            <ellipse cx="176" cy="110" rx="11" ry="6" />
            <path d="M153 110v9c0 17 46 17 46 0v-9" />
          </>
        )}
        {category === "pipe" && (
          <>
            <path
              d="M41 66c0-20 64-20 64 0v26c0 40-53 43-59 9z"
              fill="currentColor"
              fillOpacity=".08"
            />
            <ellipse cx="73" cy="66" rx="32" ry="12" />
            <ellipse cx="73" cy="65" rx="24" ry="7" />
            <path d="M106 91c41 12 43-41 66-44l33-5 2 9-31 5c-19 2-22 61-70 49M54 84l4 22M64 86l3 23M76 88v22M88 86v20" />
            <path
              d="M70 38c-18-14 12-13 0-29M88 40c-10-8 13-14 4-22"
              opacity=".25"
            />
          </>
        )}
        {category === "shisha" && (
          <>
            <path
              d="M99 121c-20-8-15-25-2-37l10-9V42h18v33l10 9c15 14 19 29-2 37z"
              fill="currentColor"
              fillOpacity=".06"
            />
            <path d="M96 121h40v5H96zM99 83h33M94 106h43M107 68h18M100 42h32l-7-10h-18zM103 25h26l-5 7h-16zM114 14h5v11M125 71c54-33 44 61 71 43 14-10-2-48-6-63M183 31l7 20 6-2-7-20z" />
            <path d="M110 12c-8-5 4-7 0-12" opacity=".25" />
          </>
        )}
        {category === "vape" && (
          <>
            <path d="M82 59h51v67H82z" fill="currentColor" fillOpacity=".06" />
            <path d="M89 34h36v25H89zM96 20h22v14H96zM91 42h32M91 52h32M94 75h27v15H94zM98 98h18M99 104h16M133 65l9-4v60l-9 5" />
            <circle cx="108" cy="113" r="4" />
            <path d="M168 48h16v76h-16zM170 32h12v16h-12zM171 101h10" />
          </>
        )}
        {category === "heated" && (
          <>
            <rect
              x="63"
              y="44"
              width="68"
              height="82"
              rx="16"
              fill="currentColor"
              fillOpacity=".06"
            />
            <path d="M65 62h64M79 112h15M117 81v17" />
            <rect x="156" y="45" width="17" height="81" rx="8" />
            <path d="M160 45V23h9v22M157 66h15M160 101h9" />
          </>
        )}
        {category === "ryo" && (
          <g transform="rotate(-7 120 78)">
            <rect x="39" y="29" width="132" height="85" rx="9" fill="currentColor" fillOpacity=".06" />
            <path d="M39 39v22q0 11 12 11h108q12 0 12-11V39M45 81v21q0 6 7 6h89" />
            <path d="M91 60q2-21 30-21-5 24-30 21Zm-4 4 25-18" />
            <path d="M141 122h65v-16h-65q-8 8 0 16Zm6-6q6-7 13-4t13 0m-7 6 9-3m-32-14q6-4 11-2t10-1m12 3 11-3m5 14h9m-9 5h9" />
          </g>
        )}
        {category === "lighter" && (
          <g transform="rotate(-9 120 80)">
            <path d="M94 64h88v61q0 9-9 9h-70q-9 0-9-9Z" fill="currentColor" fillOpacity=".08" />
            <path d="M94 64 38 41l9-22q3-8 11-5l40 16q7 3 4 10ZM38 41l5 8 51 21m0-6 8-24" />
            <path d="M109 64V48h19v16m3 0V26q0-3 4-3h33q4 0 4 3v38M104 72v50q0 4 4 4h63" />
            <circle cx="118" cy="44" r="10" />
            <circle cx="118" cy="44" r="4" />
            {[33, 44, 55].map((y) => (
              <g key={y} fill="currentColor" stroke="none">
                <circle cx="140" cy={y} r="2.7" />
                <circle cx="151" cy={y} r="2.7" />
                <circle cx="162" cy={y} r="2.7" />
              </g>
            ))}
          </g>
        )}
        {category === "match" && (
          <g transform="rotate(-13 120 80)">
            <path d="M39 42h111l29 27H68zM68 69h111v57H68zM39 42v57l29 27V69" fill="currentColor" fillOpacity=".07" />
            <path d="M41 51l21 20v40L41 92ZM77 77h93v41H77zM124 82l4 10 12 1-9 8 3 11-10-6-10 6 3-11-9-8 12-1z" />
            <path d="M150 48h32l27 26v45h-30m30-45h-30m-23-20h22l13 13h-14" />
            <path d="M174 28H55v-7h119" />
            <ellipse cx="181" cy="24.5" rx="9" ry="5" fill="currentColor" />
          </g>
        )}
        {category === "ashtray" && (
          <g>
            <path d="M29 73v24c0 19 41 34 91 34s91-15 91-34V73" fill="currentColor" fillOpacity=".08" />
            <ellipse cx="120" cy="73" rx="91" ry="34" />
            <ellipse cx="120" cy="73" rx="65" ry="22" />
            <path d="M59 81c22-17 100-17 122 0M57 62 36 60m21 9-26-2m151-5 22-2m-21 9 26-2m-98 28v5q9 11 18 0v-5M38 102c23 25 141 26 164 0" />
          </g>
        )}
        {category === "snuff" && (
          <>
            <ellipse cx="101" cy="58" rx="65" ry="31" fill="currentColor" fillOpacity=".08" />
            <ellipse cx="101" cy="58" rx="55" ry="23" />
            <path d="M36 58v29a65 31 0 0 0 130 0V58M36 68a65 31 0 0 0 130 0" />
            <path d="M74 65q1-23 53-17-14 23-53 17Zm-7 3 43-14" />
            <g transform="rotate(-17 186 107)">
              <rect x="155" y="95" width="62" height="28" rx="6" />
              <path d="M162 99v20m48-20v20" />
            </g>
          </>
        )}
        {category === "chew" && (
          <>
            <path d="m34 67 72-35 85 14v30l-71 37-86-15z" fill="currentColor" fillOpacity=".07" />
            <path d="m34 67 86 15 71-36m-71 36v31M60 102V72l71-36m-34 73V78l71-36" />
            <path d="m39 77 15 2m-16 6 12 2m56 2 9 2m-10 6 10 2m13-13 27-14m4-2 26-14m-56 41 13-7m4-2 38-19" />
            <path d="M146 117q6-23 61-22-13 30-61 22Zm-8 5 52-21m-21 9 15 1m-26 3 4-7" />
          </>
        )}
        {category === "kiseru" && (
          <>
            <path
              d="M35 103l139-27 19-18 8 5-18 25-146 28z"
              fill="currentColor"
              fillOpacity=".08"
            />
            <path d="M37 103l25-5 3 14-28 5M155 80l3 14M174 76l9 12M191 52l20-4 4 12-18 6z" />
            <ellipse
              cx="201"
              cy="50"
              rx="11"
              ry="4"
              transform="rotate(-12 201 50)"
            />
            <path d="M67 105l86-17M200 35c-8-9 9-11 4-21" opacity=".4" />
          </>
        )}
      </g>
    </svg>
  );
}
export function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="hero-plate">
        <span>FIELD NOTES</span>
        <Silhouette category="pipe" />
        <div className="plate-rule" />
        <small>FORM · CULTURE · CHARACTER</small>
      </div>
      <span className="specimen-number">PLATE / 003</span>
      <span className="specimen-caption">喫煙具の形態研究</span>
    </div>
  );
}
