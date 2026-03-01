import FeatureCard from "./FeatureCard";
import "./Features.css";

function Features() {
  return (
    <section className="features">
      <FeatureCard
        title="Track Your Carbon Footprint"
        desc="Measure your transport emissions easily."
        icon="🌍"
      />
      <FeatureCard
        title="Eco-Friendly Travel Options"
        desc="Choose greener alternatives."
        icon="🚴"
      />
      <FeatureCard
        title="Compare Emissions"
        desc="Compare transport modes instantly."
        icon="📊"
      />
      <FeatureCard
        title="Earn Green Points"
        desc="Get rewards for eco travel."
        icon="🌱"
      />
    </section>
  );
}

export default Features;