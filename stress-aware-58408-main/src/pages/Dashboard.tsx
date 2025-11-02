import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, LogOut, Users, GraduationCap, Briefcase } from "lucide-react";
import stressHero from "@/assets/stress-hero.jpg";

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/");
      }
      setLoading(false);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const categories = [
    {
      id: "student",
      title: "Student Assessment",
      description: "Evaluate stress levels for students based on academic and lifestyle factors",
      icon: GraduationCap,
      color: "from-primary to-accent",
    },
    {
      id: "parent",
      title: "Parent Assessment",
      description: "Monitor your child's stress level and well-being",
      icon: Users,
      color: "from-accent to-primary",
    },
    {
      id: "other",
      title: "General Assessment",
      description: "Comprehensive stress evaluation for working and non-working individuals",
      icon: Briefcase,
      color: "from-primary/80 to-accent/80",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div 
        className="h-64 relative"
        style={{
          backgroundImage: `url(${stressHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
        <div className="absolute inset-0 flex items-center justify-between px-8">
          <div>
            <h1 className="text-4xl font-bold text-card mb-2">Stress Assessment Dashboard</h1>
            <p className="text-card/90">Choose your assessment category</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="bg-card/90 backdrop-blur-sm border-card hover:bg-card"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-20 relative z-10 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 hover:border-primary/30"
                onClick={() => navigate(`/assessment/${category.id}`)}
              >
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                <Button variant="ghost" className="w-full group-hover:bg-primary/10">
                  Start Assessment
                </Button>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">How it works</h3>
              <p className="text-sm text-muted-foreground">
                Select your category above, complete the assessment form, and receive personalized stress level analysis with actionable advice to improve your well-being.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
