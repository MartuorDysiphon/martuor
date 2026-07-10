import {
  BookMarked, IdCard, Stamp, GraduationCap, FileCheck, CarFront, File,
  Building2, Home, Palette, DoorOpen, Castle,
  Utensils, Music, ShoppingBag, Star,
  Landmark, Store, Database,
  PlaneTakeoff, Briefcase, Users
} from 'lucide-react';

export const ICON_MAP = {
  'book-marked': BookMarked,
  'id-card': IdCard,
  'stamp': Stamp,
  'graduation-cap': GraduationCap,
  'file-check': FileCheck,
  'car-front': CarFront,
  'file': File,
  'building-2': Building2,
  'home': Home,
  'palette': Palette,
  'door-open': DoorOpen,
  'castle': Castle,
  'utensils': Utensils,
  'music': Music,
  'shopping-bag': ShoppingBag,
  'star': Star,
  'landmark': Landmark,
  'store': Store,
  'database': Database,
  'plane-takeoff': PlaneTakeoff,
  'briefcase': Briefcase,
  'users': Users
};

export function Icon({ name, ...props }) {
  const Cmp = ICON_MAP[name] || File;
  return <Cmp {...props} />;
}
