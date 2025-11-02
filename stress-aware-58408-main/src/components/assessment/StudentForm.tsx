import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface StudentFormProps {
  gender: string;
  onSubmit: (data: any) => void;
}

const StudentForm = ({ gender, onSubmit }: StudentFormProps) => {
  const [formData, setFormData] = useState({
    studentClass: "",
    sleepHours: "",
    academicScore: "",
    socialMediaHours: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Student Assessment Form</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="studentClass">Class/Grade</Label>
          <Input
            id="studentClass"
            placeholder="e.g., 10th Grade"
            value={formData.studentClass}
            onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="sleepHours">Average Sleep Hours per Night</Label>
          <Input
            id="sleepHours"
            type="number"
            min="0"
            max="24"
            step="0.5"
            placeholder="e.g., 7"
            value={formData.sleepHours}
            onChange={(e) => setFormData({ ...formData, sleepHours: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="academicScore">Academic Score/Percentage</Label>
          <Input
            id="academicScore"
            type="number"
            min="0"
            max="100"
            placeholder="e.g., 85"
            value={formData.academicScore}
            onChange={(e) => setFormData({ ...formData, academicScore: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="socialMediaHours">Social Media Usage (hours/day)</Label>
          <Input
            id="socialMediaHours"
            type="number"
            min="0"
            max="24"
            step="0.5"
            placeholder="e.g., 3"
            value={formData.socialMediaHours}
            onChange={(e) => setFormData({ ...formData, socialMediaHours: e.target.value })}
            required
          />
        </div>

        <Button type="submit" variant="wellness" className="w-full" size="lg">
          Get Stress Analysis
        </Button>
      </form>
    </Card>
  );
};

export default StudentForm;
