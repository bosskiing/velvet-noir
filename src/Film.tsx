import "./fonts";
import React from "react";
import {
  AbsoluteFill as A,
  Composition,
  Sequence,
  OffthreadVideo as V,
  Img,
  Audio,
  staticFile as file,
  useCurrentFrame,
} from "remotion";
import cfg from "./project.json";

const project: any = cfg,
  cues: any[] = project.captions;
const clamp = (a: number) => Math.min(1, Math.max(0, a)),
  e = (a: number) => 1 - (1 - clamp(a)) ** 3;
const cream = "#fff2cd",
  hot = "#ff6051",
  red = "#98162a",
  ink = "#190c0a",
  paper = "#ffe7b8";
const abs: React.CSSProperties = {
  position: "absolute",
  textAlign: "center",
  whiteSpace: "nowrap",
};
const scenes: any[] = project.scenes;
function Caption({ f, studio }) {
  if (!cues.length || f < cues[0][0][0]) return null;
  const i = Math.max(
      0,
      cues.findLastIndex((l) => +l[0][0] <= f),
    ),
    line = cues[i],
    now = Math.max(
      0,
      line.findLastIndex((w) => +w[0] <= f),
    ),
    d = f - Number(line[0][0]);
  const key = project.keywords.some((k: string) =>
    line.some((w: any) => w[1].toLowerCase().includes(k.toLowerCase())),
  );
  const style = studio ? i % 6 : 1,
    hand = studio && !key && (style === 2 || style === 4),
    arc = studio && (style === 0 || style === 3);
  const chars = line.map((w) => String(w[1]).length),
    len = chars.reduce((a, b) => a + b, 0),
    size = Math.min(
      studio ? (key ? 105 : 87) : 77,
      1330 / (len + line.length * 0.52),
    );
  const gap = size * 0.31,
    widths = chars.map((n) => n * size * 0.538),
    total = widths.reduce((a, b) => a + b) + gap * (line.length - 1);
  const center = 506;
  return (
    <svg
      width={1080}
      height={370}
      style={{
        ...abs,
        left: 0,
        top: studio ? 1090 : 1140,
        overflow: "visible",
        transform: "rotate(" + (arc ? -3 : hand ? -4 : 0) + "deg)",
      }}
    >
      {line.map(([at, word], j) => {
        const x =
            center -
            total / 2 +
            widths.slice(0, j).reduce((a, b) => a + b, 0) +
            gap * j +
            widths[j] / 2,
          u = (x - center) / 390;
        const a = e((f - Number(at) + 1) / 5),
          entry = e((d + 1 - j * 0.5) / 5);
        const y =
          215 +
          (arc ? 53 * u * u : 0) +
          (1 - entry) * 39 -
          7 * (j === now ? Math.sin(a * Math.PI) : 0);
        const active = j === now;
        const text = hand ? String(word) : String(word).toUpperCase();
        const bar = active && (!studio || key);
        return (
          <g
            key={j}
            opacity={entry * (j > now ? 0.74 : 1)}
            transform={
              "translate(" +
              x +
              " " +
              y +
              ") rotate(" +
              (arc ? u * 16 : 0) +
              ") scale(" +
              (active ? 1 + 0.08 * Math.sin(a * Math.PI) : 1) +
              ")"
            }
          >
            {bar && (
              <path
                d={
                  "M " +
                  (-widths[j] / 2 - 10) +
                  " " +
                  -size * 0.89 +
                  " l " +
                  (widths[j] + 21) +
                  " -5 -4 " +
                  (size + 8) +
                  " -" +
                  (widths[j] + 22) +
                  " 5 Z"
                }
                fill={red}
                transform={"scale(" + (0.4 + 0.6 * a) + " 1)"}
              />
            )}
            <text
              textAnchor="middle"
              textLength={widths[j]}
              lengthAdjust="spacingAndGlyphs"
              fontWeight={hand ? 700 : key ? 400 : 600}
              fontFamily={hand ? "Caveat" : key ? "Anton" : "Oswald"}
              fontSize={hand ? size * 1.28 : size}
              stroke="#140e0afa"
              paintOrder="stroke"
              strokeWidth={bar ? 2 : 6}
              fill={active && !bar ? hot : cream}
              style={{ textShadow: "0 5px 6px #120609" }}
            >
              {text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
function Speaker({ f, scene }) {
  const { start: s, title, zoom: mode, photos, cta, button, click } = scene;
  const end = scenes[scenes.indexOf(scene) + 1]?.start ?? project.duration;
  const d = f - s,
    p = d / (end - s),
    entry = e((d + 1) / 10),
    wide = mode === 2;
  const z =
    0.972 +
    (mode === 1 ? 0.096 : 0) +
    0.048 * (mode === 1 ? 1 - p : p) +
    0.105 * (1 - entry);
  const pop = (at) => e((d - at + 1) / 10);
  const intro = d < 34 && s === 0;
  const prints = photos?.length ? photos : null;
  const matte = project.matte ? file(project.matte + "/" + f + ".png") : null;
  const inset = project.video && !matte && !project.alpha;
  return (
    <A>
      <Img
        src={file("_set/room.webp")}
        style={{
          ...abs,
          left: -124,
          top: -30,
          width: 1328,
          height: 1850,
          transform:
            "translateX(" +
            30 * Math.sin(f * 0.021) +
            "px) scale(" +
            (1.04 + 0.05 * p) +
            ")",
        }}
      />
      <A
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%,#db341724,transparent 49%,#050b0bf5 86%)",
        }}
      />
      {title && (
        <svg
          width="1080"
          height="1110"
          style={{
            ...abs,
            left: -12,
            top: 0,
            transformOrigin: "50% 24%",
            transform: "scale(" + (1 + 0.22 * (1 - entry) + p * 0.04) + ")",
            opacity: prints ? 1 - e((d - 23) / 10) : 1,
          }}
        >
          <text
            textAnchor="middle"
            x="540"
            y={inset ? 586 : 709}
            textLength={title.length < 6 ? 810 : 866}
            lengthAdjust="spacingAndGlyphs"
            fill={cream}
            fontFamily="Six Caps"
            fontSize={inset ? 510 : 690}
            style={{ textShadow: "0 6px 19px #250b09" }}
          >
            {title}
          </text>
        </svg>
      )}
      {prints &&
        prints.map((n, j) => {
          const a = pop(24 + j * 11),
            r = j ? 1 : -1;
          return (
            <div
              key={j}
              style={{
                ...abs,
                top: 200 + j * 36 + (1 - a) * 175,
                left: 97 + j * 505,
                background: paper,
                padding: "10px 10px 38px",
                opacity: a,
                transform:
                  "rotate(" +
                  r * (6 + (1 - a) * 25 + 2 * Math.sin(d * 0.06)) +
                  "deg) scale(" +
                  (0.74 + 0.26 * a) +
                  ")",
                boxShadow: "0 17px 28px #0009",
              }}
            >
              <Img
                src={file(n)}
                style={{
                  display: "block",
                  width: 343,
                  height: 353,
                  objectFit: "cover",
                  objectPosition: "center top",
                }}
              />
            </div>
          );
        })}
      {project.video && (
        <A
          style={{
            transformOrigin: "50% 41%",
            transform:
              "translateY(" + (wide ? 52 : 43) + "px) scale(" + z + ")",
            clipPath: inset ? "inset(34% 19% 24% round 28px)" : undefined,
            WebkitMaskImage: matte ? 'url("' + matte + '")' : undefined,
            WebkitMaskSize: "100% 100%",
          }}
        >
          <V
            transparent={!!project.alpha}
            src={file(project.video)}
            muted
            style={{
              position: "absolute",
              left: inset ? 205 : 0,
              top: inset ? 653 : 0,
              width: inset ? 670 : 1080,
              height: inset ? 807 : 1920,
              objectPosition: inset ? "center 25%" : "center",
              objectFit: "cover",
              filter: "contrast(1.16) brightness(1.11) saturate(.88)",
            }}
          />
        </A>
      )}
      <A
        style={{
          background:
            "linear-gradient(90deg,#080909 0%,transparent 9%,transparent 91%,#080909 100%),linear-gradient(transparent 48%,#08101238 55%,#040d0dd3 78%,#030808 100%)",
        }}
      />
      {cta && (
        <div
          style={{
            ...abs,
            left: 175,
            width: 668,
            top: 1055,
            background: cream,
            color: ink,
            padding: "12px 17px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            boxShadow: "0 8px 18px #0008",
            transform: "rotate(-2deg) scale(" + (0.92 + 0.08 * entry) + ")",
          }}
        >
          {project.avatar && (
            <Img
              src={file(project.avatar)}
              style={{ width: 82, height: 82, borderRadius: 55 }}
            />
          )}
          <div
            style={{
              fontSize: 36,
              fontFamily: "Plus Jakarta Sans",
              flex: 1,
              textAlign: "left",
            }}
          >
            {cta}
          </div>
          {button && (
            <span
              style={{
                background: f >= click ? "#1c4c43" : red,
                color: cream,
                padding: "11px 21px",
                fontSize: 31,
                fontFamily: "Plus Jakarta Sans",
              }}
            >
              {f >= click ? scene.after || "Following" : button}
            </span>
          )}
        </div>
      )}
      {intro && (
        <A
          style={{
            opacity: 0.55 * (1 - e(d / 16)),
            backgroundImage: "radial-gradient(#fff3cc 2px, transparent 3px)",
            backgroundSize: "11px 11px",
          }}
        />
      )}
    </A>
  );
}
function Insert({ scene: q, d, f }) {
  const phone = q.type === "phone",
    w = phone ? 480 : 680,
    k = e((d + 1) / 12);
  const mark = q.rows?.filter((r: any) => r[0] <= f).at(-1);
  return (
    <A
      style={{
        transform:
          "scale(" +
          (1 + 0.035 * Math.sin(0.019 * d) + 0.15 * (1 - e(d / 24))) +
          ") rotate(" +
          (phone ? 0 : -2 + 6 * (1 - k)) +
          "deg)",
      }}
    >
      <Img
        src={file(phone ? "_set/room.webp" : "_set/paper.webp")}
        style={{ ...abs, width: 1350, left: -165, top: -81 }}
      />
      <div
        style={{
          ...abs,
          left: 145,
          width: 730,
          top: phone ? 136 : 236,
          fontSize: 56,
          color: phone ? cream : ink,
        }}
      >
        {q.number}　{q.title}
      </div>
      <div
        style={{
          ...abs,
          top: (phone ? 250 : 350) + 180 * (1 - k),
          left: 506 - w / 2,
          width: w,
          overflow: "hidden",
          borderRadius: phone ? 54 : 0,
          boxShadow:
            "0 0 0 9px " +
            (phone ? "#080808" : cream) +
            ",0 16px 30px #18050399",
          opacity: k,
          transform:
            "scale(" + (phone ? 1 + 0.022 * e((d - 40) / 27) : 1) + ")",
        }}
      >
        {q.image && (
          <Img src={file(q.image)} style={{ width: w, display: "block" }} />
        )}
        {q.clip && (
          <Sequence from={q.start} layout="none">
            <V
              src={file(q.clip)}
              muted
              style={{ width: w, display: "block" }}
            />
          </Sequence>
        )}
        {mark && (
          <div
            style={{
              ...abs,
              left: 7,
              right: 7,
              boxSizing: "border-box",
              top: (mark[1] * w) / q.sourceWidth,
              height: (mark[2] * w) / q.sourceWidth,
              border: "5px solid #ffe69f",
              background: "#ffc34c29",
              boxShadow: "0 0 0 1500px #0006",
              borderRadius: 14,
            }}
          />
        )}
      </div>
      {q.note && (
        <div
          style={{
            ...abs,
            top: q.noteY ?? 760,
            width: 740,
            left: 139,
            fontFamily: "Caveat",
            fontSize: 68,
            color: ink,
            transform: "rotate(-3deg)",
            clipPath: "inset(0 " + 100 * (1 - e(d / 24)) + "% 0 0)",
          }}
        >
          {q.note}
        </div>
      )}
      {q.label && (
        <div
          style={{
            ...abs,
            top: q.labelY ?? 1000,
            left: 8,
            width: 1000,
            opacity: e((d - 14) / 5),
            transform:
              "rotate(-4deg) scale(" + (1 + 0.44 * (1 - e((d - 14) / 7))) + ")",
          }}
        >
          <span
            style={{
              fontSize: 70,
              background: red,
              color: cream,
              padding: "2px 26px 5px",
            }}
          >
            {q.label}
          </span>
        </div>
      )}
    </A>
  );
}
function Film() {
  const f = useCurrentFrame(),
    scene = scenes.filter((s) => s.start <= f).at(-1),
    d = f - scene.start;
  const jump = scene.jump !== false,
    studio = scene.type === "studio";
  return (
    <A
      style={{
        backgroundColor: "#050a09",
        color: cream,
        overflow: "hidden",
        fontFamily: "Anton",
      }}
    >
      {studio ? (
        <Speaker f={f} scene={scene} />
      ) : (
        <Insert f={f} d={d} scene={scene} />
      )}
      <A
        style={{
          background:
            "linear-gradient(transparent 60%,#010c0dd6 76%,#021011f5 93%,#020505)",
        }}
      />
      {jump &&
        d < 12 &&
        [0, 1].map((j) => (
          <div
            key={j}
            style={{
              ...abs,
              left: 100 + j * 745,
              top: 1070 + j * 178 + 55 * e(d / 12),
              display: "grid",
              gridTemplateColumns: "27px 27px 27px",
              opacity: 1 - d / 12,
            }}
          >
            {[cream, red, "transparent", "transparent", cream, red].map(
              (c, i) => (
                <div
                  key={i}
                  style={{
                    background: c,
                    width: 27,
                    height: 27,
                    opacity: (d + i) % 3 === 1 ? 0.12 : 1,
                  }}
                />
              ),
            )}
          </div>
        ))}
      <Caption f={f} studio={studio} />
      {jump && d < 7 && (
        <A
          style={{
            background: "linear-gradient(118deg,#ffad55,#e8653922 66%)",
            opacity: 0.49 * (1 - e(d / 7)),
          }}
        />
      )}
      {project.footer && (
        <Img
          src={file(project.footer)}
          style={{ ...abs, width: 872, left: 68, top: 292 }}
        />
      )}
      {(project.voice || project.video) && (
        <Audio src={file(project.voice || project.video)} />
      )}
      {project.music && (
        <Audio src={file(project.music)} volume={project.gain ?? 0.25} />
      )}
    </A>
  );
}
export const Root = () => (
  <Composition
    id="VelvetNoir"
    component={Film}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={project.duration}
  />
);
