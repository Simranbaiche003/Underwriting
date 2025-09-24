import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FormData } from "../InsuranceForm";
import { 
  Award, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Crown, 
  Star, 
  Gem,
  FileText,
  Heart,
  Shield
} from "lucide-react";

interface RecommendationStepProps {
  formData: FormData;
  onBack: () => void;
}

interface Plan {
  name: string;
  type: 'silver' | 'gold' | 'premium';
  yearlyAmount: string;
  coverageAmount: string;
  baseFeatures: string[];
  addOns: Array<{ name: string; cost: string }>;
  icon: any;
  color: string;
  bgColor: string;
}

const plans: Plan[] = [
  {
    name: "Silver Plan",
    type: "silver",
    yearlyAmount: "₹5,000 – ₹7,500",
    coverageAmount: "₹2,00,000",
    baseFeatures: [
      "Hospitalization cover up to ₹2,00,000",
      "Free annual health check-up",
      "24×7 tele-consultation"
    ],
    addOns: [
      { name: "Accidental cover", cost: "+₹1,000" },
      { name: "Critical illness rider", cost: "+₹1,500" },
      { name: "Maternity cover", cost: "+₹2,000" }
    ],
    icon: Award,
    color: "text-gray-600",
    bgColor: "bg-gray-50 border-gray-200"
  },
  {
    name: "Gold Plan", 
    type: "gold",
    yearlyAmount: "₹10,000 – ₹12,500",
    coverageAmount: "₹5,00,000",
    baseFeatures: [
      "Hospitalization cover up to ₹5,00,000",
      "Free annual health check-up + dental check-up",
      "Free ambulance service (up to ₹5,000 per year)",
      "24×7 tele-consultation + diet/nutrition plans"
    ],
    addOns: [
      { name: "Accidental cover", cost: "+₹1,500" },
      { name: "Critical illness rider", cost: "+₹2,500" },
      { name: "Worldwide coverage", cost: "+₹3,000" }
    ],
    icon: Crown,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50 border-yellow-200"
  },
  {
    name: "Premium Plan",
    type: "premium", 
    yearlyAmount: "₹18,000 – ₹22,000",
    coverageAmount: "₹10,00,000",
    baseFeatures: [
      "Hospitalization cover up to ₹10,00,000",
      "Free full-body health check-up twice a year",
      "Room rent (private room covered)",
      "Free ambulance service (unlimited)",
      "Personal health coach + 24×7 tele-consultation"
    ],
    addOns: [
      { name: "Accidental cover", cost: "+₹2,500" },
      { name: "Critical illness rider", cost: "+₹3,500" },
      { name: "Worldwide coverage", cost: "+₹5,000" },
      { name: "Family floater option (add spouse/kids)", cost: "+₹7,000" }
    ],
    icon: Gem,
    color: "text-purple-600", 
    bgColor: "bg-purple-50 border-purple-200"
  }
];

export default function RecommendationStep({ formData, onBack }: RecommendationStepProps) {
  
  const riskAssessment = useMemo(() => {
    const risks: string[] = [];
    
    // BMI risk assessment
    if (formData.bmi < 18.5 || formData.bmi > 30) {
      risks.push("BMI outside healthy range");
    }
    
    // Lifestyle risks
    if (formData.isSmoker) {
      risks.push("Smoking habit");
    }
    
    if (formData.consumesAlcohol) {
      risks.push("Alcohol consumption");
    }
    
    // Medical conditions
    if (formData.preExistingConditions?.length > 0) {
      risks.push("Pre-existing medical conditions");
    }
    
    // Missing medical documents
    const hasPreExisting = formData.preExistingConditions?.length > 0;
    const hasFamilyHistory = formData.familyMedicalHistory?.length > 0;
    const missingDocs = (hasPreExisting && !formData.medicalPdf) || (hasFamilyHistory && !formData.familyMedicalPdf);
    
    if (missingDocs) {
      risks.push("Missing required medical documents");
    }

    return {
      isHighRisk: risks.length >= 3,
      isMediumRisk: risks.length === 1 || risks.length === 2,
      isLowRisk: risks.length === 0,
      risks,
      missingDocs
    };
  }, [formData]);

  const getRecommendedPlans = () => {
    if (riskAssessment.missingDocs) {
      return [];
    }
    
    if (riskAssessment.isHighRisk) {
      return [plans[0]]; // Only Silver plan
    }
    
    if (riskAssessment.isMediumRisk) {
      return [plans[0], plans[1]]; // Silver and Gold
    }
    
    return plans; // All plans
  };

  const recommendedPlans = getRecommendedPlans();

  const getStatusMessage = () => {
    if (riskAssessment.missingDocs) {
      return {
        type: "pending",
        icon: AlertTriangle,
        title: "Additional Documents Required",
        message: "Please visit our office for health tests or provide the required medical PDFs to proceed with your insurance application.",
        color: "text-warning"
      };
    }
    
    if (riskAssessment.isHighRisk) {
      return {
        type: "limited",
        icon: Shield,
        title: "Limited Coverage Available", 
        message: "Based on your health profile, we can offer you our Silver plan with basic coverage. We're committed to providing you protection suited to your needs.",
        color: "text-blue-600"
      };
    }
    
    if (riskAssessment.isMediumRisk) {
      return {
        type: "good",
        icon: CheckCircle,
        title: "Good Health Profile",
        message: "You qualify for our Silver and Gold insurance plans. Choose the coverage that best fits your needs.",
        color: "text-success"
      };
    }
    
    return {
      type: "excellent",
      icon: Star,
      title: "Excellent Health Profile",
      message: "Congratulations! You qualify for all our premium insurance plans with comprehensive coverage and benefits.",
      color: "text-success"
    };
  };

  const status = getStatusMessage();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <Heart className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold text-foreground">Your Insurance Recommendations</h2>
        </div>
        <p className="text-muted-foreground">Based on your profile, here are our recommended insurance plans</p>
      </div>

      {/* Status Card */}
      <Card className={`${
        status.type === 'pending' ? 'bg-warning/10 border-warning' :
        status.type === 'limited' ? 'bg-blue-50 border-blue-200' :
        'bg-success/10 border-success'
      }`}>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl ${
              status.type === 'pending' ? 'bg-warning/20' :
              status.type === 'limited' ? 'bg-blue-100' :
              'bg-success/20'
            }`}>
              <status.icon className={`h-6 w-6 ${status.color}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2">{status.title}</h3>
              <p className="text-muted-foreground">{status.message}</p>
              
              {riskAssessment.risks.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-foreground mb-2">Risk Factors Considered:</p>
                  <div className="flex flex-wrap gap-2">
                    {riskAssessment.risks.map((risk, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {risk}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommended Plans */}
      {recommendedPlans.length > 0 ? (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-foreground">Recommended Plans for You</h3>
          
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {recommendedPlans.map((plan) => (
              <Card key={plan.name} className={`${plan.bgColor} shadow-card hover:shadow-form transition-all`}>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <plan.icon className={`h-6 w-6 ${plan.color}`} />
                      <h4 className="text-xl font-bold text-foreground">{plan.name}</h4>
                    </div>
                    {plan.type === 'gold' && (
                      <Badge className="bg-primary text-primary-foreground">Recommended</Badge>
                    )}
                  </div>
                  <div className="text-center py-4">
                    <p className="text-3xl font-bold text-foreground">{plan.yearlyAmount}</p>
                    <p className="text-sm text-muted-foreground">per year</p>
                    <Badge className="mt-2 bg-success/20 text-success-foreground">
                      Coverage: {plan.coverageAmount}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-foreground mb-3">Base Benefits:</h5>
                    <ul className="space-y-2">
                      {plan.baseFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h5 className="font-semibold text-foreground mb-3">Add-ons (Extra Cost):</h5>
                    <ul className="space-y-2">
                      {plan.addOns.map((addon, index) => (
                        <li key={index} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{addon.name}</span>
                          <Badge variant="outline">{addon.cost}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button className="w-full mt-4" size="lg">
                    Choose {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <Card className="bg-accent/30 border-accent">
          <CardContent className="p-8 text-center">
            <FileText className="h-16 w-16 mx-auto mb-4 text-accent-foreground opacity-50" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Documents Required</h3>
            <p className="text-muted-foreground mb-4">
              To proceed with your insurance application, we need the following:
            </p>
            <ul className="text-left max-w-md mx-auto space-y-2">
              {formData.preExistingConditions?.length > 0 && !formData.medicalPdf && (
                <li className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-destructive" />
                  <span>Medical documents for pre-existing conditions</span>
                </li>
              )}
              {formData.familyMedicalHistory?.length > 0 && !formData.familyMedicalPdf && (
                <li className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-destructive" />
                  <span>Family medical history documents</span>
                </li>
              )}
            </ul>
          </CardContent>
        </Card>
      )}

      <Separator />

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} size="lg" className="px-8">
          Previous
        </Button>
        <Button size="lg" className="px-8">
          completed the claim
        </Button>
      </div>
    </div>
  );
}