// ─── TextInput, TextArea — free text ─────────────────────────────────────────
//
//   <Field label="Email" error={error}>
//     <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
//   </Field>
//
// Inside a Field they take its id, error state and description automatically.
// readOnly gets the dashed read-only look (ui-input-readonly), because a
// locked field that looks editable silently swallows keystrokes.

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useFieldControl } from "./Field";
import { cx } from "../utils/cx";

export const TextInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function TextInput({ className, readOnly, id, type = "text", ...rest }, ref) {
    const control = useFieldControl(id);
    return (
      <input
        ref={ref}
        type={type}
        readOnly={readOnly}
        className={cx("ui-input", readOnly && "ui-input-readonly", className)}
        {...control}
        {...rest}
      />
    );
  },
);

export const TextArea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function TextArea({ className, readOnly, id, rows = 4, ...rest }, ref) {
    const control = useFieldControl(id);
    return (
      <textarea
        ref={ref}
        rows={rows}
        readOnly={readOnly}
        className={cx("ui-input resize-y", readOnly && "ui-input-readonly", className)}
        {...control}
        {...rest}
      />
    );
  },
);
