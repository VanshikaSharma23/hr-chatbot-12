import { MessageSquare, Calendar, FileText, HelpCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import FeatureCard from "@/components/FeatureCard";
import ChatbotPanel from "@/components/ChatbotPanel";

const features = [
  {
    icon: MessageSquare,
    title: "Employee Queries",
    description: "Get instant answers to your HR-related questions 24/7 with our AI-powered assistant.",
  },
  {
    icon: Calendar,
    title: "Leave Information",
    description: "Check leave balances, apply for time off, and track your leave requests easily.",
  },
  {
    icon: FileText,
    title: "Policy Help",
    description: "Access company policies, guidelines, and documentation whenever you need them.",
  },
  {
    icon: HelpCircle,
    title: "HR Support",
    description: "Connect with HR department for personalized assistance and support.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                HR Assistant
              </h2>
              <p className="text-lg text-muted-foreground">
                Get instant answers to your HR questions, manage leave requests, access policies, and connect with your HR team - all in one convenient place.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Additional Info Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl font-semibold mb-4">
                Always Here to Help
              </h3>
              <p className="text-muted-foreground mb-8">
                Our chatbot is available around the clock to assist you with any HR-related inquiries. Simply click the chat icon in the bottom-right corner to get started.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Chatbot Panel */}
      <ChatbotPanel />
    </div>
  );
}
