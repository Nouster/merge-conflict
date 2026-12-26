---
mot: "IDENTITE"
titre: "Identité Git"
niveau: 1
voir_aussi: ["EMAIL", "COMPTE", "AUTEUR", "CONFIG"]
docs:
  - titre: "Documentation Git – Identité Git"
    url: https://git-scm.com/docs/gittutorial
defis:
  - affirmation: "Git vérifie l'identité auprès d'un serveur."
    reponse: faux
    explication: "Git ne la vérifie pas."
    phrase: "Croire que l'identité Git prouve qui a écrit : elle n'est pas vérifiée."
  - affirmation: "On peut la régler par dépôt."
    reponse: vrai
    explication: "L'identité est `user.name` plus `user.email`."
    phrase: "L'identité est `user.name` plus `user.email`."
---

## Définition

L'**identité** Git est le **nom et l'adresse** à régler avant le premier commit, inscrits ensuite dans chacun d'eux.

## Analogie

La signature au bas d'une lettre.

## En pratique

```bash
git config --global user.name "Ada Lovelace"
git config --global user.email "ada@exemple.fr"
```

## Pièges courants

- Croire que l'identité Git prouve qui a écrit : elle n'est pas vérifiée.
- Commiter avec le nom d'un ancien poste.

## À retenir

- L'identité est `user.name` plus `user.email`.
- Seule une signature prouve l'auteur.
