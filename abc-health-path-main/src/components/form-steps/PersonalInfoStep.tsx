import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FormData } from "../InsuranceForm";
import { User, Calendar, Briefcase, Heart, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PersonalInfoStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function PersonalInfoStep({ formData, updateFormData, onNext, onBack }: PersonalInfoStepProps) {
  const { toast } = useToast();

  // Auto-calculate age when date of birth changes
  useEffect(() => {
    if (formData.dateOfBirth) {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        updateFormData({ age: age - 1 });
      } else {
        updateFormData({ age });
      }
    }
  }, [formData.dateOfBirth, updateFormData]);

  const handleNext = () => {
    if (!formData.occupation || !formData.maritalStatus || !formData.annualIncome) {
      toast({
        title: "Complete All Fields",
        description: "Please fill all required fields to proceed",
        variant: "destructive",
      });
      return;
    }

    if (formData.occupation === "other" && !formData.customOccupation) {
      toast({
        title: "Specify Occupation",
        description: "Please specify your occupation details",
        variant: "destructive",
      });
      return;
    }

    onNext();
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <User className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold text-foreground">Personal Information</h2>
        </div>
        <p className="text-muted-foreground">Help us understand your personal details for better insurance recommendations</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Age & Demographics */}
        <Card className="bg-gradient-card border-0">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Age & Demographics
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  value={formData.age || ""}
                  readOnly
                  className="mt-1 bg-muted"
                  placeholder="Auto-calculated from DOB"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Auto-calculated from your date of birth
                </p>
              </div>

              <div>
                <Label htmlFor="maritalStatus">Marital Status *</Label>
                <Select 
                  value={formData.maritalStatus} 
                  onValueChange={(value) => updateFormData({ maritalStatus: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select marital status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single</SelectItem>
                    <SelectItem value="married">Married</SelectItem>
                    <SelectItem value="divorced">Divorced</SelectItem>
                    <SelectItem value="widowed">Widowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Details */}
        <Card className="bg-gradient-card border-0">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Professional Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="occupation">Occupation *</Label>
                <Select 
                  value={formData.occupation} 
                  onValueChange={(value) => updateFormData({ occupation: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select occupation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="desk_work">Desk Work</SelectItem>
                    <SelectItem value="industry_work">Industry Work</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.occupation === "other" && (
                <div>
                  <Label htmlFor="customOccupation">Specify Your Work *</Label>
                  <Textarea
                    id="customOccupation"
                    value={formData.customOccupation || ""}
                    onChange={(e) => updateFormData({ customOccupation: e.target.value })}
                    placeholder="Please describe your work in detail..."
                    className="mt-1"
                    rows={3}
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Information */}
      <Card className="bg-gradient-card border-0">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-success" />
            Financial Information
          </h3>
          
          <div>
            <Label htmlFor="annualIncome">Annual Income *</Label>
            <Select 
              value={formData.annualIncome} 
              onValueChange={(value) => updateFormData({ annualIncome: value })}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select annual income range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="below_3_lakh">Below ₹3 Lakh</SelectItem>
                <SelectItem value="3_to_5_lakh">₹3 - ₹5 Lakh</SelectItem>
                <SelectItem value="5_to_10_lakh">₹5 - ₹10 Lakh</SelectItem>
                <SelectItem value="10_to_20_lakh">₹10 - ₹20 Lakh</SelectItem>
                <SelectItem value="20_to_50_lakh">₹20 - ₹50 Lakh</SelectItem>
                <SelectItem value="above_50_lakh">Above ₹50 Lakh</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">
              This helps us recommend the most suitable insurance coverage for you
            </p>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} size="lg" className="px-8">
          Previous
        </Button>
        <Button onClick={handleNext} size="lg" className="px-8">
          Next Step
        </Button>
      </div>
    </div>
  );
}