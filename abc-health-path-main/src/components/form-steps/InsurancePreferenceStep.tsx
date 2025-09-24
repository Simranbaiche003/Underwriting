import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FormData } from "../InsuranceForm";
import { Shield, Heart, TrendingUp, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InsurancePreferenceStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const policyTypes = [
  {
    id: "HEALTH_POLICY",
    title: "Health Policy",
    description: "Comprehensive medical coverage for hospitalization, treatments, and health emergencies",
    icon: Heart,
    features: ["Hospitalization Coverage", "Pre & Post Hospitalization", "Ambulance Service", "Annual Health Checkup"],
    color: "text-red-500",
    bgColor: "bg-red-50 border-red-200"
  },
  {
    id: "CRITICAL_POLICY", 
    title: "Critical Illness Policy",
    description: "Specialized coverage for critical illnesses like cancer, heart disease, and stroke",
    icon: Shield,
    features: ["Cancer Coverage", "Heart Disease Protection", "Stroke Coverage", "Lump Sum Benefit"],
    color: "text-blue-500",
    bgColor: "bg-blue-50 border-blue-200"
  },
  {
    id: "SUPER_TOP_UP_POLICY",
    title: "Super Top-Up Policy", 
    description: "Additional coverage that activates after your base policy limit is exhausted",
    icon: TrendingUp,
    features: ["Higher Coverage Limit", "Cost-Effective Premium", "Deductible Based", "Family Coverage"],
    color: "text-green-500",
    bgColor: "bg-green-50 border-green-200"
  }
];

export default function InsurancePreferenceStep({ formData, updateFormData, onNext, onBack }: InsurancePreferenceStepProps) {
  const { toast } = useToast();

  const handlePolicySelect = (policyId: string) => {
    updateFormData({ policyType: policyId });
  };

  const handleNext = () => {
    if (!formData.policyType) {
      toast({
        title: "Select Policy Type",
        description: "Please choose your preferred insurance policy type",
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
          <Shield className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold text-foreground">Insurance Preference</h2>
        </div>
        <p className="text-muted-foreground">Choose the type of insurance policy that best suits your needs</p>
      </div>

      {/* Policy Type Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-foreground">Select Policy Type</h3>
        
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
          {policyTypes.map((policy) => (
            <Card 
              key={policy.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                formData.policyType === policy.id 
                  ? `${policy.bgColor} shadow-form` 
                  : 'bg-gradient-card border-border hover:border-primary/50'
              }`}
              onClick={() => handlePolicySelect(policy.id)}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl ${formData.policyType === policy.id ? 'bg-white' : 'bg-primary/10'}`}>
                    <policy.icon className={`h-6 w-6 ${formData.policyType === policy.id ? policy.color : 'text-primary'}`} />
                  </div>
                  
                  {formData.policyType === policy.id && (
                    <Badge className="bg-success text-success-foreground">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Selected
                    </Badge>
                  )}
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{policy.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{policy.description}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Key Features:</p>
                  <ul className="space-y-1">
                    {policy.features.map((feature, index) => (
                      <li key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-success" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {formData.policyType && (
          <Card className="bg-accent/50 border-accent">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-accent-foreground">
                <CheckCircle className="h-5 w-5 text-success" />
                <p className="font-medium">
                  You've selected: {policyTypes.find(p => p.id === formData.policyType)?.title}
                </p>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Proceeding to health assessment to determine your coverage and premium
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Separator />

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} size="lg" className="px-8">
          Previous
        </Button>
        <Button onClick={handleNext} size="lg" className="px-8">
          Continue to Health Assessment
        </Button>
      </div>
    </div>
  );
}