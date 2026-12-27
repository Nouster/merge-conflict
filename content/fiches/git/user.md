---
mot: "USER"
titre: "Identité utilisateur"
niveau: 2
voir_aussi: [SIGN, TEAM]
docs:
  - titre: "Documentation Git – Identité utilisateur"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Git vérifie l'identité saisie dans `user.name`."
    reponse: faux
    explication: "Il ne la vérifie pas."
    phrase: "Valider avec son adresse personnelle au travail."
  - affirmation: "Un dépôt peut avoir sa propre adresse."
    reponse: vrai
    explication: "Ces réglages nomment l'auteur."
    phrase: "Ces réglages nomment l'auteur."
---

## Définition

**`user.name`** et **`user.email`** donnent l'**auteur** inscrit dans chaque commit.

## Analogie

La signature au bas d'une lettre.

## En pratique

```bash
git config --global user.name "Ada"
git config --global user.email "ada@exemple.fr"
```

## Pièges courants

- Valider avec son adresse personnelle au travail.
- Croire que ce nom prouve l'identité.

## À retenir

- Ces réglages nomment l'auteur.
- Ils ne prouvent rien sans signature.
