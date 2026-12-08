import { siteConfig } from '@/content/site-config';
import { solentPage } from '@/content/seo-pages';

export function PricingSummary({
  heading = 'Pricing',
  note,
}: {
  heading?: string;
  note?: string;
}) {
  return (
    <div>
      <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
        {heading}
      </h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e5e5]">
              <th className="py-3 pr-4 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                <span className="sr-only">Service</span>
              </th>
              <th className="py-3 pr-4 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                What you get
              </th>
              <th className="py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {solentPage.pricingRows.map((row) => (
              <tr key={row.name} className="border-b border-[#e5e5e5]">
                <th className="py-4 pr-4 align-top text-[16px] font-medium text-ink">
                  {row.name}
                </th>
                <td className="py-4 pr-4 align-top text-[16px] font-normal leading-relaxed text-[#444]">
                  {row.what}
                </td>
                <td className="py-4 align-top text-[16px] font-medium text-ink">
                  {row.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[16px] font-normal leading-relaxed text-[#444]">
        {note ?? solentPage.pricingNote} {siteConfig.pricing.sizeLine}
      </p>
    </div>
  );
}
