export default function Logo({ className = "h-10 w-auto" }) {
  return (
    <svg className={className} viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 45V15L35 35V15" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M45 15V45" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M45 15H55C59 15 62 18 62 22C62 26 59 29 55 29H45" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="75" cy="45" r="3" fill="#22d3ee"/>
      <text x="85" y="45" fill="currentColor" fontFamily="Geist, sans-serif" fontWeight="bold" fontSize="28">Dev</text>
    </svg>
  );
}
