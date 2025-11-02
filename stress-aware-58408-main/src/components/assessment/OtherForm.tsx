import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface OtherFormProps {
  gender: string;
  onSubmit: (data: any) => void;
}

const OtherForm = ({ gender, onSubmit }: OtherFormProps) => {
  const [isWorking, setIsWorking] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    age: "",
    height: "",
    weight: "",
    workingHours: "",
    screenTimeHours: "",
    maritalStatus: "single",
    sleepHours: "",
    doesExercise: "no",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, isWorking });
  };

  if (isWorking === null) {
    return (
      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-6">General Assessment</h2>
        <div className="space-y-4">
          <Label className="text-lg">Are you currently working?</Label>
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsWorking(true)}
            >
              Yes
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsWorking(false)}
            >
              No
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-6">
        {isWorking ? "Working Individual" : "Non-Working Individual"} Assessment
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <Input
            id="age"
            type="number"
            min="18"
            max="100"
            placeholder="e.g., 30"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="height">Height (cm)</Label>
          <Input
            id="height"
            type="number"
            min="100"
            max="250"
            placeholder="e.g., 170"
            value={formData.height}
            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="weight">Weight (kg)</Label>
          <Input
            id="weight"
            type="number"
            min="30"
            max="200"
            placeholder="e.g., 70"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
            required
          />
        </div>

        {isWorking && (
          <div className="space-y-2">
            <Label htmlFor="workingHours">Working Hours per Day</Label>
            <Input
              id="workingHours"
              type="number"
              min="0"
              max="24"
              step="0.5"
              placeholder="e.g., 8"
              value={formData.workingHours}
              onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
              required
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="screenTimeHours">Screen Time (hours/day)</Label>
          <Input
            id="screenTimeHours"
            type="number"
            min="0"
            max="24"
            step="0.5"
            placeholder="e.g., 6"
            value={formData.screenTimeHours}
            onChange={(e) => setFormData({ ...formData, screenTimeHours: e.target.value })}
            required
          />
        </div>

        <div className="space-y-3">
          <Label>Marital Status</Label>
          <RadioGroup
            value={formData.maritalStatus}
            onValueChange={(value) => setFormData({ ...formData, maritalStatus: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="single" id="single" />
              <Label htmlFor="single" className="font-normal cursor-pointer">Single</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="married" id="married" />
              <Label htmlFor="married" className="font-normal cursor-pointer">Married</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="divorced" id="divorced" />
              <Label htmlFor="divorced" className="font-normal cursor-pointer">Divorced</Label>
            </div>
          </RadioGroup>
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

        <div className="space-y-3">
          <Label>Do you exercise regularly?</Label>
          <RadioGroup
            value={formData.doesExercise}
            onValueChange={(value) => setFormData({ ...formData, doesExercise: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="exercise-yes" />
              <Label htmlFor="exercise-yes" className="font-normal cursor-pointer">Yes</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="exercise-no" />
              <Label htmlFor="exercise-no" className="font-normal cursor-pointer">No</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsWorking(null)}
          >
            Back
          </Button>
          <Button type="submit" variant="wellness" className="flex-1" size="lg">
            Get Stress Analysis
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default OtherForm;
