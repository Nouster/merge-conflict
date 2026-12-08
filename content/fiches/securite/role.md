---
mot: ROLE
titre: Rôle
niveau: 1
voir_aussi: [SUDO, JETON, AUTHENTIFIER]
docs:
  - titre: OWASP – Authorization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Masquer le bouton « Supprimer » aux lecteurs suffit à protéger l'action."
    reponse: faux
    explication: "Il faut vérifier le rôle côté serveur : la requête peut être envoyée sans le bouton."
    phrase: "Cacher seulement le bouton côté interface : la requête peut être envoyée sans lui ; il faut vérifier côté serveur."
  - affirmation: "Avec des rôles, changer quelqu'un de poste se fait en changeant son rôle."
    reponse: vrai
    explication: "Ses droits suivent automatiquement."
    phrase: "On change le rôle, les droits suivent."
---

## Définition

Un **rôle** regroupe des droits sous un nom : `admin`, `editeur`, `lecteur`. On attribue un rôle à chaque utilisateur, et le serveur vérifie le rôle **avant chaque action sensible**.

## Analogie

Les badges d'un bureau : le badge « visiteur » ouvre l'accueil, le badge « technicien » ouvre aussi la salle des serveurs.

## En pratique

```json
{
  "utilisateur": "ada",
  "role": "editeur",
  "droits": ["lire", "modifier"],
  "interdit": ["supprimer"]
}
```

## Pièges courants

- Cacher seulement le bouton côté interface : la requête peut être envoyée sans lui ; il faut vérifier côté serveur.
- Donner le rôle admin « pour aller plus vite » : chaque erreur ou compte volé devient grave.

## À retenir

- Un nom pour un groupe de droits.
- On change le rôle, les droits suivent.
- Toujours vérifié côté serveur.
