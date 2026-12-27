---
mot: EXPORTS
titre: "exports"
niveau: 3
voir_aussi: [MODULE, REQUIRES]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Un type public d'un paquet non exporté est inaccessible ailleurs."
    reponse: vrai
    explication: "C'est l'encapsulation des modules."
    phrase: "Explicite."
  - affirmation: "Tout paquet public est exporté."
    reponse: faux
    explication: "Il faut `exports`."
    phrase: "Exporter des paquets internes."
---

## Définition

`exports` **rend un paquet visible** aux autres modules.

## Analogie

Le comptoir d'une boutique, devant l'arrière-salle.

## En pratique

```bash
echo "module lib { exports lib.api; }" > module-info.java
```

## Pièges courants

- Exporter des paquets internes.
- Croire que `public` suffit hors du module.

## À retenir

- Explicite.
- Le reste est caché.
