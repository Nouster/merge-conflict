---
mot: MONOLITHE
titre: Monolithe
niveau: 3
voir_aussi: [MICROSERVICE, MODULAIRE, ARCHITECTURE]
docs:
  - titre: Martin Fowler – Monolith First
    url: https://martinfowler.com/bliki/MonolithFirst.html
defis:
  - affirmation: "Un monolithe est forcément un code mal organisé."
    reponse: faux
    explication: "Il peut être très bien découpé à l'intérieur."
    phrase: "Un monolithe peut être bien découpé à l'intérieur."
  - affirmation: "Un monolithe se déploie d'un seul bloc."
    reponse: vrai
    explication: "Tout le code tourne dans le même processus."
    phrase: "Un monolithe se déploie d'un seul bloc."
---

## Définition

Un **monolithe** est une application **déployée d'un seul bloc** : tout son code tourne dans le même processus et partage souvent la même base. C'est simple à développer, tester et déployer ; le risque est que tout finisse emmêlé.

## Analogie

Une maison d'un seul tenant : facile à construire, mais repeindre une pièce demande d'intervenir sur toute la maison.

## En Java

```java
// Un monolithe : tous les modules dans la même application, appelés directement
class Catalogue { double prix(String produit) { return 10; } }
class Panier {
    private final Catalogue catalogue = new Catalogue();   // appel en mémoire, pas de réseau
    double total(String produit, int qte) { return catalogue.prix(produit) * qte; }
}
class Application {
    public static void main(String[] args) { System.out.println(new Panier().total("stylo", 3)); }
}
```

## Pièges courants

- Croire qu'un monolithe est forcément du mauvais code.
- Passer aux microservices pour fuir un monolithe emmêlé : on obtient des services emmêlés.

## À retenir

- Un monolithe se déploie d'un seul bloc.
- Un monolithe peut être bien découpé à l'intérieur.
