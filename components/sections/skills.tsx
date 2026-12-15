const layers = [
  { name: "Interface", items: "React, Next.js, Vite, Redux Toolkit, Tailwind CSS, React Native with Expo" },
  { name: "Services", items: "Go with Gin, goroutines and channels, Node.js, Python with FastAPI, REST, background workers" },
  { name: "Money and identity", items: "Razorpay, Paytm, PayU, DigiLocker e-KYC, Aadhaar e-Sign, JWT, Keycloak, RBAC" },
  { name: "Data", items: "PostgreSQL, MySQL, MongoDB, SQLite, Prisma, GORM" },
  { name: "Infrastructure", items: "AWS ECS, ECR, RDS, S3, SNS, Route 53, Docker, CI/CD" },
]

export function SkillsSection() {
  return (
    <section id="stack" className="at-container pb-24 sm:pb-32">
      <h2 className="mb-10 font-display text-[clamp(40px,4.6vw,56px)] leading-none">What I build with</h2>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {layers.map((l) => (
          <li key={l.name} className="rounded-2xl border border-hairline bg-night-3 p-7">
            <h3 className="mb-3.5 text-[15px] font-medium text-champagne">{l.name}</h3>
            <p className="text-[15px] leading-[1.65] text-smoke">{l.items}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
