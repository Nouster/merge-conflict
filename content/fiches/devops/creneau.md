---
mot: CRENEAU
titre: Créneau de maintenance
niveau: 1
voir_aussi: [COUPURE, ANNONCE, DEPLOIEMENT]
docs:
  - titre: Google SRE Book – Release Engineering
    url: https://sre.google/sre-book/release-engineering/
defis:
  - affirmation: "Le meilleur créneau est le lundi à 10 h."
    reponse: faux
    explication: "On choisit le moment où le trafic est le plus faible."
    phrase: "On le choisit quand le trafic est le plus faible."
  - affirmation: "Le créneau s'annonce aux utilisateurs à l'avance."
    reponse: vrai
    explication: "Ils savent quand éviter le service."
    phrase: "Le créneau s'annonce aux utilisateurs à l'avance."
---

## Définition

Un **créneau de maintenance** est une **plage horaire réservée** pour intervenir sur la production, choisie quand le trafic est le plus faible : la nuit, le dimanche matin.

## Analogie

La fermeture du métro la nuit pour les travaux : on choisit l'heure où il y a le moins de voyageurs.

## En pratique

```bash
# lancer la mise à jour à 2 h du matin avec at
echo "./deploy.sh prod 1.4.0" | at 02:00
```

## Pièges courants

- Choisir l'heure sans regarder les courbes de trafic.
- Dépasser le créneau sans prévenir personne.

## À retenir

- On le choisit quand le trafic est le plus faible.
- Le créneau s'annonce aux utilisateurs à l'avance.
