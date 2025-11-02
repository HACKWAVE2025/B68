import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ParentFormProps {
  gender: string;
  onSubmit: (data: any) => void;
}

const ParentForm = ({ gender, onSubmit }: ParentFormProps) => {
  const [formData, setFormData] = useState({
    childAge: "",
    childClass: "",
    academicScore: "",
    screenTimeHours: "",
    sleepHours: "",
    socialInteraction: "good",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Parent Assessment Form</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Assess your child's stress level by providing the following information
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="childAge">Child's Age</Label>
          <Input
            id="childAge"
            type="number"
            min="5"
            max="25"
            placeholder="e.g., 15"
            value={formData.childAge}
            onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="childClass">Child's Class/Grade</Label>
          <Input
            id="childClass"
            placeholder="e.g., 10th Grade"
            value={formData.childClass}
            onChange={(e) => setFormData({ ...formData, childClass: e.target.value })}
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
          <Label htmlFor="screenTimeHours">Screen Time (hours/day)</Label>
          <Input
            id="screenTimeHours"
            type="number"
            min="0"
            max="24"
            step="0.5"
            placeholder="e.g., 4"
            value={formData.screenTimeHours}
            onChange={(e) => setFormData({ ...formData, screenTimeHours: e.target.value })}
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
            placeholder="e.g., 8"
            value={formData.sleepHours}
            onChange={(e) => setFormData({ ...formData, sleepHours: e.target.value })}
            required
          />
        </div>

        <div className="space-y-3">
          <Label>Social Interaction with People</Label>
          <RadioGroup
            value={formData.socialInteraction}
            onValueChange={(value) => setFormData({ ...formData, socialInteraction: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="less" id="less" />
              <Label htmlFor="less" className="font-normal cursor-pointer">Less</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="good" id="good" />
              <Label htmlFor="good" className="font-normal cursor-pointer">Good</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="very-often" id="very-often" />
              <Label htmlFor="very-often" className="font-normal cursor-pointer">Very Often</Label>
            </div>
          </RadioGroup>
        </div>

        <Button type="submit" variant="wellness" className="w-full" size="lg">
          Get Stress Analysis
        </Button>
      </form>
    </Card>
  );
};

export default ParentForm;
