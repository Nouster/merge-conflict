---
mot: EMPATHIE
titre: Empathie
niveau: 1
voir_aussi: [CULTURE, OPS, SILO]
docs:
  - titre: Google SRE Book – Postmortem Culture
    url: https://sre.google/sre-book/postmortem-culture/
defis:
  - affirmation: "L'empathie n'a rien à voir avec la technique."
    reponse: faux
    explication: "Elle change la façon d'écrire du code exploitable."
    phrase: "Elle se voit dans des logs clairs et des messages d'erreur utiles."
  - affirmation: "Participer aux astreintes aide les devs à comprendre l'exploitation."
    reponse: vrai
    explication: "On vit les pannes de l'autre côté."
    phrase: "Participer aux astreintes aide les devs à comprendre l'exploitation."
---

## Définition

L'**empathie** consiste à se mettre **à la place des autres équipes** : celle qui sera réveillée la nuit, celle qui reçoit le ticket. Elle pousse à écrire des logs clairs et des messages d'erreur utiles.

## Analogie

Ranger la cuisine en pensant à la personne qui cuisinera après soi.

## En pratique

```bash
# un message d'erreur pensé pour la personne d'astreinte
echo "ERREUR : base injoignable (db:5432). Voir runbook/db.md" >&2
```

## Pièges courants

- Écrire « erreur inconnue » dans un log.
- Juger une équipe sans connaître ses contraintes.

## À retenir

- Participer aux astreintes aide les devs à comprendre l'exploitation.
- Elle se voit dans des logs clairs et des messages d'erreur utiles.
