import {
  Truck,
  BatteryCharging,
  BatteryFull,
  Disc,
  Fuel,
  KeyRound,
  Wrench,
  ShieldAlert,
  Building2,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "Truck":
      return <Truck className={className} />;
    case "BatteryCharging":
      return <BatteryCharging className={className} />;
    case "BatteryFull":
      return <BatteryFull className={className} />;
    case "Disc":
      return <Disc className={className} />;
    case "Fuel":
      return <Fuel className={className} />;
    case "KeyRound":
      return <KeyRound className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "Building2":
      return <Building2 className={className} />;
    default:
      return <Wrench className={className} />;
  }
}
