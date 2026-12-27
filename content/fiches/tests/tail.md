---
mot: TAIL
titre: Commande tail
niveau: 2
voir_aussi: [LOG, CLI, TRACE]
docs:
  - titre: GNU coreutils – tail
    url: https://www.gnu.org/software/coreutils/manual/html_node/tail-invocation.html
defis:
  - affirmation: "`tail` affiche dix lignes par défaut."
    reponse: vrai
    explication: "L'option `-n` change ce nombre."
    phrase: "`tail` affiche la fin du fichier, dix lignes par défaut."
  - affirmation: "La commande `tail -f` se termine seule dans un script."
    reponse: faux
    explication: "Elle attend de nouvelles lignes indéfiniment."
    phrase: "Utiliser `-f` dans un script de CI : la commande ne se termine pas seule."
---

## Définition

`tail` **affiche les dernières lignes d'un fichier**, dix par défaut. Avec `-f`, elle **continue d'afficher les lignes ajoutées**, pratique pour suivre un journal pendant un test.

## Analogie

Lire la dernière page d'un carnet de bord, puis regarder par-dessus l'épaule de celui qui écrit.

## En pratique

```bash
tail -n 50 app.log          # les 50 dernières lignes
tail -f app.log             # suit le fichier, Ctrl+C pour quitter
```

## Pièges courants

- Confondre avec `head`, qui montre le début.
- Utiliser `-f` dans un script de CI : la commande ne se termine pas seule.

## À retenir

- `tail` affiche la fin du fichier, dix lignes par défaut.
- `-f` suit les ajouts en direct.
