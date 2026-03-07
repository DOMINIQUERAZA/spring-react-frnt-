import axios from 'axios';

const API = '/api/utilisateurs';

const UtilisateurService = {

    listerTous:  ()           => axios.get(API),
    trouverParId:(id)         => axios.get(`${API}/${id}`),
    creer:       (data)       => axios.post(API, data),
    modifier:    (id, data)   => axios.put(`${API}/${id}`, data),
    supprimer:   (id)         => axios.delete(`${API}/${id}`)

};

export default UtilisateurService;