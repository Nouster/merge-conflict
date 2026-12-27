---
mot: ACCESS
titre: "Contrôle d'accès"
niveau: 1
voir_aussi: [PRIVATE, PUBLIC, PROTECTED]
docs:
  - titre: "The Java Tutorials – Controlling Access"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html
defis:
  - affirmation: "`private` limite l'accès à la classe."
    reponse: vrai
    explication: "C'est le niveau le plus fermé."
    phrase: "Commencer par `private`."
  - affirmation: "Sans modificateur, un membre est `private`."
    reponse: faux
    explication: "Il est visible dans tout le paquet."
    phrase: "Tout mettre en `public` par facilité."
---

## Définition

L'accès définit **qui a le droit d'utiliser un membre** : `private`, paquet (sans mot-clé), `protected` ou `public`.

## Analogie

Les badges d'une entreprise : chacun ouvre certaines portes.

## En Java

```java
class Coffre {
  private int code;
  public boolean ouvrir(int essai) { return essai == code; }
}
```

## Pièges courants

- Tout mettre en `public` par facilité.
- Croire que sans mot-clé un membre est privé : il est visible dans le paquet.

## À retenir

- Commencer par `private`.
- Élargir seulement au besoin.
