const UtilisateurListe = ({ utilisateurs, onModifier, onSupprimer, chargement }) => {
    return (
        <div className="card">
            <h2>
                 Liste des utilisateurs
                <span className="badge">({utilisateurs.length} au total)</span>
            </h2>

            {chargement ? (
                <div className="centre">Chargement...</div>
            ) : utilisateurs.length === 0 ? (
                <div className="centre">Aucun utilisateur trouvé.</div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nom</th>
                            <th>Prénom</th>
                            <th>Email</th>
                            <th>Téléphone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {utilisateurs.map((u, i) => (
                            <tr key={u.id} className={i % 2 === 0 ? '' : 'row-alt'}>
                                <td>{u.id}</td>
                                <td>{u.nom}</td>
                                <td>{u.prenom}</td>
                                <td>{u.email}</td>
                                <td>{u.telephone || '-'}</td>
                                <td>
                                    <button className="btn btn-orange"
                                            onClick={() => onModifier(u)}>
                                         Modifier
                                    </button>
                                    <button className="btn btn-red"
                                            onClick={() => onSupprimer(u.id)}>
                                         Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default UtilisateurListe;