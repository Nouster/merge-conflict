---
mot: SWITCH
titre: Switch
niveau: 1
voir_aussi: [BRANCHE, CHECKOUT, HEAD]
docs:
  - titre: Documentation Git – git switch
    url: https://git-scm.com/docs/git-switch
defis:
  - affirmation: "`git switch ma-branche` crée la branche si elle n'existe pas."
    reponse: faux
    explication: "Sans `-c`, elle doit déjà exister."
    phrase: "Confondre `-c` (créer) et le nom seul : sans `-c`, la branche doit déjà exister."
  - affirmation: "`git switch -` revient à la branche précédente."
    reponse: vrai
    explication: "Comme `cd -`."
    phrase: "`-c` pour créer, `-` pour revenir."
---

## Définition

**`git switch`** change de branche, et rien d'autre. Elle est apparue avec Git 2.23 pour remplacer la partie « branches » de `checkout`, qui faisait trop de choses.

## Analogie

Changer de cahier sur son bureau : on range l'un, on ouvre l'autre à la dernière page écrite.

## En pratique

```bash
git switch main
git switch -c feat/panier   # créer la branche et s'y placer
git switch -               # revenir à la branche précédente
```

## Pièges courants

- Changer de branche avec des modifications en cours qui entrent en conflit : Git refuse, il faut commiter ou faire un `stash`.
- Confondre `-c` (créer) et le nom seul : sans `-c`, la branche doit déjà exister.

## À retenir

- Une commande, un rôle : changer de branche.
- `-c` pour créer, `-` pour revenir.
