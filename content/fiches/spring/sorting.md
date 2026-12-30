---
mot: SORTING
titre: "Tri des résultats"
niveau: 2
voir_aussi: ["INDEX", "DELETE"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Sans tri explicite, une requête SQL ne garantit aucun ordre."
    reponse: vrai
    explication: "La base peut renvoyer les lignes dans n'importe quel ordre."
    phrase: "Passer un Sort à la requête pour ordonner"
  - affirmation: "Le tri Spring Data s'exécute toujours en mémoire Java."
    reponse: faux
    explication: "Avec un Sort passé à la requête, le tri est fait côté base."
    phrase: "Passer un Sort à la requête pour ordonner"
---

## Définition

Ordonne les lignes renvoyées par une requête selon un ou plusieurs champs. Spring Data l'exprime avec un objet **Sort**.

## Analogie

Ranger une pile de copies par ordre alphabétique avant de les rendre.

## En Java

```java
public List<Client> clients(ClientRepository repo) {
    return repo.findAll(Sort.by("nom")); // tri croissant sur nom
}
```

## Pièges courants

- Trier en Java après une pagination : seule la page est triée, pas l'ensemble.
- Oublier de demander un tri : l'ordre des lignes n'est pas garanti.

## À retenir

- Passer un Sort à la requête pour ordonner
- Sans tri, l'ordre renvoyé n'est pas garanti
