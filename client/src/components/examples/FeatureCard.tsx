import FeatureCard from "../FeatureCard";
import { MessageSquare } from "lucide-react";

export default function FeatureCardExample() {
  return (
    <div className="p-8">
      <FeatureCard
        icon={MessageSquare}
        title="Employee Queries"
        description="Get instant answers to your HR-related questions 24/7 with our AI-powered assistant."
      />
    </div>
  );
}
