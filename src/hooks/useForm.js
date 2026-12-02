import { useState } from "react";

/*
  Estado de un formulario en UN objeto + sus errores de validación.
    const { values, errors, handleChange, isValid, reset } = useForm(INITIAL_FORM, validate);

  - handleChange sirve para todos los inputs: la clave sale del `name` (también checkbox y select).
  - validate(values) devuelve un objeto { campo: "mensaje" }; vacío = todo correcto.
  - isValid() valida, guarda los errores y devuelve true/false.
*/
export const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const isValid = () => {
    const newErrors = validate(values);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, errors, handleChange, isValid, reset };
};
