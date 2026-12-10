---
mot: ROOTKIT
titre: Rootkit
niveau: 3
voir_aussi: [LATERAL, FORENSIQUE, PRIVILEGE]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "On peut faire confiance aux commandes d'une machine infectée par un rootkit."
    reponse: faux
    explication: "Il les falsifie."
    phrase: "Les commandes d'une machine infectée par un rootkit peuvent mentir."
  - affirmation: "Après un rootkit, on réinstalle la machine de zéro."
    reponse: vrai
    explication: "Le nettoyage n'est jamais sûr."
    phrase: "Après un rootkit, on réinstalle de zéro."
---

## Définition

Un **rootkit** se cache au cœur du système (noyau, pilotes, commandes) pour **masquer** la présence de l'attaquant : fichiers, processus et connexions deviennent invisibles. Les commandes de la machine elle-même **mentent**. On l'analyse depuis un autre système, puis on réinstalle.

## Analogie

Un cambrioleur qui remplace les caméras de surveillance par une vidéo de la pièce vide.

## En pratique

```bash
# Analyser le disque depuis une machine saine, pas depuis le système infecté
sudo mount -o ro /dev/sdb1 /mnt/analyse
sudo chkrootkit -r /mnt/analyse
```

## Pièges courants

- Chercher le rootkit avec les commandes de la machine infectée.
- « Nettoyer » au lieu de réinstaller.

## À retenir

- Les commandes d'une machine infectée par un rootkit peuvent mentir.
- Après un rootkit, on réinstalle de zéro.
