import Image from "next/image"
import { profile } from "@/lib/profile"

// 헤더 · 소개 · 홈에서 쓰는 동그란 프로필 이미지
export function Avatar({ size, className = "" }: { size: number; className?: string }) {
  const { src, tint } = profile.avatar
  const frame = `relative block shrink-0 overflow-hidden rounded-full bg-brand-100 ${className}`

  if (tint) {
    // 이미지를 마스크로 써서, 원본의 밝은(흰) 부분만 브랜드 색으로 보이게 합니다.
    return (
      <span role="img" aria-label={`${profile.name} 프로필`} className={frame} style={{ width: size, height: size }}>
        <span
          className="absolute inset-0 bg-brand-600"
          style={{
            maskImage: `url(${src})`,
            WebkitMaskImage: `url(${src})`,
            maskMode: "luminance",
            maskSize: "cover",
            WebkitMaskSize: "cover",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
      </span>
    )
  }

  return (
    <span className={frame} style={{ width: size, height: size }}>
      <Image src={src} alt={`${profile.name} 프로필`} fill sizes={`${size * 2}px`} className="object-cover" />
    </span>
  )
}
