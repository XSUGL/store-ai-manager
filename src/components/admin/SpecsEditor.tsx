"use client";

import { useState } from "react";

interface SpecsEditorProps {
  specs: Record<string, string>;
  onChange: (specs: Record<string, string>) => void;
}

export default function SpecsEditor({ specs, onChange }: SpecsEditorProps) {
  const [pairs, setPairs] = useState<[string, string][]>(
    Object.entries(specs).length > 0 ? Object.entries(specs) : [["", ""]]
  );

  const updatePairs = (newPairs: [string, string][]) => {
    setPairs(newPairs);
    const obj: Record<string, string> = {};
    newPairs.forEach(([k, v]) => {
      if (k.trim()) obj[k.trim()] = v;
    });
    onChange(obj);
  };

  const addRow = () => updatePairs([...pairs, ["", ""]]);

  const removeRow = (index: number) => {
    const next = pairs.filter((_, i) => i !== index);
    updatePairs(next.length > 0 ? next : [["", ""]]);
  };

  const updateValue = (index: number, field: 0 | 1, value: string) => {
    const next = [...pairs] as [string, string][];
    next[index] = [...next[index]] as [string, string];
    next[index][field] = value;
    updatePairs(next);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm text-muted-foreground">Specifications</label>
      {pairs.map(([key, value], i) => (
        <div key={i} className="flex gap-2">
          <input
            value={key}
            onChange={(e) => updateValue(i, 0, e.target.value)}
            placeholder="Key"
            className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
          />
          <input
            value={value}
            onChange={(e) => updateValue(i, 1, e.target.value)}
            placeholder="Value"
            className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
          />
          <button
            onClick={() => removeRow(i)}
            className="text-muted-foreground hover:text-red-400 transition-colors px-2"
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
      <button
        onClick={addRow}
        className="text-xs text-accent hover:underline"
      >
        + Add spec
      </button>
    </div>
  );
}
