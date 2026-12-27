---
mot: GUEST
titre: "Compte invité"
niveau: 1
voir_aussi: [USER, ADMIN, ACCESS]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un compte invité peut garder les droits d'administration sans risque."
    reponse: faux
    explication: "Il doit avoir le moins de droits possible."
    phrase: "Un compte invité n'a que le strict minimum de droits."
  - affirmation: "Le Wi-Fi invité est séparé du réseau interne."
    reponse: vrai
    explication: "Les visiteurs n'atteignent pas les machines de l'entreprise."
    phrase: "Un compte invité se désactive quand il ne sert plus."
---

## Définition

Un compte **guest** (invité) donne un **accès temporaire et très limité** à un visiteur, sans lui ouvrir le reste du système.

## Analogie

Le badge visiteur : il ouvre l'accueil, pas la salle des serveurs.

## En pratique

```bash
# Vérifier si un compte invité existe et s'il a expiré
getent passwd guest || echo "aucun compte guest"
```

## Pièges courants

- Laisser un compte invité actif après la visite.
- Partager le Wi-Fi interne au lieu du réseau invité.

## À retenir

- Un compte invité n'a que le strict minimum de droits.
- Un compte invité se désactive quand il ne sert plus.
