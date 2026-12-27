---
mot: LEAKS
titre: "Fuites de mémoire et de ressources"
niveau: 3
voir_aussi: [MEMORY, HEAP, CLOSE, TEARDOWN]
docs:
  - titre: "Jest – CLI"
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "Un objet encore référencé reste en mémoire."
    reponse: vrai
    explication: "Le ramasse-miettes ne peut pas le libérer."
    phrase: "Une référence oubliée retient un objet en mémoire."
  - affirmation: "Un ramasse-miettes rend toute fuite impossible."
    reponse: faux
    explication: "Les références oubliées retiennent les objets."
    phrase: "Croire qu'un ramasse-miettes empêche toute fuite."
---

## Définition

Les **leaks** sont des **ressources ou de la mémoire jamais rendues** alors qu'elles ne servent plus. Elles passent inaperçues sur un test court et font tomber un processus qui dure.

## Analogie

Des robinets qui gouttent : chacun est discret, mais la facture grimpe.

## En pratique

```bash
# échoue si la mémoire d'un fichier de test n'est pas libérée (expérimental)
npx jest --detectLeaks
# signale les connexions ou minuteurs restés ouverts
npx jest --detectOpenHandles
```

## Pièges courants

- Masquer le symptôme avec `--forceExit` au lieu de fermer la ressource.
- Croire qu'un ramasse-miettes empêche toute fuite.

## À retenir

- Ce qu'un test ouvre, son nettoyage doit le fermer.
- Une référence oubliée retient un objet en mémoire.
