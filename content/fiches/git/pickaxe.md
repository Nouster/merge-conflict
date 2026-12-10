---
mot: PICKAXE
titre: Pioche (-S)
niveau: 3
voir_aussi: [LOG, DIFF, GREP, BLAME]
docs:
  - titre: Documentation Git – git log
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "`git log -S` cherche une chaîne dans les messages de commit."
    reponse: faux
    explication: "Elle cherche dans le contenu des changements, pas dans les messages (pour cela, on utilise `--grep`)."
    phrase: "La confondre avec `--grep` : l'une cherche dans le code modifié, l'autre dans les messages."
  - affirmation: "`git log -S\"mot\"` trouve le commit qui a introduit ou supprimé « mot »."
    reponse: vrai
    explication: "C'est la « pioche » : elle fouille l'historique."
    phrase: "Cherche dans le contenu des changements."
---

## Définition

L'option **`-S`** de `git log` (la **pioche**, *pickaxe*) cherche les **commits qui ont ajouté ou retiré une chaîne de caractères** dans le code. Elle répond à « quand cette ligne est-elle apparue ? ».

## Analogie

Un détecteur de métaux : il signale les moments où quelque chose est apparu ou a disparu dans le sable.

## En pratique

```bash
git log -S"calculerTva" --oneline            # commits qui ajoutent ou retirent calculerTva
git log -G"calculer.*Tva" --oneline          # même idée avec une expression régulière
git log -S"calculerTva" -p                   # avec les changements
```

## Pièges courants

- La confondre avec `--grep` : l'une cherche dans le code modifié, l'autre dans les messages.
- Oublier que `-S` compte les apparitions : un commit qui déplace la chaîne sans changer leur nombre n'est pas listé.

## À retenir

- Cherche dans le contenu des changements.
- `-G` accepte une expression régulière.
