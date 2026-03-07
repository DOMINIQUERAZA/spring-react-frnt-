import { useState, useEffect } from 'react';
import UtilisateurFormulaire from './components/UtilisateurFormulaire';
import UtilisateurListe from './components/UtilisateurListe';
import UtilisateurService from './components/UtilisateurService';
import './App.css';

function App() {

    const [utilisateurs,        setUtilisateurs]        = useState([]);
    const [utilisateurAModifier, setUtilisateurAModifier] = useState(null);
    const [chargement,          setChargement]          = useState(false);
    const [message,             setMessage]             = useState({ text: '', type: '' });

    useEffect(() => { charger(); }, []);

    const charger = async () => {
        setChargement(true);
        try {
            const res = await UtilisateurService.listerTous();
            setUtilisateurs(res.data);
        } catch {
            afficherMessage("Erreur de connexion à l'API", 'error');
        } finally {
            setChargement(false);
        }
    };

    const sauvegarder = async (form) => {
        try {
            if (form.id) {
                await UtilisateurService.modifier(form.id, form);
                afficherMessage('Utilisateur modifié ! ✅', 'success');
            } else {
                await UtilisateurService.creer(form);
                afficherMessage('Utilisateur ajouté ! ✅', 'success');
            }
            setUtilisateurAModifier(null);
            charger();
        } catch (e) {
            afficherMessage('Erreur : ' + (e.response?.data?.erreur ?? 'inconnue'), 'error');
        }
    };

    const supprimer = async (id) => {
        if (!window.confirm('Confirmer la suppression ?')) return;
        try {
            await UtilisateurService.supprimer(id);
            afficherMessage('Utilisateur supprimé ! ✅', 'success');
            charger();
        } catch {
            afficherMessage('Erreur lors de la suppression', 'error');
        }
    };

    const afficherMessage = (text, type) => {
        setMessage({ text, type });
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    };

    return (
        <div className="app">


            {message.text && (
                <div className={`alert alert-${message.type}`}>
                    {message.text}
                </div>
            )}

            <UtilisateurFormulaire
                utilisateurAModifier={utilisateurAModifier}
                onSauvegarde={sauvegarder}
                onAnnuler={() => setUtilisateurAModifier(null)}
            />

            <UtilisateurListe
                utilisateurs={utilisateurs}
                chargement={chargement}
                onModifier={setUtilisateurAModifier}
                onSupprimer={supprimer}
            />
        </div>
    );
}

export default App;