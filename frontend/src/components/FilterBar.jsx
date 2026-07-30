const TYPES = ['All', 'Sedan', 'SUV', 'Coupe']

function FilterBar({ selectedType, onSelectType }) {
  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {TYPES.map((type) => (
        <button
          key={type}
          onClick={() => onSelectType(type)}
          className={`px-5 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
            selectedType === type
              ? 'bg-accent text-primary-on shadow-lg shadow-accent/15'
              : 'bg-card backdrop-blur-xl border border-border text-muted-foreground hover:border-accent/30 hover:text-primary'
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  )
}

export default FilterBar
