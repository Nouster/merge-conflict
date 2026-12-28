---
mot: SETTER
titre: "Setter"
niveau: 1
voir_aussi: ["GET", "OPTIONAL"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un setter peut valider la valeur avant de l'affecter."
    reponse: vrai
    explication: "Il contient la logique d'écriture de l'attribut."
    phrase: "Un setter écrit"
  - affirmation: "Un setter renvoie toujours la valeur de l'attribut."
    reponse: faux
    explication: "C'est le rôle du getter."
    phrase: "Le confondre avec le getter : le setter modifie la valeur."
---

## Définition

Méthode qui **écrit** la valeur d'un attribut privé, généralement en la contrôlant.

## Analogie

Comme un guichet qui accepte une modification du dossier après vérification.

## En Java

```java
public void setNom(String nom) {
    this.nom = nom; // écriture de l'attribut
}
```

## Pièges courants

- Le confondre avec le getter : le setter modifie la valeur.
- En créer pour chaque champ : l'objet devient modifiable partout.

## À retenir

- Un setter écrit
- Il peut valider la valeur
