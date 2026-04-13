import type { CampaignParams, CampaignResults } from "@/types/campaign-types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (val: number | "") => {
  if (val === "") return `Rp 0`;

  const isNegative = val < 0;
  const absValue = Math.abs(val);

  const formatted = new Intl.NumberFormat("id-ID").format(absValue);

  return isNegative ? `-Rp${formatted}` : `Rp${formatted}`;
};

export function formatToPercent(value: number, decimals = 1): string {
  if (value === 0) return "0";
  return `${value.toFixed(decimals)}%`;
}

export const computeResults = (params: CampaignParams): CampaignResults => {
  const jumlahResults =
    params.cpr > 0 ? params.pengeluaranBulanan / params.cpr : 0;
  const pendapatan = jumlahResults * params.nilaiPesanan;
  const pendapatanPerResult = params.nilaiPesanan;
  const keuntungan = pendapatan - params.pengeluaranBulanan;
  const roi =
    params.pengeluaranBulanan > 0
      ? (keuntungan / params.pengeluaranBulanan) * 100
      : 0;
  const marginPerResult = params.nilaiPesanan - params.cpr;
  const cprTarget = params.hargaProduk * 0.3;

  return {
    pendapatanPerResult,
    jumlahResults,
    pendapatan,
    keuntungan,
    roi,
    marginPerResult,
    cprTarget,
  };
};

export function generateInsights(
  results: CampaignResults,
  params: CampaignParams,
) {
  const insights = [];
  const purple = {
    bg: "bg-[#f8f7fd]",
    border: "border border-[#f1effc]",
    dot: "bg-[#5c56e5]",
  };
  const teal = {
    bg: "bg-[#f0fafa]",
    border: "border border-[#e6f5f5]",
    dot: "bg-[#00c5cd]",
  };

  // Insight 1: status ROI
  if (results.roi >= 100) {
    insights.push({
      ...purple,
      text: `Kampanye berjalan profitabel dengan ROI ${results.roi.toFixed(1)}%. Pertahankan strategi saat ini.`,
    });
  } else if (results.roi >= 0) {
    insights.push({
      ...purple,
      text: `Kampanye perlu optimasi. ROI saat ini ${results.roi.toFixed(1)}% — fokus pada pengurangan CPR atau peningkatan nilai pesanan.`,
    });
  } else {
    insights.push({
      ...purple,
      text: `Kampanye merugi dengan ROI ${results.roi.toFixed(1)}%. Segera evaluasi CPR dan nilai pesanan.`,
    });
  }

  // Insight 2: CPR vs target
  const cprSelisih = params.cpr - results.cprTarget;
  if (cprSelisih > 0) {
    insights.push({
      ...teal,
      text: `CPR kamu (${formatCurrency(params.cpr)}) masih ${formatCurrency(cprSelisih)} di atas target ideal (${formatCurrency(results.cprTarget)}). Menurunkan CPR akan langsung meningkatkan profitabilitas.`,
    });
  } else {
    insights.push({
      ...teal,
      text: `CPR kamu (${formatCurrency(params.cpr)}) sudah di bawah target ideal ${formatCurrency(results.cprTarget)}. Efisiensi iklan kamu bagus!`,
    });
  }

  // Insight 3: ringkasan hasil
  insights.push({
    ...purple,
    text: `Dengan budget ${formatCurrency(params.pengeluaranBulanan)}, kamu dapat menghasilkan sekitar ${Math.floor(results.jumlahResults)} results. Setiap result menghasilkan margin ${formatCurrency(results.marginPerResult)}.`,
  });

  return insights;
}
