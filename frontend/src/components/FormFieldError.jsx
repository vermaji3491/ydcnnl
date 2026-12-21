export default function FormFieldError({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} className="form-validation-error" role="alert">
      {message}
    </p>
  );
}
