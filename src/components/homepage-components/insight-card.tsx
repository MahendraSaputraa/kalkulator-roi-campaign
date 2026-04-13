import { useCampaignStore } from "@/store/use-campaign-store";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { computeResults, generateInsights } from "@/lib/utils";

export default function InsightCard() {
  const { params } = useCampaignStore();
  const results = computeResults(params);
  const insights = generateInsights(results, params);

  return (
    <Card className="shadow-lg ring-gray-100">
      <CardHeader>
        <CardTitle>
          <h1 className="text-Base gap-2 font-bold">Wawasan Utama</h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {insights.map((insight, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 p-5 rounded-[20px] ${insight.bg} ${insight.border}`}
            >
              <div
                className={`w-2.5 h-2.5 rounded-full ${insight.dot} mt-1.5 shrink-0`}
              />
              <p className="text-[15px] text-slate-700 leading-relaxed font-medium">
                {insight.text}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
