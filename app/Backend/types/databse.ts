export interface User {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  phoneNumber?: string;
  emergencyContacts: EmergencyContact[];
  createdAt: Date;
  updatedAt: Date;
}

export interface EmergencyContact {
  name: string;
  phoneNumber: string;
  relationship: string;
}

export interface Incident {
  id: string;
  userId?: string;
  type: IncidentType;
  description: string;
  location: Location;
  isAnonymous: boolean;
  status: IncidentStatus;
  severity: SeverityLevel;
  media?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type IncidentType =
  | "harassment"
  | "assault"
  | "threat"
  | "stalking"
  | "domestic_violence"
  | "suspicious_activity"
  | "other";

export type IncidentStatus = "pending" | "investigating" | "resolved" | "dismissed";

export type SeverityLevel = "low" | "medium" | "high" | "critical";

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface EmergencyAlert {
  id: string;
  userId: string;
  location: Location;
  message?: string;
  status: "active" | "resolved" | "false_alarm";
  respondedBy?: string[];
  createdAt: Date;
  resolvedAt?: Date;
}

export interface SafeZone {
  id: string;
  name: string;
  type: SafeZoneType;
  location: Location;
  address: string;
  phoneNumber?: string;
  hours?: string;
  description?: string;
  verified: boolean;
  createdAt: Date;
}

export type SafeZoneType =
  | "police_station"
  | "hospital"
  | "shelter"
  | "community_center"
  | "safe_house"
  | "ngo_office";

export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  description: string;
  phoneNumber?: string;
  website?: string;
  category: string[];
  language: string[];
  availableHours?: string;
  isEmergency: boolean;
  createdAt: Date;
}

export type ResourceType = "helpline" | "legal_aid" | "counseling" | "shelter" | "educational";
