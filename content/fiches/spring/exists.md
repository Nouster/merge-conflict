---
mot: EXISTS
titre: "existsById"
niveau: 1
voir_aussi: ["SINGLE", "OPTIONAL"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "existsById renvoie un booléen indiquant la présence d'une entrée."
    reponse: vrai
    explication: "Il répond vrai ou faux, sans l'entité."
    phrase: "Renvoie un booléen"
  - affirmation: "existsById renvoie l'entité complète trouvée."
    reponse: faux
    explication: "Il renvoie seulement un booléen."
    phrase: "existsById charge l'entité"
---

## Définition

Méthode de repository qui renvoie **vrai** si une entrée correspondant à l'identifiant est présente.

## Analogie

Comme regarder si un nom figure sur la liste des inscrits, sans sortir la fiche.

## En Java

```java
public boolean present(long id) {
    return repo.existsById(id); // vrai si présent
}
```

## Pièges courants

- existsById charge l'entité
- existsById renvoie l'entité

## À retenir

- Renvoie un booléen
- Ne charge pas l'entité
