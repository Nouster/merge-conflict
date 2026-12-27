---
mot: GETTER
titre: "Getter"
niveau: 1
voir_aussi: ["OVERRIDE", "STATIC"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un getter renvoie la valeur d'un attribut privé."
    reponse: vrai
    explication: "C'est sa fonction principale en Java."
    phrase: "Un getter lit la valeur"
  - affirmation: "Un getter doit toujours modifier la valeur de l'attribut."
    reponse: faux
    explication: "Il se contente de renvoyer la valeur."
    phrase: "Un getter modifie l'attribut"
---

## Définition

Méthode qui **renvoie** la valeur d'un attribut privé, sans permettre de la modifier.

## Analogie

Comme une fenêtre de guichet : on lit l'information, sans toucher au dossier.

## En Java

```java
public String getNom() {
    return nom; // lecture seule de l'attribut privé
}
```

## Pièges courants

- Un getter modifie l'attribut
- Un getter doit toujours avoir un setter

## À retenir

- Un getter lit la valeur
- Lombok peut les générer
