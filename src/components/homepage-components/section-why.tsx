import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calculator, TrendingUp, BarChart3 } from "lucide-react";

export default function WhySection() {
  const features = [
    {
      id: 1,
      title: "Perhitungan Real-Time",
      description:
        "Lihat secara langsung bagaimana perubahan parameter kampanye Anda mempengaruhi pendapatan, keuntungan, dan ROI dengan kalkulator dinamis kami.",
      icon: <Calculator className="w-6 h-6 text-white" />,
      iconBg: "bg-gradient-to-br  from-cyan-400 via-indigo-500 to-primary",
    },
    {
      id: 2,
      title: "Wawasan Berbasis Data",
      description:
        "Dapatkan rekomendasi yang dapat ditindaklanjuti berdasarkan metrik kampanye Anda untuk mengoptimalkan kinerja dan memaksimalkan profitabilitas.",
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      iconBg: "bg-gradient-to-br  from-cyan-400 via-indigo-500 to-primary",
    },
    {
      id: 3,
      title: "Optimalkan Pengeluaran Iklan",
      description:
        "Temukan keseimbangan sempurna antara pengeluaran iklan dan hasil. Identifikasi CPR optimal untuk bisnis Anda.",
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      iconBg: "bg-gradient-to-br from-cyan-400 via-indigo-500 to-primary",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-muted/50">
      <div className="container  mx-auto px-6 ">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Mengapa Menggunakan AdForecast Pro?
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Buat keputusan yang tepat dengan prediksi real-time dan wawasan yang
            dapat ditindaklanjuti untuk kampanye produk digital Anda.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card
              key={feature.id}
              className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 gap-2 rounded-2xl bg-white"
            >
              <CardHeader className="2xl:pb-4 pb-2  px-6">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${feature.iconBg}`}
                >
                  {feature.icon}
                </div>
                <CardTitle className="2xl:text-xl text-base font-bold text-slate-900">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="lg:px-6 ">
                <p className="text-slate-500 leading-relaxed text-xs 2xl:text-base">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
