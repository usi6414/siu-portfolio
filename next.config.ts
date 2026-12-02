import type { NextConfig } from "next";

// 모든 페이지에 적용하는 HTTP 보안 헤더 (웹서버보안프로그래밍 14주차)
const securityHeaders = [
  // 다른 사이트가 이 페이지를 iframe으로 감싸 클릭을 가로채는 것(클릭재킹) 방지
  { key: "X-Frame-Options", value: "DENY" },
  // 브라우저가 파일 형식을 멋대로 추측해 스크립트로 실행하는 것 방지
  { key: "X-Content-Type-Options", value: "nosniff" },
  // 다른 사이트로 이동할 때 주소 전체(경로·검색어)를 넘기지 않음
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // 쓰지 않는 카메라·마이크·위치 권한은 아예 막음
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // 한 번 접속한 브라우저는 앞으로 https로만 접속 (배포 환경에서 효과)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  // 응답에 "X-Powered-By: Next.js"를 붙이지 않아 사용 기술 노출을 줄임
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
