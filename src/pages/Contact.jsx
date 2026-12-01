import { useState } from "react";
import { useForm } from "react-hook-form";

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

export default function Contact() {
  const [sent, setSent] = useState(null);
  const [serverError, setServerError] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: "", email: "", character: "", message: "" } });

  const onSubmit = async (values) => {
    setSent(null);
    setServerError(null);

    if (!ENDPOINT) {
      setServerError("El formulario no está configurado (falta VITE_FORM_ENDPOINT).");
      return;
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      setSent(values.character);
      reset();
    } catch {
      setServerError("No se pudo enviar tu sugerencia. Inténtalo de nuevo en unos minutos.");
    }
  };

  return (
    <section className="form-page">
      <h1>Sugiere un personaje</h1>
      <p className="muted">¿Echas en falta a alguien? Cuéntanoslo.</p>

      {sent && <p className="status status--ok" role="status">¡Gracias! Hemos recibido tu sugerencia: {sent}.</p>}
      {serverError && <p className="status status--error" role="alert">{serverError}</p>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="form">
        <label>
          Nombre
          <input {...register("name", { required: "Escribe tu nombre", minLength: { value: 2, message: "Mínimo 2 caracteres" } })} />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </label>

        <label>
          Email
          <input type="email" {...register("email", { required: "Escribe tu email", pattern: { value: /^\S+@\S+\.\S+$/, message: "Email no válido" } })} />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </label>

        <label>
          Nombre del personaje
          <input {...register("character", { required: "Indica el personaje" })} />
          {errors.character && <span className="error">{errors.character.message}</span>}
        </label>

        <label>
          Mensaje
          <textarea rows="4" {...register("message", { required: "Cuéntanos algo más", minLength: { value: 10, message: "Mínimo 10 caracteres" } })} />
          {errors.message && <span className="error">{errors.message.message}</span>}
        </label>

        <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Enviando…" : "Enviar sugerencia"}</button>
      </form>
    </section>
  );
}
