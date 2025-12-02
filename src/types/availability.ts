// =============================================================================
// AVAILABILITY TYPES
// =============================================================================
// Simplified types for public availability checking

export interface TimeSlot {
  start: string; // ISO string
  end: string; // ISO string
  date: string; // YYYY-MM-DD format
  timezone: string;
  available: boolean;
}

export interface AvailabilityResponse {
  success: boolean;
  timeSlots?: TimeSlot[];
  error?: string;
}

export interface BookingRequest {
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  startTime: string; // ISO string
  endTime: string; // ISO string
  timezone: string;
  notes?: string;
  meetingType?: string;
  paymentMethod?: 'stripe' | 'other';
  serviceName?: string;
  serviceAmount?: number;
  company?: string;
}

export interface BookingResponse {
  success: boolean;
  callId?: string;
  error?: string;
}

// Simple availability configuration
export interface AvailabilityConfig {
  enabled: boolean;
  timeSlots: {
    start: string; // HH:MM format
    end: string; // HH:MM format
    timezone?: string;
  }[];
}

export interface SimpleAvailability {
  sunday: AvailabilityConfig;
  monday: AvailabilityConfig;
  tuesday: AvailabilityConfig;
  wednesday: AvailabilityConfig;
  thursday: AvailabilityConfig;
  friday: AvailabilityConfig;
  saturday: AvailabilityConfig;
}

// Simple scheduled call type for availability checking
export interface ScheduledCall {
  id: string;
  clientName: string;
  clientEmail: string;
  startTime: {
    toDate(): Date;
  };
  endTime: {
    toDate(): Date;
  };
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
  timezone: string;
  notes?: string;
  meetingType?: string;
  paymentMethod?: 'stripe' | 'other';
  serviceName?: string;
  serviceAmount?: number;
  company?: string;
  source?: 'contact_form' | 'payment_page';
}
