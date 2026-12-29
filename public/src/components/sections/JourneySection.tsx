import { CERTIFICATIONS, LEADERSHIP_ROLES, PROFILE } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section id="journey" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-matcha-600 mb-1">
          04 / Impact &amp; Credentials
        </p>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight">
          Leadership, IP &amp; Certifications
        </h2>
      </div>

      <div className="grid md:grid-cols-12 gap-5">
        <div className="md:col-span-5 bento-card bg-gradient-to-br from-blush-500 via-blush-400 to-matcha-500 text-white rounded-3xl p-6 flex flex-col justify-between shadow-md">
          <div>
            <span className="inline-block px-2.5 py-1 rounded-full bg-white/20 font-mono text-[11px] font-semibold mb-4">
              Registered Software IP
            </span>
            <h3 className="font-display font-extrabold text-2xl leading-tight">
              Government of India Software Copyright
            </h3>
            <p className="text-blush-50 text-sm mt-2">
              Official registration for the AI-Powered GitHub README Generator.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/25 flex items-center justify-between font-mono text-xs">
            <span>REG. NO.</span>
            <span className="px-2.5 py-1 rounded-lg bg-white text-blush-700 font-bold">
              {PROFILE.copyrightId}
            </span>
          </div>
        </div>

        <div className="md:col-span-7 bento-card bg-white border border-stone-200/80 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-lg text-stone-900">Campus Leadership</h3>
            <span className="font-mono text-xs text-stone-400">04 Roles</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {LEADERSHIP_ROLES.map((role) => (
              <div
                key={role.title}
                className={`p-3.5 rounded-2xl border ${
                  role.tone === "blush"
                    ? "bg-blush-50/70 border-blush-100"
                    : "bg-matcha-50/70 border-matcha-200/70"
                }`}
              >
                <p className="font-display font-bold text-sm text-stone-900">{role.title}</p>
                <p
                  className={`text-xs font-medium mt-0.5 ${
                    role.tone === "blush" ? "text-blush-700" : "text-matcha-700"
                  }`}
                >
                  {role.org}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-12 bento-card bg-white border border-stone-200/80 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-lg text-stone-900">Verified Certifications</h3>
            <span className="font-mono text-xs text-stone-400">05 Credentials</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className={`p-3.5 rounded-2xl bg-cream border flex flex-col justify-between ${
                  cert.tone === "blush" ? "border-blush-100" : "border-matcha-100"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-semibold uppercase ${
                    cert.tone === "blush" ? "text-blush-600" : "text-matcha-700"
                  }`}
                >
                  {cert.issuer}
                </span>
                <p className="text-xs font-semibold text-stone-800 mt-1.5">{cert.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
