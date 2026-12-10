---
mot: OVERRIDE
titre: Override
niveau: 2
voir_aussi: [REDEFINITION, SURCHARGE, SIGNATURE, EXTENDS]
docs:
  - titre: The Java Tutorials – Redéfinir une méthode
    url: https://docs.oracle.com/javase/tutorial/java/IandI/override.html
defis:
  - affirmation: "`@Override` change le comportement de la méthode à l'exécution."
    reponse: faux
    explication: "C'est seulement une vérification du compilateur : le comportement vient de la méthode elle-même."
    phrase: "Croire qu'elle est obligatoire : sans elle, ça compile, mais une surcharge accidentelle passe inaperçue."
  - affirmation: "Avec `@Override`, une faute de frappe dans le nom de la méthode est détectée à la compilation."
    reponse: vrai
    explication: "Le compilateur exige qu'une méthode du même nom existe dans la classe mère."
    phrase: "Elle ne change rien à l'exécution : elle protège contre les erreurs."
---

## Définition

**`@Override`** est une **annotation** qui indique qu'une méthode redéfinit celle d'une classe mère ou d'une interface. Le compilateur vérifie alors que la **signature** correspond vraiment.

## Analogie

Un relecteur qui vérifie que le chapitre remplace bien un chapitre existant, au lieu d'en ajouter un par erreur.

## En Java

```java
class Animal {
    String crier() { return "..."; }
}

class Chat extends Animal {
    @Override
    String crier() { return "Miaou"; }
    // @Override String crie() { ... }   // refusé : aucune méthode crie() à redéfinir
}
```

## Pièges courants

- Croire qu'elle est obligatoire : sans elle, ça compile, mais une surcharge accidentelle passe inaperçue.
- Se tromper d'un paramètre : la méthode devient une surcharge, et l'annotation la signale.

## À retenir

- Elle ne change rien à l'exécution : elle protège contre les erreurs.
- À mettre sur chaque redéfinition.
