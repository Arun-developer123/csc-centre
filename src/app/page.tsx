// app/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CSC Service & Khatu Shyam Ecommerce Store",
  description:
    "Ek clean aur simple platform jahan aap CSC services aur Khatu Shyam related ecommerce products dono access kar sakte hain.",
  keywords: [
    "CSC services",
    "Khatu Shyam ecommerce",
    "Khatu Shyam store",
    "online CSC center",
    "religious products store",
  ],
  openGraph: {
    title: "CSC Service & Khatu Shyam Ecommerce Store",
    description:
      "CSC services aur Khatu Shyam ecommerce store ko ek hi simple platform par explore karein.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const services = [
  {
    title: "CSC Services",
    description:
      "PAN card, Aadhaar update, passport, bill payment, banking, form filling aur other digital services.",
    href: "/csc",
    buttonText: "Explore CSC",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    title: "Khatu Shyam Store",
    description:
      "Khatu Shyam related products like poshak, morpankh, itar, poster, prasad, jewelry aur gift items.",
    href: "/store",
    buttonText: "Visit Store",
    accent: "from-amber-500 to-orange-500",
  },
];

const highlights = [
  "Clean and minimal UI",
  "Dono services clearly separate",
  "Mobile friendly layout",
  "Fast and SEO optimized",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-500">
              Trusted Services
            </p>
            <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
              CSC & Khatu Shyam Store
            </h1>
          </div>

          <div className="hidden sm:block">
            <Link
              href="/contact"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Contact Us
            </Link>
          </div>
        </header>

        <div className="flex flex-1 items-center py-10 sm:py-16">
          <div className="grid w-full gap-10 lg:grid-cols-2 lg:gap-16">
            <section className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
                One place. Two clear services.
              </span>

              <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Choose the service you need without any confusion.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Yeh homepage do alag services ko clearly present karti hai:
                ek taraf CSC digital services, aur dusri taraf Khatu Shyam
                related ecommerce store. Simple navigation, clean layout aur
                direct action buttons ke saath.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/csc"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Go to CSC Services
                </Link>
                <Link
                  href="/store"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  Go to Khatu Shyam Store
                </Link>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                Select karke directly apni required service par ja sakte hain.
              </p>
            </section>

            <section className="grid gap-5">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`h-2 w-20 rounded-full bg-gradient-to-r ${service.accent}`}
                  />
                  <h3 className="mt-5 text-2xl font-bold">{service.title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-6">
                    <Link
                      href={service.href}
                      className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition group-hover:bg-slate-800"
                    >
                      {service.buttonText}
                    </Link>
                  </div>
                </article>
              ))}

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-lg font-semibold">Why this layout works</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Har service ka card separate hai, isliye user ko turant
                  samajh aa jata hai ki kahan click karna hai. Confusion kam
                  hota hai aur conversion better hoti hai.
                </p>
              </div>
            </section>
          </div>
        </div>

        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} CSC Service & Khatu Shyam Store. All rights reserved.
        </footer>
      </section>
    </main>
  );
}