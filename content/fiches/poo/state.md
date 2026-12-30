---
mot: STATE
titre: "État"
niveau: 1
voir_aussi: [BEHAVIOR, FIELD, OBJECT]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Deux objets d'une même classe peuvent avoir des états différents."
    reponse: vrai
    explication: "Chaque instance a ses champs."
    phrase: "L'état vit dans les champs."
  - affirmation: "L'état d'un objet est fixé par sa classe pour toujours."
    reponse: faux
    explication: "Il peut changer au fil des appels."
    phrase: "Exposer l'état en champs publics modifiables par tous."
---

## Définition

L'état d'un objet est **l'ensemble des valeurs de ses champs** à un instant donné.

## Analogie

Le niveau d'eau d'un verre : même verre, valeurs différentes au fil du temps.

## En Java

```java
class Compte {
  private int solde; // l'état
  void deposer(int m) { solde += m; }
}
```

## Pièges courants

- Exposer l'état en champs publics modifiables par tous.
- Partager un même objet modifiable sans le savoir.

## À retenir

- L'état vit dans les champs.
- On le change par des méthodes.
