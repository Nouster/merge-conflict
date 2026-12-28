---
mot: SOURCE
titre: "Source d'un événement"
niveau: 2
voir_aussi: [CQRS]
docs:
  - titre: "Documentation Java – EventObject"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/EventObject.html
defis:
  - affirmation: "La source d'un événement est l'objet qui l'émet."
    reponse: vrai
    explication: "`getSource()` permet de le retrouver."
    phrase: "La source émet, les abonnés réagissent."
  - affirmation: "Une source doit connaître la classe de chaque abonné."
    reponse: faux
    explication: "Elle ne connaît que l'interface d'écoute."
    phrase: "Faire dépendre la source d'une classe d'abonné précise."
---

## Définition

La **source** d'un événement est l'**objet qui l'émet** : les abonnés s'y inscrivent, puis elle les prévient. À ne pas confondre avec l'**Event Sourcing**, qui stocke la suite des événements au lieu de l'état.

## Analogie

La station de radio : elle émet, chacun choisit de l'écouter.

## En Java

```java
import java.util.EventObject;

class Bouton {
    EventObject clic() {
        return new EventObject(this);   // this est la source
    }
}

class Demo {
    boolean vientDe(Bouton b, EventObject e) {
        return e.getSource() == b;
    }
}
```

## Pièges courants

- Faire dépendre la source d'une classe d'abonné précise.
- Oublier de se désabonner : la source garde une référence vers l'abonné.

## À retenir

- La source émet, les abonnés réagissent.
- `event.getSource()` dit qui a envoyé.
