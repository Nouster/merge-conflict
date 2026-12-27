---
mot: COMMAND
titre: "Patron Commande"
niveau: 2
voir_aussi: ["RUN", "BODY"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Le patron Commande transforme une action en objet."
    reponse: vrai
    explication: "L'objet peut être stocké, transmis ou annulé."
    phrase: "L'action devient un objet que l'on peut transmettre."
  - affirmation: "Le patron Commande est une annotation Spring."
    reponse: faux
    explication: "C'est un patron de conception, sans annotation."
    phrase: "Ce n'est pas un ordre donné à la console du système."
---

## Définition

Patron de conception qui **encapsule une action** dans un objet, pour la **stocker**, la **différer** ou l'**annuler**.

## Analogie

Comme un bon de commande : la demande est écrite et traitée plus tard par le service.

## En Java

```java
public interface Action {
    void executer(); // l'action encapsulée
}
```

## Pièges courants

- Ce n'est pas un ordre donné à la console du système.
- Il ne suffit pas de créer une méthode : l'action devient un objet.

## À retenir

- L'action devient un objet que l'on peut transmettre.
- Pratique pour l'annulation et les files de traitement.
