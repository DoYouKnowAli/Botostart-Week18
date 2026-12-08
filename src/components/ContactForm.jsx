import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactSchema, emptyContactValues } from "../schemas/contactSchema";
import inputs from "../constants/inputs";
import Input from "./ui/Input";
import styles from "./Contacts.module.css";

/**
 * Reusable contact form powered by react-hook-form + yup.
 *
 * @param {object} props
 * @param {object|null} props.defaultValues - Contact data when editing
 * @param {boolean} props.isEditing
 * @param {boolean} props.loading
 * @param {(data: object) => void} props.onValidSubmit - Called after successful validation
 * @param {() => void} [props.onCancel]
 */

function ContactForm({
  defaultValues = null,
  isEditing = false,
  loading = false,
  onValidSubmit,
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: emptyContactValues,
    mode: "onBlur",
  });

  useEffect(() => {
    if (defaultValues) {
      reset({
        name: defaultValues.name ?? "",
        lastName: defaultValues.lastName ?? "",
        email: defaultValues.email ?? "",
        phoneNumber: defaultValues.phoneNumber ?? "",
      });
    } else {
      reset(emptyContactValues);
    }
  }, [defaultValues, reset]);

  const onSubmit = (data) => {
    onValidSubmit(data);
  };

  return (
    <div className={styles.formCard}>
      <h2 className={styles.formTitle}>
        {isEditing ? "Edit contact" : "📲 Add your contacts"}
      </h2>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        {inputs.map((input) => (
          <Input
            key={input.name}
            name={input.name}
            type={input.type}
            placeholder={input.placeholder}
            autoComplete={input.autoComplete}
            error={errors[input.name]?.message}
            disabled={loading}
            register={register(input.name)}
          />
        ))}

        <div className={styles.formActions}>
          <button
            type="submit"
            className={styles.primaryBtn}
            disabled={loading}
          >
            {loading ? "Saving..." : isEditing ? "Update" : "Add contact"}
          </button>

          {isEditing && onCancel && (
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
