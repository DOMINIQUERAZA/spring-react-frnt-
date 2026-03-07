import { useState, useEffect } from "react";

// ✅ VIDE en dehors du composant — référence stable
const VIDE = { nom: "", prenom: "", email: "", telephone: "" };

const UtilisateurFormulaire = ({
  utilisateurAModifier,
  onSauvegarde,
  onAnnuler,
}) => {

  const [form,   setForm]   = useState(VIDE);
  const [errors, setErrors] = useState({});

  // ✅ useEffect corrigé — VIDE est stable, pas de warning
  useEffect(() => {
    setForm(utilisateurAModifier ? { ...utilisateurAModifier } : VIDE);
    setErrors({});
  }, [utilisateurAModifier]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const valider = () => {
    const err = {};
    if (!form.nom.trim())    err.nom    = "Le nom est obligatoire";
    if (!form.prenom.trim()) err.prenom = "Le prénom est obligatoire";
    if (!form.email.trim())  err.email  = "L'email est obligatoire";
    else if (!/\S+@\S+\.\S+/.test(form.email))
                             err.email  = "Email invalide";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (valider()) onSauvegarde(form);
  };

  return (
    <div className="card">
      <h2>
        {utilisateurAModifier ? " Modifier" : " Ajouter"} un utilisateur
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid-2">
          <div className="form-group">
            <label>Nom *</label>
            <input
              className={errors.nom ? "input-error" : ""}
              type="text"
              name="nom"
              value={form.nom}
              onChange={handleChange}
              placeholder="Nom"
            />
            {errors.nom && <span className="error-msg">{errors.nom}</span>}
          </div>

          <div className="form-group">
            <label>Prénom *</label>
            <input
              className={errors.prenom ? "input-error" : ""}
              type="text"
              name="prenom"
              value={form.prenom}
              onChange={handleChange}
              placeholder="Prénom"
            />
            {errors.prenom && (
              <span className="error-msg">{errors.prenom}</span>
            )}
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              className={errors.email ? "input-error" : ""}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />
            {errors.email && (
              <span className="error-msg">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label>Téléphone</label>
            <input
              type="text"
              name="telephone"
              value={form.telephone ?? ""}
              onChange={handleChange}
              placeholder="Téléphone"
            />
          </div>
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-green">
            {utilisateurAModifier ? " Modifier" : " Ajouter"}
          </button>
          {utilisateurAModifier && (
            <button type="button" className="btn btn-gray" onClick={onAnnuler}>
              ❌ Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default UtilisateurFormulaire;