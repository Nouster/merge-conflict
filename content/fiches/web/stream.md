---
mot: STREAM
titre: "Stream"
niveau: 2
voir_aussi: [FIRST, SORTING]
docs:
  - titre: "Javadoc – Stream (Oracle)"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html
defis:
  - affirmation: "Un stream déjà consommé lève une exception si on le réutilise."
    reponse: vrai
    explication: "Un stream ne se consomme qu'une fois ; une seconde utilisation lève IllegalStateException."
    phrase: "Un stream déjà consommé lève IllegalStateException si on le réutilise."
  - affirmation: "Un stream sert de cache : il garde les données en mémoire pour les relire."
    reponse: faux
    explication: "Un stream ne stocke rien ; il traite les éléments au fil de l'eau."
    phrase: "Un stream ne stocke pas les données : il ne peut pas servir de cache."
---

## Définition

Un **stream** est une séquence d'éléments traités à la volée (map, filter, collect) : rien n'est calculé tant qu'une opération terminale n'est pas appelée.

## Analogie

Une chaîne de montage : chaque pièce passe d'un poste à l'autre, sans stock intermédiaire.

## En pratique

```text
List<String> noms = utilisateurs.stream()
    .filter(u -> u.estActif())
    .map(Utilisateur::nom)
    .collect(Collectors.toList());
```

## Pièges courants

- Un stream déjà consommé lève IllegalStateException si on le réutilise.
- Un stream ne stocke pas les données : il ne peut pas servir de cache.

## À retenir

- Stream = traitement paresseux d'une séquence.
- Un stream ne sert qu'une fois.
