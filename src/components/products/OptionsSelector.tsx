import type { Product, SelectedOptions } from '@/types/commerce';
import { cn, formatINR } from '@/lib/utils';

interface OptionsSelectorProps {
  product: Product;
  selected: SelectedOptions;
  onChange: (next: SelectedOptions) => void;
  className?: string;
}

export function OptionsSelector({ product, selected, onChange, className }: OptionsSelectorProps) {
  const toggle = (groupId: string, choiceId: string, type: 'single' | 'multi') => {
    if (type === 'single') {
      onChange({ ...selected, [groupId]: choiceId });
      return;
    }
    const current = Array.isArray(selected[groupId]) ? (selected[groupId] as string[]) : [];
    const next = current.includes(choiceId)
      ? current.filter((id) => id !== choiceId)
      : [...current, choiceId];
    onChange({ ...selected, [groupId]: next });
  };

  return (
    <div className={cn('space-y-7', className)}>
      {product.optionGroups.map((group) => {
        const isActive = (choiceId: string) => {
          const value = selected[group.id];
          return group.type === 'single' ? value === choiceId : Array.isArray(value) && value.includes(choiceId);
        };
        const gridClass =
          group.choices.length <= 2
            ? 'grid-cols-2'
            : group.choices.length === 3
              ? 'grid-cols-2 sm:grid-cols-3'
              : 'grid-cols-2 sm:grid-cols-3';
        return (
          <fieldset key={group.id} className="min-w-0 border-0 p-0">
            <legend className="mb-0 flex w-full items-baseline justify-between gap-3 p-0">
              <span className="text-[11px] font-bold uppercase tracking-[0.17em] text-fg">{group.label}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                {group.type === 'single'
                  ? selected[group.id]
                    ? 'Selected'
                    : 'Choose one'
                  : Array.isArray(selected[group.id]) && (selected[group.id] as string[]).length
                    ? `${(selected[group.id] as string[]).length} added`
                    : 'Optional'}
              </span>
            </legend>
            {group.helper && <p className="mt-1.5 text-xs leading-relaxed text-muted">{group.helper}</p>}
            <div className={cn('mt-3 grid gap-2', gridClass)}>
              {group.choices.map((choice) => {
                const active = isActive(choice.id);
                return (
                  <button
                    key={choice.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(group.id, choice.id, group.type)}
                    className="option-tile"
                  >
                    <span className="min-w-0">
                      <span className="block">{choice.label}</span>
                      {choice.note && (
                        <span
                          className={cn(
                            'mt-0.5 block text-[10.5px] font-medium leading-snug',
                            active ? 'text-bg/65' : 'text-muted',
                          )}
                        >
                          {choice.note}
                        </span>
                      )}
                    </span>
                    {choice.priceDelta ? (
                      <span
                        className={cn(
                          'shrink-0 text-[11px] font-bold tabular-nums',
                          active ? 'text-bg/80' : 'text-muted',
                        )}
                      >
                        +{formatINR(choice.priceDelta)}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
