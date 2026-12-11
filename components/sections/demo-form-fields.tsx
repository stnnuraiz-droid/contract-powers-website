import { AlertIcon, ChevronDownIcon } from "@/components/ui/icons";

/** Field pieces of the free audit form; ids follow `demo-<name>` so errors and labels line up. */

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="demo-error">
      <AlertIcon />
      <span>{error}</span>
    </p>
  );
}

const invalidProps = (id: string, error?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

interface TextFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  maxLength?: number;
  error?: string;
}

export function TextField({ name, label, placeholder, type = "text", autoComplete, maxLength = 255, error }: TextFieldProps) {
  const id = `demo-${name}`;
  return (
    <div className="demo-field">
      <label htmlFor={id} className="demo-label">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        required
        className="demo-input"
        {...invalidProps(id, error)}
      />
      <FieldError id={id} error={error} />
    </div>
  );
}

interface ChoiceProps {
  name: string;
  label: string;
  options: readonly string[];
  error?: string;
}

/** Pick one or more: checkboxes drawn as chips (the old site's contract-type chips). */
export function ChipsField({ name, label, options, error }: ChoiceProps) {
  const id = `demo-${name}`;
  return (
    <fieldset id={id} className="demo-field demo-chips-field" {...invalidProps(id, error)}>
      <legend className="demo-label">{label}</legend>
      <div className="demo-chips">
        {options.map((option) => (
          <label key={option} className="demo-chip">
            <input type="checkbox" name={name} value={option} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
      <FieldError id={id} error={error} />
    </fieldset>
  );
}

export function SelectField({ name, label, options, placeholder, error }: ChoiceProps & { placeholder: string }) {
  const id = `demo-${name}`;
  return (
    <div className="demo-field">
      <label htmlFor={id} className="demo-label">
        {label}
      </label>
      <div className="demo-select">
        <select id={id} name={name} defaultValue="" required className="demo-input" {...invalidProps(id, error)}>
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="demo-select-icon" />
      </div>
      <FieldError id={id} error={error} />
    </div>
  );
}

export function TextAreaField({ name, label, placeholder, error }: Omit<TextFieldProps, "type" | "autoComplete" | "maxLength">) {
  const id = `demo-${name}`;
  return (
    <div className="demo-field">
      <label htmlFor={id} className="demo-label">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={4}
        maxLength={2000}
        placeholder={placeholder}
        className="demo-input demo-textarea"
        {...invalidProps(id, error)}
      />
      <FieldError id={id} error={error} />
    </div>
  );
}
