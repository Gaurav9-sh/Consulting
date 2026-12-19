import Image from "next/image";
import type { ClientDTO } from "@/types";

interface ClientsMarqueeProps {
  clients: ClientDTO[];
  clientCountLabel: string;
}

export function ClientsMarquee({
  clients,
  clientCountLabel,
}: ClientsMarqueeProps) {
  if (clients.length === 0) return null;

  // Duplicate list twice for seamless infinite marquee scroll
  const track = [...clients, ...clients];

  return (
    <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-14 dark:border-[#262626] dark:bg-[#141414]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#666666] dark:text-[#A3A3A3]">
              Our Clients
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-3xl">
              Partnering with{" "}
              <span className="inline-block rounded-md bg-[#FFC928] px-2.5 py-0.5 text-[#171717]">
                {clientCountLabel}
              </span>{" "}
              Across the F&amp;B Spectrum
            </h2>
          </div>
          <p className="text-sm text-[#666666] dark:text-[#A3A3A3]">
            From agile QSR startups to iconic national chains
          </p>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFAF7] to-transparent dark:from-[#141414]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFAF7] to-transparent dark:from-[#141414]" />

        <div className="animate-marquee gap-5 px-4">
          {track.map((client, idx) => (
            <div
              key={`${client._id}-${idx}`}
              className="flex h-20 min-w-[200px] shrink-0 items-center justify-center gap-3 rounded-xl border border-[#EAEAEA] bg-white px-6 transition-colors hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1C1C1C]"
            >
              {client.logo && client.logo.trim().startsWith("http") ? (
                <div className="relative h-10 w-28">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    className="object-contain"
                    sizes="112px"
                  />
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF7D9] font-display text-sm font-extrabold text-[#171717] dark:bg-[#FFC928] dark:text-[#171717]">
                    {client.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <div className="font-display text-sm font-bold text-[#171717] dark:text-[#F5F5F4]">
                      {client.name}
                    </div>
                    <div className="text-[11px] text-[#666666] dark:text-[#A3A3A3]">
                      {client.category}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
