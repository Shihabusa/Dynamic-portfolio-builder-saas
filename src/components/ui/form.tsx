import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/cn";
import { Field } from "@/components/ui/confirm-dialog";

interface BaseProps {
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
  registration: UseFormRegisterReturn;
}

export function TextInput({
  label,
  hint,
  error,
  className,
  registration,
  ...rest
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      <input
        className={cn("input", error && "border-danger")}
        {...registration}
        {...rest}
      />
    </Field>
  );
}

export function TextArea({
  label,
  hint,
  error,
  className,
  registration,
  ...rest
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      <textarea
        className={cn("input resize-y", error && "border-danger")}
        {...registration}
        {...rest}
      />
    </Field>
  );
}

export function SelectInput({
  label,
  hint,
  error,
  className,
  registration,
  children,
  ...rest
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      <select
        className={cn("input cursor-pointer", error && "border-danger")}
        {...registration}
        {...rest}
      >
        {children}
      </select>
    </Field>
  );
}

export function InlineSelect({
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-9 cursor-pointer rounded-md border border-line bg-paper px-2 text-xs font-semibold text-ink-soft outline-none focus:border-ink",
        className,
      )}
      {...props}
    />
  );
}
