import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FormData } from "../InsuranceForm";
import { Users, Plus, Trash2, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface NomineeDetailsStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

interface FamilyMember {
  name: string;
  age: number;
  phone: string;
  relation: string;
}

export default function NomineeDetailsStep({ formData, updateFormData, onNext, onBack }: NomineeDetailsStepProps) {
  const { toast } = useToast();
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(
    formData.familyDetails || []
  );

  const addFamilyMember = () => {
    const newMember: FamilyMember = {
      name: "",
      age: 0,
      phone: "",
      relation: ""
    };
    const updatedMembers = [...familyMembers, newMember];
    setFamilyMembers(updatedMembers);
    updateFormData({ familyDetails: updatedMembers });
  };

  const removeFamilyMember = (index: number) => {
    const updatedMembers = familyMembers.filter((_, i) => i !== index);
    setFamilyMembers(updatedMembers);
    updateFormData({ familyDetails: updatedMembers });
  };

  const updateFamilyMember = (index: number, field: keyof FamilyMember, value: string | number) => {
    const updatedMembers = familyMembers.map((member, i) => 
      i === index ? { ...member, [field]: value } : member
    );
    setFamilyMembers(updatedMembers);
    updateFormData({ familyDetails: updatedMembers });
  };

  const handleNext = () => {
    if (!formData.nomineeName || !formData.nomineeType) {
      toast({
        title: "Complete Nominee Details",
        description: "Please provide nominee name and type",
        variant: "destructive",
      });
      return;
    }

    if (formData.nomineeType === "family" && familyMembers.length === 0) {
      toast({
        title: "Add Family Details",
        description: "Please add at least one family member",
        variant: "destructive",
      });
      return;
    }

    if (formData.nomineeType === "family" && 
        familyMembers.some(member => !member.name || !member.age || !member.relation)) {
      toast({
        title: "Complete Family Details",
        description: "Please complete all family member details",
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
          <Heart className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold text-foreground">Nominee Details</h2>
        </div>
        <p className="text-muted-foreground">Specify who will be the beneficiary of your insurance policy</p>
      </div>

      {/* Nominee Information */}
      <Card className="bg-gradient-card border-0">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Nominee Information
          </h3>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="nomineeName">Nominee Name *</Label>
              <Input
                id="nomineeName"
                value={formData.nomineeName}
                onChange={(e) => updateFormData({ nomineeName: e.target.value })}
                placeholder="Enter nominee name"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="nomineeType">Nominee Type *</Label>
              <Select 
                value={formData.nomineeType} 
                onValueChange={(value) => {
                  updateFormData({ nomineeType: value });
                  if (value !== "family") {
                    setFamilyMembers([]);
                    updateFormData({ familyDetails: [] });
                  }
                }}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select nominee type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="self">Self</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                  <SelectItem value="employee">Employee</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Family Details - Only show if nominee type is family */}
      {formData.nomineeType === "family" && (
        <Card className="bg-gradient-card border-0">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium flex items-center gap-2">
                <Users className="h-5 w-5 text-success" />
                Family Member Details
              </h3>
              <Button onClick={addFamilyMember} variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Member
              </Button>
            </div>

            {familyMembers.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No family members added yet</p>
                <p className="text-sm">Click "Add Member" to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {familyMembers.map((member, index) => (
                  <Card key={index} className="border border-border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline">Member {index + 1}</Badge>
                        <Button
                          onClick={() => removeFamilyMember(index)}
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <div>
                          <Label htmlFor={`memberName${index}`}>Name *</Label>
                          <Input
                            id={`memberName${index}`}
                            value={member.name}
                            onChange={(e) => updateFamilyMember(index, "name", e.target.value)}
                            placeholder="Enter name"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor={`memberAge${index}`}>Age *</Label>
                          <Input
                            id={`memberAge${index}`}
                            type="number"
                            value={member.age || ""}
                            onChange={(e) => updateFamilyMember(index, "age", parseInt(e.target.value) || 0)}
                            placeholder="Enter age"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor={`memberPhone${index}`}>Phone Number</Label>
                          <Input
                            id={`memberPhone${index}`}
                            value={member.phone}
                            onChange={(e) => updateFamilyMember(index, "phone", e.target.value)}
                            placeholder="Enter phone (optional)"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor={`memberRelation${index}`}>Relation *</Label>
                          <Select 
                            value={member.relation} 
                            onValueChange={(value) => updateFamilyMember(index, "relation", value)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select relation" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="spouse">Spouse</SelectItem>
                              <SelectItem value="child">Child</SelectItem>
                              <SelectItem value="parent">Parent</SelectItem>
                              <SelectItem value="sibling">Sibling</SelectItem>
                              <SelectItem value="grandparent">Grandparent</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            <p className="text-xs text-muted-foreground">
              Phone number verification is not required for family members
            </p>
          </CardContent>
        </Card>
      )}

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