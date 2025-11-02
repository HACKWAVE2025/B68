import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import StudentForm from "@/components/assessment/StudentForm";
import ParentForm from "@/components/assessment/ParentForm";
import OtherForm from "@/components/assessment/OtherForm";
import { useToast } from "@/hooks/use-toast";

const Assessment = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [gender, setGender] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/");
      }
    };
    checkAuth();
  }, [navigate]);

  const calculateStressLevel = (data: any, category: string): { level: string; advice: string } => {
    let stressScore = 0;
    let advice = "";

    if (category === "student") {
      const sleepHours = parseFloat(data.sleepHours);
      const socialMediaHours = parseFloat(data.socialMediaHours);
      const academicScore = parseFloat(data.academicScore);

      // Sleep analysis (recommended: 8-10 hours for students)
      if (sleepHours < 7) stressScore += 25;
      else if (sleepHours < 8) stressScore += 15;
      else if (sleepHours > 10) stressScore += 10;

      // Social media usage (recommended: less than 2 hours)
      if (socialMediaHours > 4) stressScore += 30;
      else if (socialMediaHours > 2) stressScore += 20;

      // Academic performance
      if (academicScore < 60) stressScore += 25;
      else if (academicScore < 75) stressScore += 15;

      // Generate advice
      advice = "Student Wellness Recommendations:\n\n";
      if (sleepHours < 8) {
        advice += "• Aim for 8-10 hours of sleep per night for optimal cognitive function and stress management.\n";
      }
      if (socialMediaHours > 2) {
        advice += "• Reduce social media usage to less than 2 hours daily to improve focus and mental health.\n";
      }
      if (academicScore < 75) {
        advice += "• Consider seeking academic support or tutoring to reduce performance-related stress.\n";
      }
      advice += "• Practice regular breaks during study sessions (Pomodoro technique).\n";
      advice += "• Engage in physical activities for at least 30 minutes daily.\n";
    } else if (category === "parent") {
      const sleepHours = parseFloat(data.sleepHours);
      const screenTimeHours = parseFloat(data.screenTimeHours);
      const academicScore = parseFloat(data.academicScore);
      const childAge = parseInt(data.childAge);

      // Sleep analysis based on age
      const recommendedSleep = childAge <= 12 ? 10 : 9;
      if (sleepHours < recommendedSleep - 1) stressScore += 25;
      else if (sleepHours < recommendedSleep) stressScore += 15;

      // Screen time (recommended: less than 2 hours)
      if (screenTimeHours > 4) stressScore += 30;
      else if (screenTimeHours > 2) stressScore += 20;

      // Social interaction
      if (data.socialInteraction === "less") stressScore += 20;

      // Academic score
      if (academicScore < 60) stressScore += 25;
      else if (academicScore < 75) stressScore += 15;

      advice = "Child Wellness Recommendations:\n\n";
      if (sleepHours < recommendedSleep) {
        advice += `• Ensure your child gets ${recommendedSleep} hours of sleep per night for their age group.\n`;
      }
      if (screenTimeHours > 2) {
        advice += "• Limit screen time to 2 hours or less per day, excluding educational use.\n";
      }
      if (data.socialInteraction === "less") {
        advice += "• Encourage more social activities and peer interactions for emotional development.\n";
      }
      advice += "• Create a balanced schedule with time for studies, play, and family bonding.\n";
      advice += "• Monitor academic pressure and ensure a supportive home environment.\n";
    } else if (category === "other") {
      const sleepHours = parseFloat(data.sleepHours);
      const screenTimeHours = parseFloat(data.screenTimeHours);
      const height = parseFloat(data.height);
      const weight = parseFloat(data.weight);
      
      // BMI calculation
      const bmi = weight / ((height / 100) ** 2);

      // Sleep analysis (recommended: 7-9 hours)
      if (sleepHours < 6) stressScore += 30;
      else if (sleepHours < 7) stressScore += 20;
      else if (sleepHours > 9) stressScore += 10;

      // Screen time
      if (screenTimeHours > 8) stressScore += 25;
      else if (screenTimeHours > 6) stressScore += 15;

      // Working hours (if applicable)
      if (data.isWorking && parseFloat(data.workingHours) > 10) {
        stressScore += 25;
      } else if (data.isWorking && parseFloat(data.workingHours) > 8) {
        stressScore += 15;
      }

      // Exercise
      if (data.doesExercise === "no") stressScore += 20;

      // BMI analysis
      if (bmi < 18.5 || bmi > 30) stressScore += 20;
      else if (bmi > 25) stressScore += 10;

      advice = "General Wellness Recommendations:\n\n";
      if (sleepHours < 7) {
        advice += "• Prioritize 7-9 hours of quality sleep each night for optimal health.\n";
      }
      if (screenTimeHours > 6) {
        advice += "• Reduce screen time, especially before bedtime, to improve sleep quality.\n";
      }
      if (data.doesExercise === "no") {
        advice += "• Incorporate at least 30 minutes of moderate exercise 5 times per week.\n";
        advice += "• Consider activities like walking, swimming, yoga, or cycling.\n";
      }
      if (data.isWorking && parseFloat(data.workingHours) > 8) {
        advice += "• Maintain work-life balance by setting boundaries on working hours.\n";
      }
      if (bmi < 18.5) {
        advice += "• Your BMI suggests you may be underweight. Consult a nutritionist for a healthy diet plan.\n";
      } else if (bmi > 25) {
        advice += "• Your BMI indicates you may be overweight. Focus on balanced nutrition and regular exercise.\n";
      }
      advice += "• Practice stress-reduction techniques like meditation or deep breathing.\n";
      advice += "• Stay hydrated and maintain a balanced diet rich in fruits and vegetables.\n";
    }

    // Determine stress level
    let level = "low";
    if (stressScore > 60) level = "high";
    else if (stressScore > 30) level = "medium";

    return { level, advice };
  };

  const handleSubmit = async (data: any) => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { level, advice } = calculateStressLevel(data, category || "");

      const { error } = await supabase.from("stress_assessments").insert({
        user_id: user.id,
        category: category || "",
        gender,
        stress_level: level,
        assessment_data: data,
        advice,
      });

      if (error) throw error;

      navigate(`/results/${level}`, { state: { advice, data, category, gender } });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    if (!gender) {
      return (
        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-6">Select Your Gender</h2>
          <RadioGroup value={gender} onValueChange={setGender}>
            <div className="flex items-center space-x-2 p-4 rounded-lg hover:bg-secondary cursor-pointer">
              <RadioGroupItem value="male" id="male" />
              <Label htmlFor="male" className="flex-1 cursor-pointer">Male</Label>
            </div>
            <div className="flex items-center space-x-2 p-4 rounded-lg hover:bg-secondary cursor-pointer">
              <RadioGroupItem value="female" id="female" />
              <Label htmlFor="female" className="flex-1 cursor-pointer">Female</Label>
            </div>
          </RadioGroup>
        </Card>
      );
    }

    if (category === "student") {
      return <StudentForm gender={gender} onSubmit={handleSubmit} />;
    } else if (category === "parent") {
      return <ParentForm gender={gender} onSubmit={handleSubmit} />;
    } else if (category === "other") {
      return <OtherForm gender={gender} onSubmit={handleSubmit} />;
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => gender ? setGender("") : navigate("/dashboard")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        {renderForm()}
      </div>
    </div>
  );
};

export default Assessment;
