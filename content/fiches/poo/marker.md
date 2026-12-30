---
mot: MARKER
titre: Interface marqueur
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Interface marqueur
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/Serializable.html
defis:
- affirmation: Une interface sans membre peut servir de signal testé avec instanceof.
  reponse: vrai
  explication: Elle est vide.
  phrase: Elle est vide.
- affirmation: Implémenter une interface vide ajoute de nouvelles méthodes à la classe.
  reponse: faux
  explication: Un autre code doit la tester.
  phrase: 'Croire qu''elle ajoute un comportement : un autre code doit la tester.'
---

## Définition

Interface **sans aucun membre qui signale une propriété d'une classe**. Le code peut la détecter avec instanceof.

## Analogie

L'autocollant « fragile » : il ne change pas le colis, mais la façon dont on le traite.

## En Java

```java
interface Auditable {} // aucun membre : simple signal
class Facture implements Auditable {}
class Demo {
    boolean aAuditer(Object o) { return o instanceof Auditable; }
}
```

## Pièges courants

- Croire qu'elle ajoute un comportement : un autre code doit la tester.
- L'utiliser pour porter des réglages : préférer une annotation avec paramètres.

## À retenir

- Elle est vide.
- Elle crée un type vérifiable.
