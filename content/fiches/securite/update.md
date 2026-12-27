---
mot: UPDATE
titre: "Mise à jour"
niveau: 1
voir_aussi: [PATCH, UPGRADE, FLAW]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Une mise à jour ne sert qu'à ajouter des fonctions."
    reponse: faux
    explication: "Elle corrige souvent des failles."
    phrase: "Les mises à jour corrigent des failles connues."
  - affirmation: "Une page web qui réclame une mise à jour urgente est suspecte."
    reponse: vrai
    explication: "Le vrai logiciel se met à jour lui-même."
    phrase: "On met à jour depuis le logiciel ou son éditeur officiel."
---

## Définition

Un **update** (mise à jour) remplace un logiciel par une **version qui corrige des défauts**, dont des failles. Les attaquants visent les systèmes en retard.

## Analogie

Réparer la serrure dès qu'on apprend qu'elle se crochète.

## En pratique

```bash
# Mettre à jour un système Debian
sudo apt update && sudo apt upgrade
```

## Pièges courants

- Reporter indéfiniment le redémarrage demandé.
- Suivre une fausse fenêtre de mise à jour sur un site web.

## À retenir

- Les mises à jour corrigent des failles connues.
- On met à jour depuis le logiciel ou son éditeur officiel.
