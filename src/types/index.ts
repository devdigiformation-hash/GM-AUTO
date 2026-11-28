export interface ServiceItem {
  id: string;
  sequenceId: string;
  title: string;
  subtitle: string;
  badge: string;
  layout: 'hero' | 'zigzag-left' | 'zigzag-right';
  description: string;
  detailedScope: string;
  highlights: string[];
  vehicleFocus: string;
  approvedDuration: number;
  actualDuration: number;
  frameCount: number;
  frames: string[];
  firstFrame: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    subheadline: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsappNumber: string;
    whatsappUrl: string;
    emailPlaceholder: string;
    addressPlaceholder: string;
    hoursPlaceholder: string;
  };
  navigation: Array<{
    label: string;
    href: string;
  }>;
}
