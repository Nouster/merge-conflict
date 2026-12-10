---
mot: SERVEUR
titre: Serveur
niveau: 1
voir_aussi: [DISTANT, HOTE, PUSH, PULL]
docs:
  - titre: Pro Git – Git sur le serveur
    url: https://git-scm.com/book/fr/v2/Git-sur-le-serveur-Les-protocoles
defis:
  - affirmation: "Git ne fonctionne qu'avec un serveur central."
    reponse: faux
    explication: "Il fonctionne en local ; le serveur ne sert qu'à partager."
    phrase: "Croire qu'il est indispensable à Git : on peut tout faire en local."
  - affirmation: "Le serveur garde une copie partagée du dépôt."
    reponse: vrai
    explication: "On y envoie avec `push` et on y récupère avec `pull`."
    phrase: "Partage, pas nécessaire pour travailler."
---

## Définition

Le **serveur** est la **machine qui héberge le dépôt partagé** : GitHub, GitLab, ou un serveur de l'entreprise. C'est le point de rencontre de l'équipe.

## Analogie

Le point de rendez-vous de l'équipe : chacun y dépose et y reprend son travail.

## En pratique

```bash
git remote -v                 # adresse du serveur
git push origin main          # dépose sur le serveur
git pull origin main          # reprend depuis le serveur
```

## Pièges courants

- Croire qu'il est indispensable à Git : on peut tout faire en local.
- Oublier que le serveur est une copie : si personne n'a `push`, il n'a rien.

## À retenir

- Partage, pas nécessaire pour travailler.
- `push` dépose, `pull` récupère.
