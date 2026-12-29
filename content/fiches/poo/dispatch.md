---
mot: DISPATCH
titre: Dispatch dynamique
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Dispatch dynamique
  url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html
defis:
- affirmation: Une méthode redéfinie est choisie selon le type réel de l'objet appelé.
  reponse: vrai
  explication: Le type réel décide pour les méthodes d'instance redéfinies.
  phrase: Le type réel décide pour les méthodes d'instance redéfinies.
- affirmation: Le type déclaré de la variable choisit la méthode redéfinie à exécuter.
  reponse: faux
  explication: C'est le type réel de l'objet.
  phrase: 'Croire que le type déclaré choisit la méthode redéfinie : c''est le type réel de l''objet.'
---

## Définition

Mécanisme qui **choisit à l'exécution la méthode selon le type réel de l'objet**. Il permet d'appeler un code propre à chaque sous-classe sans tester son type.

## Analogie

Le standard téléphonique : on compose le même numéro, et l'appel arrive à la personne de garde.

## En Java

```java
class Animal { String cri() { return "..."; } }
class Chat extends Animal { @Override String cri() { return "Miaou"; } }
class Demo {
    String tester() {
        Animal a = new Chat();
        return a.cri(); // le type réel, Chat, décide
    }
}
```

## Pièges courants

- Croire que le type déclaré choisit la méthode redéfinie : c'est le type réel de l'objet.
- Attendre le même effet d'une méthode static : elle est choisie à la compilation.

## À retenir

- Le type réel décide pour les méthodes d'instance redéfinies.
- La surcharge se résout à la compilation.
