"use client"

import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import { profile } from "@/lib/profile"

// 날아오는 박쥐(위치 · 크기 · 출발 시각 · 기울기)
const BATS = [
  { x: "-38vw", y: "-30vh", s: 2.6, d: 0.35, r: -18 },
  { x: "34vw", y: "-26vh", s: 2.2, d: 0.5, r: 14 },
  { x: "-30vw", y: "28vh", s: 1.9, d: 0.65, r: -8 },
  { x: "40vw", y: "24vh", s: 2.8, d: 0.75, r: 20 },
  { x: "-6vw", y: "-40vh", s: 1.6, d: 0.9, r: 4 },
  { x: "10vw", y: "38vh", s: 2.1, d: 1.0, r: -12 },
]

type Vars = CSSProperties & Record<`--${string}`, string | number>

// 홈 첫 화면 연출: 어두운 동굴 끝의 금빛이 커지고 박쥐들이 날아 나온 뒤, 빛이 걷히면 로그인 박스(children)가 나타납니다.
// 클릭하면 바로 건너뛸 수 있고, "동작 줄이기" 설정을 켠 사용자에게는 연출 없이 카드만 보여줍니다.
export function HeroGate({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false)
  const [skipped, setSkipped] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative mx-auto w-full max-w-md">
      {!done && (
        <div
          className="cave"
          aria-hidden
          style={{ "--bat": `url(${profile.avatar.src})` } as Vars}
          onClick={() => {
            setSkipped(true)
            setDone(true)
          }}
        >
          <div className="cave-light" />
          {BATS.map((b, i) => (
            <span
              key={i}
              className="cave-bat"
              style={{ "--x": b.x, "--y": b.y, "--s": b.s, "--d": `${b.d}s`, "--r": `${b.r}deg` } as Vars}
            >
              <span className="cave-bat-wing" />
            </span>
          ))}
        </div>
      )}
      <div className="gate-card" data-skip={skipped || done || undefined}>
        {children}
      </div>
    </div>
  )
}
