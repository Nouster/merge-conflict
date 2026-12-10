---
mot: MENTION
titre: Mention
niveau: 2
voir_aussi: [REVIEWER, LABEL, TEMPLATE, CHECKS]
docs:
  - titre: GitHub – Mentions
    url: https://docs.github.com/fr/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#mentioning-people-and-teams
defis:
  - affirmation: "Une mention envoie un e-mail à toute l'organisation."
    reponse: faux
    explication: "Elle ne prévient que la personne ou l'équipe nommée."
    phrase: "Mentionner trop de monde : chacun reçoit du bruit et finit par ignorer."
  - affirmation: "On peut mentionner une équipe entière avec `@organisation/equipe`."
    reponse: vrai
    explication: "Tous ses membres sont prévenus."
    phrase: "À utiliser avec modération."
---

## Définition

Une **mention** (`@nom`) **prévient une personne ou une équipe** dans un commentaire : elle reçoit une notification et peut rejoindre la discussion.

## Analogie

Interpeller quelqu'un par son prénom dans une réunion : il sait qu'on lui parle.

## En pratique

```bash
gh pr comment 42 --body "@marie peux-tu relire la partie paiement ?"
```

## Pièges courants

- Mentionner trop de monde : chacun reçoit du bruit et finit par ignorer.
- Mentionner une équipe pour une question qui concerne une personne.

## À retenir

- `@nom` : notification ciblée.
- À utiliser avec modération.
