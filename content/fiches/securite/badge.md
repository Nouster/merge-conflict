---
mot: BADGE
titre: "Badge d'accès"
niveau: 1
voir_aussi: [ACCESS, IDENTITY]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Prêter son badge quelques minutes est sans conséquence."
    reponse: faux
    explication: "Les actions sont tracées à votre nom."
    phrase: "Un badge est personnel et ne se prête pas."
  - affirmation: "Un badge perdu doit être désactivé rapidement."
    reponse: vrai
    explication: "Sinon son détenteur peut entrer."
    phrase: "Un badge perdu se signale tout de suite pour être désactivé."
---

## Définition

Un **badge** est un **objet que l'on possède** pour prouver qu'on a le droit d'entrer. Il est personnel : les passages sont enregistrés à votre nom.

## Analogie

La clé de chez soi, mais avec un registre qui note chaque ouverture.

## En pratique

```yaml
badge:
  titulaire: m.martin
  zones: [accueil, bureaux]   # pas la salle serveurs
  expiration: 2027-06-30
```

## Pièges courants

- Prêter son badge à un collègue qui a oublié le sien.
- Tenir la porte à un inconnu sans qu'il badge.

## À retenir

- Un badge est personnel et ne se prête pas.
- Un badge perdu se signale tout de suite pour être désactivé.
