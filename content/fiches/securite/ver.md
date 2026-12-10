---
mot: VER
titre: Ver informatique
niveau: 1
voir_aussi: [MALWARE, MISEAJOUR, PAREFEU]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "Un ver a besoin qu'on ouvre un fichier pour se propager."
    reponse: faux
    explication: "Il se propage seul."
    phrase: "Un ver se propage seul, sans action humaine."
  - affirmation: "Fermer un port inutile peut stopper un ver."
    reponse: vrai
    explication: "Il ne peut plus entrer."
    phrase: "Fermer les ports inutiles et mettre à jour le freine."
---

## Définition

Un **ver** est un programme qui se **copie tout seul** de machine en machine, sans action humaine, en profitant d'une faille réseau. WannaCry, en 2017, a ainsi touché des centaines de milliers d'ordinateurs en quelques jours. Mises à jour et pare-feu le freinent.

## Analogie

Une rumeur qui se répand seule, de bouche à oreille.

## En pratique

```bash
# WannaCry passait par SMB : vérifier que le port 445 n'est pas exposé
nc -vz serveur.exemple.fr 445
```

## Pièges courants

- Laisser un service réseau ancien exposé sur Internet.
- Croire qu'on est à l'abri parce qu'on n'ouvre jamais de pièce jointe.

## À retenir

- Un ver se propage seul, sans action humaine.
- Fermer les ports inutiles et mettre à jour le freine.
