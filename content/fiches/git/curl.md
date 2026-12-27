---
mot: "CURL"
titre: "curl"
niveau: 2
voir_aussi: [REST, JSON]
docs:
  - titre: "Documentation référence – curl"
    url: https://curl.se/docs/manpage.html
defis:
  - affirmation: "`curl` ne sait que télécharger des fichiers."
    reponse: faux
    explication: "Il envoie toutes sortes de requêtes."
    phrase: "Écrire un jeton en clair dans la commande gardée dans l'historique."
  - affirmation: "`-X POST` change la méthode."
    reponse: vrai
    explication: "`-H` ajoute un en-tête."
    phrase: "`-H` ajoute un en-tête."
---

## Définition

**`curl`** envoie des **requêtes HTTP** depuis le terminal, par exemple à l'API d'une forge.

## Analogie

Un facteur qui porte la demande et rapporte la réponse.

## En pratique

```bash
curl https://api.github.com/repos/git/git
```

## Pièges courants

- Écrire un jeton en clair dans la commande gardée dans l'historique.
- Ignorer le code d'erreur HTTP.

## À retenir

- `-H` ajoute un en-tête.
- `gh api` gère l'authentification à sa place.
