export function ActionTag({ tag, onClick }) {
  const Icon = tag.icone;
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 flex items-center gap-2 bg-slate-800 text-gray-300 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors hover:bg-slate-700 hover:text-white"
    >
      <Icon className="w-4 h-4" />
      <span>{tag.nome}</span>
    </button>
  );
}



