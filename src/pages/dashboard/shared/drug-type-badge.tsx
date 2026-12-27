import type { TDrugType } from "@/types/batch.type";

import type { IBadgeConfig } from "../point-of-sale/components/drug-item";

const TYPE_CONFIG: Record<TDrugType, IBadgeConfig> = {
  otc: { bg: "#EEF1F5", color: "#5B6474", text: "OTC" },
  pom: { bg: "#F2EEFC", color: "#6941C6", text: "POM" },
};

export function DrugTypeBadge({ type }: { type: TDrugType }) {
  return (
    <p
      className="text-[11px] font-semibold leading-4 rounded-[4px] py-0.75 px-1.5"
      style={{
        backgroundColor: TYPE_CONFIG[type].bg,
        color: TYPE_CONFIG[type].color,
      }}
    >
      {TYPE_CONFIG[type].text}
    </p>
  );
}
