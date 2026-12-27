---
mot: OPTIMISTIC
titre: "Verrou optimiste (JPA)"
niveau: 2
voir_aussi: ["PROBLEM", "SORT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Le verrou optimiste s'appuie souvent sur une colonne de version."
    reponse: vrai
    explication: "Une écriture avec une version périmée est refusée."
    phrase: "@Version porte le numéro de version."
  - affirmation: "Le verrou optimiste bloque la ligne dès la lecture."
    reponse: faux
    explication: "Il ne bloque pas : il détecte le conflit à l'écriture."
    phrase: "Le verrou optimiste ne bloque pas les lectures concurrentes."
---

## Définition

Stratégie qui **ne bloque pas** la ligne à la lecture : un **numéro de version** vérifie à l'écriture qu'aucun autre changement n'a eu lieu.

## Analogie

Comme un document partagé : si quelqu'un l'a modifié entre-temps, on vous demande de relire avant d'enregistrer.

## En Java

```java
@Entity
public class Produit {
    @Version
    private long version; // incrémenté à chaque mise à jour
}
```

## Pièges courants

- Le verrou optimiste ne bloque pas les lectures concurrentes.
- Il faut gérer l'échec d'écriture, il ne se résout pas seul.

## À retenir

- @Version porte le numéro de version.
- Un conflit provoque une erreur à l'écriture.
