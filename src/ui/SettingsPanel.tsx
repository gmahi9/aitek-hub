import type { Density, HubSettings, MotionPreference, ThemePreference } from "../core";
import { CloseGlyph } from "./icons";
import { useFocusTrap } from "./useFocusTrap";

type SettingsPanelProps = {
  open: boolean;
  settings: HubSettings;
  onClose: () => void;
  onChange: (patch: Partial<HubSettings>) => void;
};

const themeHints: Record<ThemePreference, string> = {
  light: "Frosted glass over sky, lavender, and white.",
  dark: "Dark glass over a cool night mesh.",
  system: "Follows this device.",
};

const densityHints: Record<Density, string> = {
  comfortable: "Roomier cards and sidebar rows.",
  compact: "A tighter shelf when you want more on screen.",
};

const motionHints: Record<MotionPreference, string> = {
  system: "Follows this device.",
  reduce: "Turns off lifts, fades, and sliding panels.",
  allow: "Keeps motion on, even if the device asks for less.",
};

export function SettingsPanel({ open, settings, onClose, onChange }: SettingsPanelProps) {
  const trapRef = useFocusTrap(open);
  if (!open) return null;

  return (
    <div className="scrim scrim-sheet" onMouseDown={onClose}>
      <div
        ref={trapRef}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="sheet-head">
          <div>
            <p className="eyebrow">Display</p>
            <h2 id="settings-title">Settings</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close settings" data-autofocus>
            <CloseGlyph />
          </button>
        </header>
        <div className="sheet-body">
          <Segment
            label="Theme"
            hint={themeHints[settings.theme]}
            value={settings.theme}
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "system", label: "System" },
            ]}
            onChange={(theme) => onChange({ theme })}
          />
          <Segment
            label="Density"
            hint={densityHints[settings.density]}
            value={settings.density}
            options={[
              { value: "comfortable", label: "Comfortable" },
              { value: "compact", label: "Compact" },
            ]}
            onChange={(density) => onChange({ density })}
          />
          <Segment
            label="Motion"
            hint={motionHints[settings.motion]}
            value={settings.motion}
            options={[
              { value: "system", label: "System" },
              { value: "reduce", label: "Reduce" },
              { value: "allow", label: "Allow" },
            ]}
            onChange={(motion) => onChange({ motion })}
          />
          <p className="saved-note">Saved in this browser.</p>
        </div>
      </div>
    </div>
  );
}

function Segment<T extends string>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  label: string;
  hint: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="segment">
      <legend>{label}</legend>
      <div className="segment-row" role="radiogroup" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="hint">{hint}</p>
    </fieldset>
  );
}
