import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FormData } from "../InsuranceForm";
import { Shield, CheckCircle, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface KYCVerificationStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
}

const countryCodes = [
  { code: "+1", country: "USA", flag: "🇺🇸" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
  { code: "+33", country: "France", flag: "🇫🇷" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+82", country: "South Korea", flag: "🇰🇷" },
];

export default function KYCVerificationStep({ formData, updateFormData, onNext }: KYCVerificationStepProps) {
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const { toast } = useToast();

  const handleSendOTP = () => {
    if (!formData.phone.number) {
      toast({
        title: "Phone Number Required",
        description: "Please enter your phone number to receive OTP",
        variant: "destructive",
      });
      return;
    }
    setOtpSent(true);
    toast({
      title: "OTP Sent",
      description: `OTP sent to ${formData.phone.countryCode} ${formData.phone.number}`,
    });
  };

  const handleVerifyOTP = () => {
    if (otp === "1234") {
      updateFormData({ otpVerified: true });
      toast({
        title: "Phone Verified",
        description: "Your phone number has been successfully verified",
      });
    } else {
      toast({
        title: "Invalid OTP",
        description: "Please enter the correct OTP",
        variant: "destructive",
      });
    }
  };

  const handleNext = () => {
    if (!formData.fullName || !formData.dateOfBirth || !formData.gender || 
        !formData.aadhaarCard || !formData.panCard || !formData.address.city || 
        !formData.address.district || !formData.address.pincode || !formData.otpVerified) {
      toast({
        title: "Complete All Fields",
        description: "Please fill all required fields and verify your phone number",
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
          <h2 className="text-2xl font-semibold text-foreground">KYC Verification</h2>
        </div>
        <p className="text-muted-foreground">Let's verify your identity to proceed with your insurance application</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Personal Details */}
        <Card className="bg-gradient-card border-0">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              Personal Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => updateFormData({ fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData({ dateOfBirth: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="gender">Gender *</Label>
                <Select value={formData.gender} onValueChange={(value) => updateFormData({ gender: value })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Details */}
        <Card className="bg-gradient-card border-0">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              Document Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="aadhaar">Aadhaar Card Number *</Label>
                <Input
                  id="aadhaar"
                  value={formData.aadhaarCard}
                  onChange={(e) => updateFormData({ aadhaarCard: e.target.value })}
                  placeholder="XXXX-XXXX-XXXX"
                  maxLength={12}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="pan">PAN Card Number *</Label>
                <Input
                  id="pan"
                  value={formData.panCard}
                  onChange={(e) => updateFormData({ panCard: e.target.value.toUpperCase() })}
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  className="mt-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Address Details */}
      <Card className="bg-gradient-card border-0">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-success" />
            Address Details
          </h3>
          
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={formData.address.city}
                onChange={(e) => updateFormData({ 
                  address: { ...formData.address, city: e.target.value }
                })}
                placeholder="Enter city"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="district">District *</Label>
              <Input
                id="district"
                value={formData.address.district}
                onChange={(e) => updateFormData({ 
                  address: { ...formData.address, district: e.target.value }
                })}
                placeholder="Enter district"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="pincode">Pincode *</Label>
              <Input
                id="pincode"
                value={formData.address.pincode}
                onChange={(e) => updateFormData({ 
                  address: { ...formData.address, pincode: e.target.value }
                })}
                placeholder="Enter pincode"
                maxLength={6}
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Phone Verification */}
      <Card className="bg-gradient-card border-0">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" />
            Phone Verification
          </h3>
          
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="countryCode">Country Code</Label>
              <Select 
                value={formData.phone.countryCode} 
                onValueChange={(value) => updateFormData({ 
                  phone: { ...formData.phone, countryCode: value }
                })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {countryCodes.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.flag} {country.code} {country.country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="phone"
                  value={formData.phone.number}
                  onChange={(e) => updateFormData({ 
                    phone: { ...formData.phone, number: e.target.value }
                  })}
                  placeholder="Enter phone number"
                  className="flex-1"
                />
                <Button 
                  variant="outline" 
                  onClick={handleSendOTP}
                  disabled={otpSent}
                >
                  {otpSent ? "OTP Sent" : "Send OTP"}
                </Button>
              </div>
            </div>
          </div>

          {otpSent && !formData.otpVerified && (
            <div className="flex gap-2">
              <Input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP (1234)"
                maxLength={4}
                className="flex-1"
              />
              <Button onClick={handleVerifyOTP}>
                Verify OTP
              </Button>
            </div>
          )}

          {formData.otpVerified && (
            <Badge className="bg-success text-success-foreground">
              <CheckCircle className="h-4 w-4 mr-1" />
              Phone Verified
            </Badge>
          )}
        </CardContent>
      </Card>

      <Separator />

      <div className="flex justify-end">
        <Button onClick={handleNext} size="lg" className="px-8">
          Next Step
        </Button>
      </div>
    </div>
  );
}