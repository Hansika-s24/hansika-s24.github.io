import { Fragment } from "react";

/** Renders a string where **double asterisks** mark bold keywords. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

/** Same text with the markers removed, for plain-text places like the terminal. */
export const plain = (text: string) => text.replace(/\*\*/g, "");
