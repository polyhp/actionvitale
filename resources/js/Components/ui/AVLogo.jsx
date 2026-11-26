// resources/js/Components/ui/AVLogo.jsx
// Logo SVG provisoire ACTION VITALE — à remplacer par le vrai fichier SVG/PNG

export default function AVLogo({ className = 'h-10 w-auto' }) {
  return (
    <svg
      viewBox="0 0 80 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Action Vitale"
      role="img"
    >
      {/* Fond carré bleu marine */}
      <rect width="80" height="48" rx="6" fill="#0B2A6E" />

      {/* Lettre A — blanc */}
      <path
        d="M12 36 L22 12 L32 36 M15 28 h14"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Lettre V — orange */}
      <path
        d="M36 14 L46 36 L56 14"
        stroke="#F26A1B"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Barre décorative orange en bas */}
      <rect x="8" y="40" width="64" height="3" rx="1.5" fill="#F26A1B" />

      {/* Barre décorative dorée fine */}
      <rect x="8" y="38" width="64" height="1.5" rx="0.75" fill="#D4A017" />
    </svg>
  );
}
