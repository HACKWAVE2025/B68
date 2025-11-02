import { useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, XCircle, Home } from "lucide-react";

const Results = () => {
  const { level } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { advice } = location.state || {};

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/");
      }
    };
    checkAuth();
  }, [navigate]);

  const getStressConfig = () => {
    switch (level) {
      case "low":
        return {
          icon: CheckCircle2,
          color: "text-accent",
          bgGradient: "bg-gradient-to-br from-accent/10 to-accent/5",
          title: "Low Stress Level",
          message: "Great job! You're managing stress well.",
        };
      case "medium":
        return {
          icon: AlertCircle,
          color: "text-warning",
          bgGradient: "bg-gradient-to-br from-warning/10 to-warning/5",
          title: "Medium Stress Level",
          message: "Some areas need attention to improve your well-being.",
        };
      case "high":
        return {
          icon: XCircle,
          color: "text-destructive",
          bgGradient: "bg-gradient-to-br from-destructive/10 to-destructive/5",
          title: "High Stress Level",
          message: "It's important to take action to reduce your stress levels.",
        };
      default:
        return {
          icon: AlertCircle,
          color: "text-muted-foreground",
          bgGradient: "bg-secondary",
          title: "Unknown",
          message: "",
        };
    }
  };

  const config = getStressConfig();
  const Icon = config.icon;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className={`p-8 ${config.bgGradient} border-2`}>
          <div className="flex flex-col items-center text-center mb-8">
            <Icon className={`h-24 w-24 ${config.color} mb-4`} />
            <h1 className="text-3xl font-bold mb-2">{config.title}</h1>
            <p className="text-lg text-muted-foreground">{config.message}</p>
          </div>

          {advice && (
            <Card className="p-6 bg-card mb-6">
              <h2 className="text-xl font-semibold mb-4">Personalized Recommendations</h2>
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm text-foreground leading-relaxed">
                  {advice}
                </pre>
              </div>
            </Card>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => navigate("/dashboard")}
            >
              <Home className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
            <Button
              variant="wellness"
              className="flex-1"
              onClick={() => window.location.reload()}
            >
              Take Another Assessment
            </Button>
          </div>
        </Card>

        <Card className="mt-6 p-6 bg-primary/5 border-primary/20">
          <h3 className="font-semibold mb-2">Need Professional Help?</h3>
          <p className="text-sm text-muted-foreground">
            If you're experiencing persistent high stress levels, consider consulting with a mental health professional or counselor for personalized support.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Results;
