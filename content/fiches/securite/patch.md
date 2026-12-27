---
mot: PATCH
titre: "Correctif"
niveau: 1
voir_aussi: [UPDATE, FLAW, ZERODAY]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Une faille corrigée par l'éditeur ne me concerne plus même sans installer le patch."
    reponse: faux
    explication: "La machine reste vulnérable."
    phrase: "Un patch corrige un défaut précis."
  - affirmation: "Les attaquants étudient les correctifs pour viser les retardataires."
    reponse: vrai
    explication: "La fenêtre se compte parfois en heures."
    phrase: "Après publication d'un correctif, les attaques se multiplient."
---

## Définition

Un **patch** est un **correctif ciblé** d'un logiciel. Une fois publié, la faille est connue de tous : il faut l'appliquer vite.

## Analogie

Une rustine posée sur une chambre à air percée.

## En pratique

```bash
# Voir les correctifs disponibles (Debian)
apt list --upgradable
```

## Pièges courants

- Attendre des mois pour appliquer un correctif de sécurité.
- Ignorer les bibliothèques utilisées par ses applications.

## À retenir

- Un patch corrige un défaut précis.
- Après publication d'un correctif, les attaques se multiplient.
