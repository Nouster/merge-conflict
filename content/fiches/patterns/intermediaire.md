---
mot: INTERMEDIAIRE
titre: Intermédiaire
niveau: 2
voir_aussi: [FACADE, PROXY, ADAPTATEUR, MEDIATEUR]
docs:
  - titre: Refactoring.Guru – Patrons structurels
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Ajouter un intermédiaire rend toujours le code plus simple."
    reponse: faux
    explication: "Il ajoute un niveau à suivre ; il doit apporter quelque chose."
    phrase: "Ajouter un intermédiaire qui ne fait que transmettre : un niveau de plus, pour rien."
  - affirmation: "Façade, Proxy et Adaptateur sont des intermédiaires."
    reponse: vrai
    explication: "Ils se placent entre le client et un autre code."
    phrase: "Façade, Proxy, Adaptateur et Médiateur sont des intermédiaires."
---

## Définition

Un **intermédiaire** se place **entre le client et le code qu'il utilise**. Façade (simplifier), Proxy (contrôler), Adaptateur (traduire) et Médiateur (coordonner) sont des intermédiaires : le client ne parle qu'à lui.

## Analogie

Un agent immobilier : acheteur et vendeur passent par lui au lieu de tout négocier en direct.

## En Java

```java
interface Meteo { int temperature(String ville); }

// Intermédiaire : il met en cache les réponses d'un service lent
class MeteoEnCache implements Meteo {
    private final Meteo service;
    private final java.util.Map<String, Integer> cache = new java.util.HashMap<>();
    MeteoEnCache(Meteo service) { this.service = service; }
    public int temperature(String ville) {
        return cache.computeIfAbsent(ville, service::temperature);
    }
}
```

## Pièges courants

- Ajouter un intermédiaire qui ne fait que transmettre : un niveau de plus, pour rien.
- Confondre les intermédiaires : simplifier, contrôler, traduire et coordonner sont des intentions différentes.

## À retenir

- Façade, Proxy, Adaptateur et Médiateur sont des intermédiaires.
- Le client ne parle qu'à l'intermédiaire.
