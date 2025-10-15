import { Patient } from "@/types/patient";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { User, Mail, Phone, MapPin, Droplet, Calendar, Activity } from "lucide-react";

interface PatientDetailsModalProps {
  patient: Patient | null;
  open: boolean;
  onClose: () => void;
}

const PatientDetailsModal = ({ patient, open, onClose }: PatientDetailsModalProps) => {
  if (!patient) return null;

  const InfoRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
      <div className="mt-0.5">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-base font-medium text-foreground">{value}</p>
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
              <User className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <DialogTitle className="text-2xl">{patient.name}</DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Patient ID: #{patient.id}
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="grid gap-4 mt-6">
          <div className="grid md:grid-cols-2 gap-4">
            <InfoRow icon={User} label="Age & Gender" value={`${patient.age} years, ${patient.gender}`} />
            <InfoRow icon={Droplet} label="Blood Type" value={patient.bloodType} />
          </div>
          
          <InfoRow icon={Phone} label="Contact Number" value={patient.contact} />
          <InfoRow icon={Mail} label="Email Address" value={patient.email} />
          <InfoRow icon={MapPin} label="Address" value={patient.address} />
          <InfoRow icon={Calendar} label="Last Visit" value={new Date(patient.lastVisit).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} />
          <InfoRow icon={Activity} label="Medical Condition" value={patient.condition} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PatientDetailsModal;
