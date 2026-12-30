---
mot: LOOKUP
titre: "Recherche par clé"
niveau: 2
voir_aussi: ["LDAP", "HASH"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Un index sur la colonne cherchée accélère la recherche par clé."
    reponse: vrai
    explication: "La base n'a plus à parcourir toute la table."
    phrase: "Une clé retrouve une entrée précise."
  - affirmation: "Une recherche par clé parcourt toujours toute la table."
    reponse: faux
    explication: "Un index évite ce parcours complet."
    phrase: "Une recherche sur une colonne non indexée peut être lente."
---

## Définition

Opération qui **retrouve une entrée** à partir d'une **clé** précise, comme un e-mail ou un identifiant.

## Analogie

Comme chercher un nom dans un annuaire à partir de la lettre initiale.

## En Java

```java
Optional<Client> client = repo.findByEmail(email); // recherche par clé
```

## Pièges courants

- Une recherche sur une colonne non indexée peut être lente.
- Le résultat peut être vide : il faut le gérer.

## À retenir

- Une clé retrouve une entrée précise.
- Un index accélère la recherche.
