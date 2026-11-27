// resources/js/Components/ui/ActionLoader.jsx
// Loaders captivants aux couleurs ACTION VITALE

export function TopProgressBar({ active }) {
  if (!active) return null;
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-navy-900/10 overflow-hidden">
      <div className="h-full w-1/2 bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 animate-[avProgress_1.1s_ease-in-out_infinite] rounded-full" />
    </div>
  );
}

export function ActionLoaderOverlay({
  show,
  title = 'Traitement en cours…',
  subtitle = 'ACTION VITALE prépare votre espace sécurisé',
}) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#071B4D]/75 backdrop-blur-sm px-4"
      role="status"
      aria-live="polite"
    >
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center border border-white/20 animate-[avFadeIn_0.2s_ease-out]">
        {/* Double anneau animé + badge AV */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-orange-100" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-orange-500 border-r-yellow-400 animate-spin" />
          <div className="absolute inset-2.5 rounded-full border-4 border-transparent border-b-[#071B4D] border-l-blue-500 animate-[spin_1.4s_linear_infinite_reverse]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#071B4D] to-[#1E4FBF] text-white font-black text-sm flex items-center justify-center shadow-lg animate-pulse">
              AV
            </span>
          </div>
        </div>

        <h3 className="text-lg font-extrabold font-heading text-[#071B4D] mb-1.5">
          {title}
        </h3>
        <p className="text-sm text-gray-500 mb-5">{subtitle}</p>

        {/* Points animés */}
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.3s]" />
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-bounce [animation-delay:-0.15s]" />
          <span className="w-2 h-2 rounded-full bg-[#071B4D] animate-bounce" />
        </div>
      </div>
    </div>
  );
}

export function InlineSpinner({ className = 'w-4 h-4' }) {
  return (
    <span
      className={`inline-block rounded-full border-2 border-current border-t-transparent animate-spin ${className}`}
      aria-hidden="true"
    />
  );
}
