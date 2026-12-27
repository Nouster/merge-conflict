---
mot: EDR
titre: EDR
niveau: 3
voir_aussi: [ISOLATE, SIEM, ANTIVIRUS]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "Un EDR est un antivirus classique à signatures."
    reponse: faux
    explication: "Il observe les comportements et garde un historique."
    phrase: "Un EDR observe les comportements, pas seulement des signatures."
  - affirmation: "L'historique d'un EDR aide à reconstituer l'attaque."
    reponse: vrai
    explication: "Quels processus, quand, par qui."
    phrase: "Son historique aide à reconstituer l'attaque."
---

## Définition

Un **EDR** (Endpoint Detection and Response) est un agent installé sur chaque poste et serveur. Il **observe les comportements** (processus, fichiers, connexions), **détecte** ce qui est suspect, peut **bloquer** et **isoler** à distance, et garde un **historique** précieux pour l'enquête.

## Analogie

Une caméra avec enregistrement dans chaque pièce, reliée à un poste de garde.

## En pratique

```bash
# Ce qu'un EDR enregistre en continu, vu à la main : l'arbre des processus
ps -eo pid,ppid,user,lstart,cmd --forest | head -20
```

## Pièges courants

- Croire qu'un EDR dispense de mises à jour et de bons droits.
- Le désactiver sur les serveurs « pour les performances ».

## À retenir

- Un EDR observe les comportements, pas seulement des signatures.
- Son historique aide à reconstituer l'attaque.
