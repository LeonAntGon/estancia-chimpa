"use client";

import PhoneInput, { getCountries, getCountryCallingCode } from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import es from "react-phone-number-input/locale/es";
import "react-phone-number-input/style.css";

// Nombre del país con su código, para elegirlo en la lista.
const LABELS = {
  ...es,
  ...Object.fromEntries(getCountries().map((c) => [c, `${es[c]} (+${getCountryCallingCode(c)})`])),
};

/** WhatsApp con bandera y código de país, igual que el formulario de La Norita. Devuelve formato E.164. */
export function PhoneField({ id, value, onChange, invalid, describedBy }: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
  describedBy: string;
}) {
  return (
    <PhoneInput
      international
      countryCallingCodeEditable={false}
      defaultCountry="AR"
      flags={flags}
      labels={LABELS}
      value={value || undefined}
      onChange={(next) => onChange(next || "")}
      placeholder="+54 9 3868 12 3456…"
      countrySelectProps={{ "aria-label": "País del WhatsApp" }}
      numberInputProps={{
        id,
        name: "telefono",
        autoComplete: "tel",
        required: true,
        "data-field": "telefono",
        "aria-invalid": invalid,
        "aria-describedby": describedBy,
      }}
    />
  );
}
