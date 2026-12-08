---
mot: MESSAGE
titre: Message de commit
niveau: 1
voir_aussi: [COMMIT, LOG, AMEND]
docs:
  - titre: Conventional Commits 1.0.0
    url: https://www.conventionalcommits.org/fr/v1.0.0/
---

## Définition

Chaque commit porte un **message** qui dit **ce qui change et pourquoi**. C'est ce qu'on relit dans `git log` des mois plus tard : un bon message fait gagner du temps à toute l'équipe.

## Analogie

L'étiquette sur un carton de déménagement : « cuisine, verres fragiles » vaut mieux que « divers ».

## En pratique

```bash
git commit -m "fix: panier vide après rechargement"
git commit -m "feat: TVA affichée sur chaque ligne"
git log --oneline          # le message de chaque commit, une ligne
```

## Pièges courants

- « correction », « wip », « modifs » : on ne sait plus rien deux semaines plus tard.
- Un seul commit pour dix sujets : le message ne peut plus rien résumer.

## À retenir

- Dire ce qui change et pourquoi.
- Un préfixe `feat:` ou `fix:` aide à trier.
