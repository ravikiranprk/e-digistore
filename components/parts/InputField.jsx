export default function InputField({ field }) {
  return (
    <div className="form-item">
      <label>{field.labelText}</label> <br />
      <input
        type={field.inputType}
        id={field.id}
        value={field.value}
        onChange={field.onChangeFn}
        name={field.name}
        placeholder={field.placeholder}
      />
    </div>
  );
}
