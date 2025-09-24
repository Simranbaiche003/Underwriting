import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FormData } from "../InsuranceForm";
import { Activity, Scale, Heart, FileText, Upload, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface HealthAssessmentStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
  onSave?: () => void; // optional save handler
}

const medicalConditions = [
  "diabetes",
  "hypertension",
  "cancer",
  "heart_disease",
  "kidney_disease",
  "asthma",
  "other",
];

const conditionLabels: Record<string, string> = {
  diabetes: "Diabetes",
  hypertension: "Hypertension",
  cancer: "Cancer",
  heart_disease: "Heart Disease",
  kidney_disease: "Kidney Disease",
  asthma: "Asthma",
  other: "Other",
};

export default function HealthAssessmentStep({
  formData,
  updateFormData,
  onNext,
  onBack,
  onSave,
}: HealthAssessmentStepProps) {
  const { toast } = useToast();
  const [showSurgeryDetails, setShowSurgeryDetails] = useState(formData.pastSurgeries || false);

  // Auto-calculate BMI
  useEffect(() => {
    if (formData.height && formData.weight) {
      const heightInMeters = parseFloat(formData.height) * 0.3048; // feet → meters
      const weightInKg = parseFloat(formData.weight);
      const bmi = weightInKg / (heightInMeters * heightInMeters);
      updateFormData({ bmi: Math.round(bmi * 10) / 10 });
    }
  }, [formData.height, formData.weight, updateFormData]);

  const handleConditionChange = (
    condition: string,
    checked: boolean,
    isFamily: boolean = false
  ) => {
    const fieldName = isFamily ? "familyMedicalHistory" : "preExistingConditions";
    const currentConditions = formData[fieldName] || [];

    if (checked) {
      updateFormData({ [fieldName]: [...currentConditions, condition] });
    } else {
      updateFormData({
        [fieldName]: currentConditions.filter((c) => c !== condition),
      });
    }
  };

  const handleFileUpload = (file: File | null, type: "medical" | "familyMedical") => {
    if (type === "medical") {
      updateFormData({ medicalPdf: file || undefined });
    } else {
      updateFormData({ familyMedicalPdf: file || undefined });
    }
  };

  const handleNext = () => {
    if (!formData.height || !formData.weight || !formData.lifestyle) {
      toast({
        title: "Complete Physical Measurements",
        description: "Please fill in your height, weight, and lifestyle details",
        variant: "destructive",
      });
      return;
    }

    // 🚨 High Risk Block
    if (formData.isSmoker && formData.consumesAlcohol) {
      toast({
        title: "High Risk Detected",
        description: "Since you are both a smoker and consume alcohol, a medical checkup is required.",
        variant: "destructive",
      });
      return;
    }

    // Documents required if conditions selected
    const hasPreExisting = formData.preExistingConditions?.length > 0;
    const hasFamilyHistory = formData.familyMedicalHistory?.length > 0;

    if ((hasPreExisting && !formData.medicalPdf) || (hasFamilyHistory && !formData.familyMedicalPdf)) {
      toast({
        title: "Medical Documents Required",
        description:
          "Please upload medical documents or visit our lab for a health checkup so we can proceed.",
        variant: "destructive",
      });
      return;
    }

    onNext();
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <Activity className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold text-foreground">Health Assessment</h2>
        </div>
        <p className="text-muted-foreground">
          Help us understand your health profile for accurate premium calculation
        </p>
      </div>

      {/* Physical Measurements */}
      <Card className="bg-gradient-card border-0">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            Physical Measurements
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="height">Height (in ft) *</Label>
              <Input
                id="height"
                type="number"
                step="0.1"
                value={formData.height}
                onChange={(e) => updateFormData({ height: e.target.value })}
                placeholder="e.g., 5.8"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="weight">Weight (kg) *</Label>
              <Input
                id="weight"
                type="number"
                value={formData.weight}
                onChange={(e) => updateFormData({ weight: e.target.value })}
                placeholder="e.g., 70"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="bmi">BMI</Label>
              <Input
                id="bmi"
                value={formData.bmi || ""}
                readOnly
                className="mt-1 bg-muted"
                placeholder="Auto-calculated"
              />
              {formData.bmi && (
                <Badge
                  className={`mt-2 ${
                    formData.bmi < 18.5
                      ? "bg-warning"
                      : formData.bmi <= 24.9
                      ? "bg-success"
                      : formData.bmi <= 29.9
                      ? "bg-warning"
                      : "bg-destructive"
                  }`}
                >
                  {formData.bmi < 18.5
                    ? "Underweight"
                    : formData.bmi <= 24.9
                    ? "Normal"
                    : formData.bmi <= 29.9
                    ? "Overweight"
                    : "Obese"}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lifestyle & Habits */}
      <Card className="bg-gradient-card border-0">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Lifestyle & Habits
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <Label className="text-base font-medium">Are you a smoker? *</Label>
                <div className="flex gap-4 mt-2">
                  <Button
                    variant={formData.isSmoker ? "default" : "outline"}
                    onClick={() => updateFormData({ isSmoker: true })}
                    className="flex-1"
                  >
                    Yes
                  </Button>
                  <Button
                    variant={!formData.isSmoker ? "default" : "outline"}
                    onClick={() => updateFormData({ isSmoker: false })}
                    className="flex-1"
                  >
                    No
                  </Button>
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Do you consume alcohol? *</Label>
                <div className="flex gap-4 mt-2">
                  <Button
                    variant={formData.consumesAlcohol ? "default" : "outline"}
                    onClick={() => updateFormData({ consumesAlcohol: true })}
                    className="flex-1"
                  >
                    Yes
                  </Button>
                  <Button
                    variant={!formData.consumesAlcohol ? "default" : "outline"}
                    onClick={() => updateFormData({ consumesAlcohol: false })}
                    className="flex-1"
                  >
                    No
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="lifestyle">Lifestyle Habits *</Label>
              <Select
                value={formData.lifestyle}
                onValueChange={(value) => updateFormData({ lifestyle: value })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select lifestyle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary (No exercise)</SelectItem>
                  <SelectItem value="active">Active (Regular exercise)</SelectItem>
                </SelectContent>
              </Select>

              {/* 🚨 High Risk Badge */}
              {formData.isSmoker && formData.consumesAlcohol && (
                <Badge className="mt-3 bg-destructive text-white">
                  🚨 High Risk – Please come for medical checkup
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Medical History */}
      <Card className="bg-gradient-card border-0">
        <CardContent className="p-6 space-y-6">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Medical History
          </h3>

          {/* Pre-existing Conditions */}
          <div>
            <Label className="text-base font-medium">Do you have any pre-existing medical conditions?</Label>
            <div className="grid gap-2 mt-3 md:grid-cols-2">
              {medicalConditions.map((condition) => (
                <div key={condition} className="flex items-center space-x-2">
                  <Checkbox
                    id={`condition-${condition}`}
                    checked={formData.preExistingConditions?.includes(condition) || false}
                    onCheckedChange={(checked) => handleConditionChange(condition, checked as boolean)}
                  />
                  <Label htmlFor={`condition-${condition}`} className="text-sm">
                    {conditionLabels[condition]}
                  </Label>
                </div>
              ))}
            </div>

            {/* If "other" condition */}
            {formData.preExistingConditions?.includes("other") && (
              <Textarea
                value={formData.customPreExisting || ""}
                onChange={(e) => updateFormData({ customPreExisting: e.target.value })}
                placeholder="Please specify your other medical condition..."
                className="mt-3"
                rows={2}
              />
            )}

            {/* File upload requirement */}
            {formData.preExistingConditions && formData.preExistingConditions.length > 0 && (
              <div className="mt-4 p-4 bg-accent/30 rounded-lg space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Medical Documents (PDF) *
                </Label>
                <Input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileUpload(e.target.files?.[0] || null, "medical")}
                  className="mt-2"
                />

                {!formData.medicalPdf && (
                  <p className="text-xs text-red-600 flex items-center gap-1 mt-2">
                    <AlertTriangle className="h-3 w-3" />
                    If you cannot upload documents, please visit our lab for a checkup so we can proceed.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Family Medical History */}
          <div>
            <Label className="text-base font-medium">Any family history of medical conditions?</Label>
            <div className="grid gap-2 mt-3 md:grid-cols-2">
              {medicalConditions.map((condition) => (
                <div key={condition} className="flex items-center space-x-2">
                  <Checkbox
                    id={`family-${condition}`}
                    checked={formData.familyMedicalHistory?.includes(condition) || false}
                    onCheckedChange={(checked) => handleConditionChange(condition, checked as boolean, true)}
                  />
                  <Label htmlFor={`family-${condition}`} className="text-sm">
                    {conditionLabels[condition]}
                  </Label>
                </div>
              ))}
            </div>

            {formData.familyMedicalHistory && formData.familyMedicalHistory.length > 0 && (
              <div className="mt-4 p-4 bg-accent/30 rounded-lg space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Family Medical Documents (PDF) *
                </Label>
                <Input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileUpload(e.target.files?.[0] || null, "familyMedical")}
                  className="mt-2"
                />

                {!formData.familyMedicalPdf && (
                  <p className="text-xs text-red-600 flex items-center gap-1 mt-2">
                    <AlertTriangle className="h-3 w-3" />
                    If you cannot upload family documents, please visit our lab for a checkup so we can proceed.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Past Surgeries */}
          <div>
            <Label className="text-base font-medium">Have you undergone any surgeries in the past?</Label>
            <div className="flex gap-4 mt-2">
              <Button
                variant={showSurgeryDetails ? "default" : "outline"}
                onClick={() => {
                  setShowSurgeryDetails(true);
                  updateFormData({ pastSurgeries: true });
                }}
                className="flex-1"
              >
                Yes
              </Button>
              <Button
                variant={!showSurgeryDetails ? "default" : "outline"}
                onClick={() => {
                  setShowSurgeryDetails(false);
                  updateFormData({ pastSurgeries: false, surgeryDetails: "" });
                }}
                className="flex-1"
              >
                No
              </Button>
            </div>

            {showSurgeryDetails && (
              <Textarea
                value={formData.surgeryDetails || ""}
                onChange={(e) => updateFormData({ surgeryDetails: e.target.value })}
                placeholder="Please provide details about your past surgeries..."
                className="mt-3"
                rows={3}
              />
            )}
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Navigation */}
      <div className="flex justify-between gap-4">
        <Button variant="outline" onClick={onBack} size="lg" className="px-8">
          Previous
        </Button>
        <div className="flex gap-3">
          {onSave && (
            <Button variant="secondary" onClick={onSave} size="lg" className="px-6">
              Save Details
            </Button>
          )}
          <Button onClick={handleNext} size="lg" className="px-8">
            Submit & Get Recommendations
          </Button>
        </div>
      </div>
    </div>
  );
}
