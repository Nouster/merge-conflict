---
mot: INACTIVITE
titre: Délai d'inactivité
niveau: 2
voir_aussi: [EXPIRATION, DECONNEXION, JETON]
docs:
  - titre: OWASP – Session Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
defis:
  - affirmation: "Un délai d'inactivité suffit sans durée maximale."
    reponse: faux
    explication: "Un utilisateur actif garderait sa session pour toujours."
    phrase: "Le délai d'inactivité ferme la session d'un poste laissé ouvert."
  - affirmation: "Le délai d'inactivité protège un poste laissé sans surveillance."
    reponse: vrai
    explication: "La session se ferme seule."
    phrase: "On le combine avec une durée maximale absolue."
---

## Définition

Le **délai d'inactivité** ferme une session **après un temps sans action** : 15 minutes, par exemple. Il protège un poste laissé ouvert. On le combine avec une **durée maximale absolue**, pour qu'une session active finisse aussi par expirer.

## Analogie

La lumière d'un couloir qui s'éteint quand personne ne passe.

## En pratique

```javascript
let minuteur;
function relancer() {
  clearTimeout(minuteur);
  minuteur = setTimeout(() => location.assign("/deconnexion"), 15 * 60 * 1000);
}
document.addEventListener("click", relancer);
```

## Pièges courants

- Ne gérer l'inactivité que côté navigateur, sans contrôle côté serveur.
- Oublier la durée maximale : un onglet qui se rafraîchit seul reste connecté des mois.

## À retenir

- Le délai d'inactivité ferme la session d'un poste laissé ouvert.
- On le combine avec une durée maximale absolue.
