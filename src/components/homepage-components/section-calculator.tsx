import ParameterCard from "./parameter-card";
import PredictionCard from "./prediction-card";
import InsightCard from "./insight-card";

export default function CalculatorSection() {
  return (
    <section id="calculator" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ParameterCard />

          <div className="grid grid-cols-1 gap-6">
            <PredictionCard />
            <InsightCard />
          </div>
        </div>
      </div>
    </section>
  );
}
