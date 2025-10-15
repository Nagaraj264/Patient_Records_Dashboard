import { Patient } from "@/types/patient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Phone, Calendar } from "lucide-react";

interface PatientCardProps {
  patient: Patient;
  onViewDetails: (patient: Patient) => void;
}

const PatientCard = ({ patient, onViewDetails }: PatientCardProps) => {
  return (
    <Card className="group transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
              <User className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground">{patient.name}</h3>
              <p className="text-sm text-muted-foreground">{patient.age} years, {patient.gender}</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{patient.contact}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Last visit: {new Date(patient.lastVisit).toLocaleDateString()}</span>
          </div>
        </div>
        
        <Button 
          onClick={() => onViewDetails(patient)}
          className="w-full"
          variant="default"
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default PatientCard;
