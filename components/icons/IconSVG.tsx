import React from 'react';

interface IconSVGProps {
  className?: string;
  width?: number;
  height?: number;
}

export const CarIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17m0 0a2 2 0 100 4 2 2 0 000-4z" />
    <path d="M5 8l3 3m0 0l-3-3m3 3v6m-3-3v6" />
    <path d="M14 8h4m-4 0v4" />
    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const HomeIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1 1v-4a1 1 0 00-1-1H5m9 0a1 1 0 011-1V5a1 1 0 00-1-1h-3M9 9h6" />
  </svg>
);

export const SearchIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

export const UserIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    <path d="M12 14l7 7m0 0l-7-7" />
  </svg>
);

export const SettingsIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6m0 6v6m4.22-13.22l3.54 3.54m-3.54-3.54L7.78 8.22" />
  </svg>
);

export const HeartIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78 7.78a5.5 5.5 0 007.78-7.78l-1.06-1.06L12 5.67l-7.78 7.78a5.5 5.5 0 00-7.78-7.78l1.06-1.06L12 2.77l7.78-7.78a5.5 5.5 0 017.78 7.78l-1.06 1.06L12 21.23z" />
  </svg>
);

export const EyeIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11-8-11-8z" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3 0-5.66 4-3 9-3 9 1.34 9 3 0 5.66-4 3-9 3z" />
  </svg>
);

export const CompareIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 00-2 2H9a2 2 0 00-2-2v-4a2 2 0 012-2h2a2 2 0 012 2v4z" />
  </svg>
);

export const MenuIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

export const XIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const CheckIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20,6 9,17 4,17" />
    <path d="M20 4v6a2 2 0 01-2 2H6a2 2 0 01-2-2V4" />
  </svg>
);

export const StarIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14 14,18 8.82,8.82 8.82,8.82" />
  </svg>
);

export const TrendingIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="22,12 18,12 15,21" />
    <path d="M16 8v8l-4-4m0 0L8 16v-8" />
  </svg>
);

export const ShieldIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8-3v7c0 6 8 10 8 10z" />
    <path d="M12 22V12" />
  </svg>
);

export const MailIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,9" />
  </svg>
);

export const PhoneIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 01-2 2H4a2 2 0 01-2-2v-3a2 2 0 012-2h2a2 2 0 012 2v3z" />
    <path d="M15 7a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export const MapIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="1,6 1,22 8,18 16,22 23,6" />
    <path d="M9 18l6-6 6 6" />
  </svg>
);

export const ClockIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

export const CalendarIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export const FilterIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22,3 2,3 7,21 9,21 22,3" />
  </svg>
);

export const DollarIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 000-7z" />
    <path d="M3 21v-7a2 2 0 012-2h4" />
  </svg>
);

export const BarChartIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="20" x2="12" y2="10" />
    <line x1="18" y1="20" x2="18" y2="4" />
    <line x1="6" y1="20" x2="6" y2="16" />
  </svg>
);

export const UsersIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 00-8 0v-2" />
    <path d="M21 16V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2h14z" />
    <path d="M7 21v-2a4 4 0 00-8 0v-2" />
    <path d="M21 16V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2h14z" />
  </svg>
);

export const DocumentIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14,2 14,8 20,8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10,9 9,9 8,9" />
  </svg>
);

export const TrashIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3,6 5,6 12,17" />
    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 00-2-2H4a2 2 0 00-2 2v2" />
  </svg>
);

export const EditIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013-3L15 3l-3 3a2.121 2.121 0 013 0l3.5-3.5z" />
  </svg>
);

export const LogOutIcon: React.FC<IconSVGProps> = ({ className = "", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21v-6a2 2 0 01-2-2H5a2 2 0 01-2-2V6m0 0V9a2 2 0 012-2h2a2 2 0 012-2h4" />
    <polyline points="16,17 21,17 21,7" />
    <line x1="21" y1="7" x2="16" y2="7" />
    <line x1="21" y1="17" x2="16" y2="17" />
  </svg>
);
