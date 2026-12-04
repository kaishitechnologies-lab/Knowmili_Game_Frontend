import { Volume2 } from 'lucide-react';
import type { QuestionRendererProps } from './registry';

export function MultipleChoiceRenderer({
  options,
  selectedValue,
  onChange,
  disabled,
}: QuestionRendererProps) {
  const selectedKey = (selectedValue as { selectedOptionKey?: string } | null)?.selectedOptionKey;
  return (
    <div className="space-y-3">
      {options.map((opt, idx) => {
        const isSelected = selectedKey === opt.optionKey;
        const label = String(opt.content.label ?? opt.optionKey);
        const sub = opt.content.sub ? String(opt.content.sub) : null;
        return (
          <button
            key={opt.id}
            type="button"
            disabled={disabled}
            onClick={() => onChange({ selectedOptionKey: opt.optionKey })}
            className={`flex w-full items-center justify-between rounded-2xl border-2 p-4 text-left transition ${
              isSelected
                ? 'border-[#7956CF] bg-[#F5F0FF] shadow-xs'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div>
              <p className="text-base font-bold text-[#11183C]">{label}</p>
              {sub && <p className="text-xs font-medium text-[#5A6282]">{sub}</p>}
            </div>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-extrabold ${
                isSelected
                  ? 'border-[#7956CF] bg-[#7956CF] text-white'
                  : 'border-slate-200 text-slate-500'
              }`}
            >
              {idx + 1}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ImageSelectionRenderer({
  options,
  selectedValue,
  onChange,
  disabled,
}: QuestionRendererProps) {
  const selectedKey = (selectedValue as { selectedOptionKey?: string } | null)?.selectedOptionKey;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((opt) => {
        const isSelected = selectedKey === opt.optionKey;
        return (
          <button
            key={opt.id}
            type="button"
            disabled={disabled}
            onClick={() => onChange({ selectedOptionKey: opt.optionKey })}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition ${
              isSelected
                ? 'border-[#7956CF] bg-[#F5F0FF]'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <span className="text-3xl font-bold text-[#7956CF]">
              {String(opt.content.symbol ?? opt.optionKey)}
            </span>
            <span className="mt-2 text-sm font-bold text-[#11183C]">
              {String(opt.content.label ?? '')}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function TrueOrFalseRenderer({ selectedValue, onChange, disabled }: QuestionRendererProps) {
  const answer = (selectedValue as { answer?: boolean } | null)?.answer;
  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        { label: 'True (正しい)', value: true },
        { label: 'False (間違い)', value: false },
      ].map((choice) => {
        const isSelected = answer === choice.value;
        return (
          <button
            key={String(choice.value)}
            type="button"
            disabled={disabled}
            onClick={() => onChange({ answer: choice.value })}
            className={`rounded-2xl border-2 py-6 text-center text-base font-extrabold transition ${
              isSelected
                ? 'border-[#7956CF] bg-[#F5F0FF] text-[#7956CF]'
                : 'border-slate-200 bg-white text-[#11183C] hover:border-slate-300'
            }`}
          >
            {choice.label}
          </button>
        );
      })}
    </div>
  );
}

export function SentenceBuildingRenderer({
  prompt,
  selectedValue,
  onChange,
  disabled,
}: QuestionRendererProps) {
  const bank = Array.isArray(prompt.tokens) ? (prompt.tokens as string[]) : [];
  const chosen = ((selectedValue as { tokens?: string[] } | null)?.tokens ?? []) as string[];

  const toggleToken = (token: string) => {
    if (disabled) return;
    if (chosen.includes(token)) {
      onChange({ tokens: chosen.filter((t) => t !== token) });
    } else {
      onChange({ tokens: [...chosen, token] });
    }
  };

  return (
    <div className="space-y-5">
      <div className="min-h-16 rounded-2xl border-2 border-dashed border-purple-200 bg-[#FAF8FF] p-4">
        <div className="flex flex-wrap gap-2">
          {chosen.length === 0 ? (
            <span className="text-sm text-slate-400">Tap words below to build the sentence...</span>
          ) : (
            chosen.map((token) => (
              <button
                key={token}
                type="button"
                disabled={disabled}
                onClick={() => toggleToken(token)}
                className="rounded-xl border border-[#7956CF] bg-white px-3.5 py-2 text-sm font-bold text-[#11183C] shadow-xs"
              >
                {token}
              </button>
            ))
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {bank.map((token) => {
          const used = chosen.includes(token);
          return (
            <button
              key={token}
              type="button"
              disabled={disabled || used}
              onClick={() => toggleToken(token)}
              className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition ${
                used
                  ? 'border-slate-100 bg-slate-100 text-transparent'
                  : 'border-slate-200 bg-white text-[#11183C] hover:border-[#7956CF]'
              }`}
            >
              {token}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FillInBlanksRenderer({
  prompt,
  selectedValue,
  onChange,
  disabled,
}: QuestionRendererProps) {
  const blanks = ((selectedValue as { blanks?: string[] } | null)?.blanks ?? ['']) as string[];
  return (
    <div className="space-y-4">
      <p className="rounded-2xl bg-[#FAF8FF] p-4 text-base font-bold text-[#11183C]">
        {String(prompt.sentenceTemplate ?? '')}
      </p>
      <input
        type="text"
        disabled={disabled}
        value={blanks[0] ?? ''}
        onChange={(e) => onChange({ blanks: [e.target.value] })}
        placeholder="Type the missing word or particle..."
        className="h-12 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 text-base font-semibold text-[#11183C] focus:border-[#7956CF] focus:outline-none"
      />
    </div>
  );
}

export function ListeningRenderer(props: QuestionRendererProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-2xl border border-purple-100 bg-[#FAF8FF] p-4">
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7956CF] text-white shadow-sm hover:bg-[#6844BF]"
          aria-label="Play listening audio"
        >
          <Volume2 className="h-6 w-6" />
        </button>
        <div>
          <p className="text-sm font-extrabold text-[#11183C]">Audio Prompt</p>
          <p className="text-xs text-[#5A6282]">
            {String(props.prompt.audioHint ?? 'Listen carefully and select the matching answer.')}
          </p>
        </div>
      </div>
      <MultipleChoiceRenderer {...props} />
    </div>
  );
}

export function TranslationTypingRenderer({
  selectedValue,
  onChange,
  disabled,
}: QuestionRendererProps) {
  const text = (selectedValue as { text?: string } | null)?.text ?? '';
  return (
    <textarea
      rows={3}
      disabled={disabled}
      value={text}
      onChange={(e) => onChange({ text: e.target.value })}
      placeholder="Type your translation here..."
      className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-base font-medium text-[#11183C] focus:border-[#7956CF] focus:outline-none"
    />
  );
}

export function MatchingPairsRenderer({
  prompt,
  selectedValue,
  onChange,
  disabled,
}: QuestionRendererProps) {
  const leftItems = Array.isArray(prompt.left) ? (prompt.left as string[]) : [];
  const rightItems = Array.isArray(prompt.right) ? (prompt.right as string[]) : [];
  const pairs = ((selectedValue as { pairs?: Record<string, string> } | null)?.pairs ??
    {}) as Record<string, string>;

  return (
    <div className="space-y-3">
      {leftItems.map((left, idx) => (
        <div
          key={left}
          className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-3.5"
        >
          <span className="text-sm font-extrabold text-[#11183C]">{left}</span>
          <select
            disabled={disabled}
            value={pairs[left] ?? ''}
            onChange={(e) => onChange({ pairs: { ...pairs, [left]: e.target.value } })}
            aria-label={`Match for ${left}`}
            className="h-10 rounded-xl border border-slate-200 bg-[#FAF9FE] px-3 text-sm font-semibold text-[#11183C]"
          >
            <option value="">Select match #{idx + 1}...</option>
            {rightItems.map((right) => (
              <option key={right} value={right}>
                {right}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}
