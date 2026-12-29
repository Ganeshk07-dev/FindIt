function Field({ label, htmlFor, error, full, children }) {
  return (
    <div className={full ? "field field--full" : "field"}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default Field;