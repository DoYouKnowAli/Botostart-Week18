import * as yup from "yup";

export const contactSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),

  lastName: yup
    .string()
    .trim()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters"),

  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Enter a valid email"),

  phoneNumber: yup
    .string()
    .trim()
    .required("Phone number is required")
    .test(
      "phone-format",
      "Enter a valid phone (e.g. +989123456789)",
      (value) => {
        if (!value) return false;
        const cleaned = value.replace(/[\s\-()]/g, "");
        return /^\+?\d{7,15}$/.test(cleaned);
      },
    ),
});

export const emptyContactValues = {
  name: "",
  lastName: "",
  email: "",
  phoneNumber: "",
};
