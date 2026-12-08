import {
  REALISTIC_WEBSITE_BLUEPRINTS,
  type WebsitePreviewBlueprint,
} from '@/data/services/service-structure-data';
import Image from 'next/image';
import Link from 'next/link';

interface WebsitePreviewGridProps {
  blueprints?: (WebsitePreviewBlueprint & { previewImage?: string })[];
  compact?: boolean;
}

const WebsitePreviewGrid = ({
  blueprints = REALISTIC_WEBSITE_BLUEPRINTS,
  compact = false,
}: WebsitePreviewGridProps) => {
  return (
    <div
      className={
        compact
          ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'
      }>
      {blueprints.map((item) => (
        <Link
          key={item.id}
          href={item.serviceHref}
          className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 group flex flex-col justify-between overflow-hidden rounded-[20px] border bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
          {/* Realistic Browser Window Preview */}
          <div className="bg-background-3 dark:bg-background-9 border-b-stroke-2 dark:border-b-stroke-7 border-b p-3">
            <div className="dark:bg-background-8 overflow-hidden rounded-xl border border-black/5 bg-white shadow-xs dark:border-white/10">
              {/* Browser Chrome Bar */}
              <div className="border-b-stroke-2 dark:border-b-stroke-7 flex items-center justify-between border-b px-3 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-rose-400" />
                  <span className="size-2 rounded-full bg-amber-400" />
                  <span className="size-2 rounded-full bg-emerald-400" />
                </div>
                <span className="bg-background-3 dark:bg-background-9 text-secondary/60 dark:text-accent/60 max-w-[180px] truncate rounded-full px-2.5 py-0.5 text-[10px] font-medium">
                  {item.domainLabel}
                </span>
                <span className="text-secondary/40 text-[10px]">HTTPS</span>
              </div>

              {/* Live Website Screenshot Preview */}
              <div className="space-y-2.5 p-2.5">
                {item.previewImage ? (
                  <div className="bg-background-3 dark:bg-background-9 overflow-hidden rounded-lg border border-black/5 dark:border-white/10">
                    <Image
                      src={item.previewImage}
                      alt={`${item.title} — VelloreMedia Live Preview`}
                      width={720}
                      height={440}
                      className="h-[175px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div
                    className="space-y-1.5 rounded-lg p-3"
                    style={{ backgroundColor: `${item.accentHex}14` }}>
                    <span
                      className="inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold"
                      style={{ backgroundColor: `${item.accentHex}24`, color: item.accentHex }}>
                      {item.badgeText}
                    </span>
                    <p className="text-secondary dark:text-accent line-clamp-1 text-xs font-semibold">
                      {item.heroHeading}
                    </p>
                  </div>
                )}

                {/* Mini Site Feature Tags */}
                <div className="grid grid-cols-3 gap-1.5">
                  {item.stats.map((stat) => (
                    <div
                      key={stat}
                      className="bg-background-3 dark:bg-background-9 text-secondary/75 dark:text-accent/75 truncate rounded-md px-2 py-1.5 text-center text-[9px] font-medium">
                      {stat}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
            <div className="min-w-0">
              <p className="text-tagline-1 text-secondary dark:text-accent truncate font-semibold">
                {item.title}
              </p>
              <p className="text-tagline-3 text-secondary/65 dark:text-accent/65 truncate">
                {item.subtitle}
              </p>
            </div>
            <span
              className="text-primary-500 bg-primary-500/10 group-hover:bg-primary-500 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors group-hover:text-white"
              aria-hidden="true">
              ↗
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default WebsitePreviewGrid;
