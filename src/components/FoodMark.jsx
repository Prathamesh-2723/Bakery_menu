/**
 * Standard Indian FSSAI dietary mark:
 * - Veg: green square outline with solid green circle
 * - Non-Veg: red/brown square outline with solid red triangle/dot
 */
export function FoodMark({ type = 'veg', eggless = false, showLabel = false, showEggless = true }) {
  const isVeg = type === 'veg'

  return (
    <div className="inline-flex items-center gap-1.5 flex-wrap">
      <span
        className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] shrink-0 bg-white ${
          isVeg ? 'border-emerald-700' : 'border-red-700'
        }`}
        title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            isVeg ? 'bg-emerald-700' : 'bg-red-700'
          }`}
        />
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-stone-700">
          {isVeg ? 'Veg' : 'Non-veg'}
        </span>
      )}
      {showEggless && isVeg && eggless && (
        <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-amber-100 text-amber-900 border border-amber-200/80">
          Eggless
        </span>
      )}
    </div>
  )
}
