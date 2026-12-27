---
mot: "MAKE"
titre: "make"
niveau: 2
voir_aussi: [NPM, BREW]
docs:
  - titre: "Documentation référence – make"
    url: https://www.gnu.org/software/make/manual/make.html
defis:
  - affirmation: "`make` ne sert qu'au langage C."
    reponse: faux
    explication: "Il lance n'importe quelle commande."
    phrase: "Indenter les commandes avec des espaces."
  - affirmation: "La CI peut appeler `make`."
    reponse: vrai
    explication: "Une cible nomme une tâche."
    phrase: "Une cible nomme une tâche."
---

## Définition

**`make`** exécute les **cibles** décrites dans un Makefile.

## Analogie

Un livre de recettes dont on demande un plat.

## En pratique

```bash
make test
make -n build
```

## Pièges courants

- Indenter les commandes avec des espaces.
- Oublier les cibles sans fichier.

## À retenir

- Une cible nomme une tâche.
- `-n` montre sans exécuter.
