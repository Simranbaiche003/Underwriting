import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Shield, CheckCircle } from "lucide-react";
import KYCVerificationStep from "./form-steps/KYCVerificationStep";
import PersonalInfoStep from "./form-steps/PersonalInfoStep";
import NomineeDetailsStep from "./form-steps/NomineeDetailsStep";
import InsurancePreferenceStep from "./form-steps/InsurancePreferenceStep";
import HealthAssessmentStep from "./form-steps/HealthAssessmentStep";
import RecommendationStep from "./form-steps/RecommendationStep";

export interface FormData {
  // KYC Data
  fullName: string;
  dateOfBirth: string;
  gender: string;
  aadhaarCard: string;
  panCard: string;
  address: {
    city: string;
    district: string;
    pincode: string;
  };
  phone: {
    countryCode: string;
    number: string;
  };
  otpVerified: boolean;

  // Personal Info
  age: number;
  occupation: string;
  customOccupation?: string;
  maritalStatus: string;
  annualIncome: string;

  // Nominee Details
  nomineeName: string;
  nomineeType: string;
  familyDetails?: Array<{
    name: string;
    age: number;
    phone: string;
    relation: string;
  }>;

  // Insurance Preference
  policyType: string;

  // Health Assessment
  height: string;
  weight: string;
  bmi: number;
  isSmoker: boolean;
  consumesAlcohol: boolean;
  lifestyle: string;
  preExistingConditions: string[];
  customPreExisting?: string;
  medicalPdf?: File;
  familyMedicalHistory: string[];
  customFamilyHistory?: string;
  familyMedicalPdf?: File;
  pastSurgeries: boolean;
  surgeryDetails?: string;
}

const steps = [
  { id: 1, title: "KYC Verification", icon: Shield },
  { id: 2, title: "Personal Info", icon: CheckCircle },
  { id: 3, title: "Nominee Details", icon: CheckCircle },
  { id: 4, title: "Insurance Preference", icon: CheckCircle },
  { id: 5, title: "Health Assessment", icon: CheckCircle },
  { id: 6, title: "Recommendation", icon: CheckCircle },
];

export default function InsuranceForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    dateOfBirth: "",
    gender: "",
    aadhaarCard: "",
    panCard: "",
    address: { city: "", district: "", pincode: "" },
    phone: { countryCode: "+91", number: "" },
    otpVerified: false,
    age: 0,
    occupation: "",
    maritalStatus: "",
    annualIncome: "",
    nomineeName: "",
    nomineeType: "",
    policyType: "",
    height: "",
    weight: "",
    bmi: 0,
    isSmoker: false,
    consumesAlcohol: false,
    lifestyle: "",
    preExistingConditions: [],
    familyMedicalHistory: [],
    pastSurgeries: false,
  });

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <KYCVerificationStep formData={formData} updateFormData={updateFormData} onNext={nextStep} />;
      case 2:
        return <PersonalInfoStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onBack={prevStep} />;
      case 3:
        return <NomineeDetailsStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onBack={prevStep} />;
      case 4:
        return <InsurancePreferenceStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onBack={prevStep} />;
      case 5:
        return <HealthAssessmentStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onBack={prevStep} />;
      case 6:
        return <RecommendationStep formData={formData} onBack={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-primary rounded-xl">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              ABC Insurance
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">Secure your future with our comprehensive insurance plans</p>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8 shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-smooth ${
                    currentStep >= step.id 
                      ? 'bg-gradient-primary text-white' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  <p className={`text-sm font-medium text-center ${
                    currentStep >= step.id ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </CardContent>
        </Card>

        {/* Current Step */}
        <Card className="shadow-form">
          <CardContent className="p-8">
            {renderStep()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}