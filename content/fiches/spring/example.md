---
mot: EXAMPLE
titre: Query by Example
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Query by Example
  url: https://docs.spring.io/spring-data/jpa/reference/repositories/query-by-example.html
defis:
- affirmation: Cette technique convient aux critères simples.
  reponse: vrai
  explication: Les champs nuls de la sonde ne filtrent pas par défaut.
  phrase: Les champs nuls de la sonde ne filtrent pas par défaut.
- affirmation: Query by Example gère les comparaisons comme supérieur à.
  reponse: faux
  explication: Pour les intervalles utiliser une requête ou une Specification.
  phrase: 'Attendre des comparaisons comme supérieur à : pour les intervalles utiliser une requête ou une Specification.'
---

## Définition

Example permet de **chercher des entités qui ressemblent à un objet modèle**. On évite d'écrire une méthode pour chaque combinaison de critères.

## Analogie

Montrer une photo au vendeur pour demander un article pareil.

## En Java

```java
User probe = new User();
probe.setCity("Lyon");
List<User> found = repo.findAll(Example.of(probe)); // champs renseignés comme critères
```

## Pièges courants

- Attendre des comparaisons comme supérieur à : pour les intervalles utiliser une requête ou une Specification.
- Laisser un champ primitif dans la sonde : sa valeur par défaut filtre aussi, il faut l'ignorer.

## À retenir

- Les champs nuls de la sonde ne filtrent pas par défaut.
- La sonde est une instance de l'entité partiellement remplie.
