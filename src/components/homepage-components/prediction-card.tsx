import {
  Calculator,
  ChartColumn,
  DollarSign,
  Target,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { computeResults, formatCurrency, formatToPercent } from "@/lib/utils";
import { useCampaignStore } from "@/store/use-campaign-store";

export default function PredictionCard() {
  const { params } = useCampaignStore();

  const results = computeResults(params);

  console.log(results);

  return (
    <Card className="shadow-lg ring-gray-100 bg-linear-to-br  from-primary/10 via-indigo-50 to-cyan-50">
      <CardHeader>
        <CardTitle className="grid grid-cols-1 gap-2">
          <h1 className="text-xl flex items-center gap-2 font-bold">
            <ChartColumn className="text-cyan-500" />
            Hasil Prediksi
          </h1>
          <p className="text-sm font-normal text-gray-500">
            Berdasarkan parameter kampanye anda
          </p>
        </CardTitle>
      </CardHeader>
      <CardContent className="gap-6 grid grid-cols-1">
        {/* Main ROI Card (Gradient) */}
        <Card className="bg-linear-to-br from-[#5a4add] to-[#00c5cd] border-none rounded-3xl shadow-md overflow-hidden">
          <CardContent className=" relative">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[14px] font-medium text-white/90 mb-1">
                  Laba atas Investasi (ROI)
                </p>
                <h3 className="text-[44px] leading-tight font-bold text-white mb-1 tracking-tight">
                  {formatToPercent(results.roi) || "0"}
                </h3>
                <p className="text-[14px] font-medium text-white/90">
                  Perlu Optimasi
                </p>
              </div>
              <TrendingUp className="w-5 h-5 text-white mt-1" strokeWidth={2} />
            </div>
          </CardContent>
        </Card>

        {/* Card Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Card: Pendapatan */}
          <Card className="border-none ring-gray-100 shadow-sm  py-4 2xl:py-6 bg-white/80 backdrop-blur-sm">
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign
                  className="w-5 h-5 text-[#12b9a3]"
                  strokeWidth={2.5}
                />
                <p className="text-sm text-gray-500 font-semibold">
                  Pendapatan
                </p>
              </div>
              <p className="text-xl sm:text-xl 2xl:text-2xl font-bold text-slate-900">
                {formatCurrency(results.pendapatan) || "0"}
              </p>
            </CardContent>
          </Card>

          {/* Card: Keuntungan */}
          <Card className="border-none ring-gray-100 shadow-sm  py-4 2xl:py-6 bg-white/80 backdrop-blur-sm">
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp
                  className="w-5 h-5 text-[#5c56e5]"
                  strokeWidth={2.5}
                />
                <p className="text-sm text-gray-500 font-semibold">
                  Keuntungan
                </p>
              </div>
              <p className="text-xl sm:text-xl 2xl:text-2xl font-bold text-[#e11d48]">
                {formatCurrency(results.keuntungan) || "0"}
              </p>
            </CardContent>
          </Card>

          {/* Card: Jumlah Results */}
          <Card className="border-none ring-gray-100 shadow-sm  py-4 2xl:py-6 bg-white/80 backdrop-blur-sm">
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-[#8b5cf6]" strokeWidth={2.5} />
                <p className="text-sm text-gray-500 font-semibold">
                  Jumlah Results
                </p>
              </div>
              <p className="text-xl sm:text-xl 2xl:text-2xl font-bold text-slate-900">
                {Math.round(results.jumlahResults) || "0"}
              </p>
            </CardContent>
          </Card>

          {/* Card: CPR Target */}
          <Card className="border-none ring-gray-100 shadow-sm  py-4 2xl:py-6 bg-white/80 backdrop-blur-sm">
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <Calculator
                  className="w-5 h-5 text-[#14b8a6]"
                  strokeWidth={2.5}
                />
                <p className="text-sm text-gray-500 font-semibold">
                  CPR Target
                </p>
              </div>
              <p className="text-xl sm:text-xl 2xl:text-2xl font-bold text-slate-900">
                {formatCurrency(results.cprTarget) || "0"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Card */}
        <Card className="border-none ring-0 shadow-sm  bg-white/80 backdrop-blur-sm">
          <CardContent>
            <div className="flex sm:flex-row flex-col sm:justify-between gap-4 sm:items-end">
              <div>
                <p className="text-sm text-gray-500 font-semibold mb-1">
                  Pendapatan per Result
                </p>
                <p className="text-3xl font-bold text-slate-900 leading-tight">
                  {formatCurrency(results.pendapatanPerResult) || "0"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 font-semibold mb-1">
                  Margin per Result
                </p>
                <p className="text-xl font-bold text-[#e11d48] leading-tight">
                  {formatCurrency(results.marginPerResult) || "0"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
