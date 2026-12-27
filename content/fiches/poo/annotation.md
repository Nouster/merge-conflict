---
mot: ANNOTATION
titre: "Annotation"
niveau: 2
voir_aussi: [OVERRIDE, JAVADOC]
docs:
  - titre: "JLS – Lexical Structure"
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html
defis:
  - affirmation: "`@Override` fait échouer la compilation si rien n'est redéfini."
    reponse: vrai
    explication: "Le compilateur la lit."
    phrase: "Elle décrit, un outil agit."
  - affirmation: "Une annotation est un commentaire ignoré."
    reponse: faux
    explication: "Des outils et le compilateur la lisent."
    phrase: "Croire qu'une annotation agit d'elle-même."
---

## Définition

Une annotation est une **métadonnée** commençant par `@`, attachée au code.

## Analogie

Une étiquette collée sur un colis.

## En Java

```java
class Chat {
  @Override public String toString() { return "Chat"; }
}
```

## Pièges courants

- Croire qu'une annotation agit d'elle-même.
- Empiler les annotations sans savoir qui les lit.

## À retenir

- Elle décrit, un outil agit.
- `@Override` fait vérifier la signature.
