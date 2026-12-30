---
mot: CLASS
titre: "Classe (class)"
niveau: 1
voir_aussi: ["INDENT", "ROW"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Un objet est une instance d'une classe."
    reponse: vrai
    explication: "La classe est le modèle, l'objet est créé avec new."
    phrase: "Modèle, pas l'objet lui-même"
  - affirmation: "Une classe est toujours une instance d'elle-même."
    reponse: faux
    explication: "La classe est le modèle ; ses instances sont des objets."
    phrase: "Confondre classe et objet : la classe est le modèle, l'objet en est un exemplaire."
---

## Définition

Une **classe** est le modèle à partir duquel on crée des objets, avec des champs et des méthodes.

## Analogie

Comme le plan d'une maison : on construit de nombreuses maisons à partir du même plan.

## En Java

```java
public class Serveur {
    private int port = 8080; // valeur par défaut
}
```

## Pièges courants

- Confondre classe et objet : la classe est le modèle, l'objet en est un exemplaire.
- Tout mettre dans une seule classe : elle devient dure à lire et à tester.

## À retenir

- Modèle, pas l'objet lui-même
- new crée une instance
