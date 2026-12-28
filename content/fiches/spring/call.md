---
mot: CALL
titre: "Appel de méthode"
niveau: 1
voir_aussi: ["NEW", "EXISTS"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Lors d'un appel de méthode, l'exécution reprend après la méthode appelée."
    reponse: vrai
    explication: "Le retour reprend l'appelant à la ligne suivante."
    phrase: "Un appel suspend l'appelant"
  - affirmation: "Un appel de méthode interrompt définitivement le programme."
    reponse: faux
    explication: "Le programme reprend après le retour de la méthode."
    phrase: "Croire que l'appel copie la méthode : l'exécution y entre, puis revient."
---

## Définition

Invocation d'une **méthode** : l'exécution passe dans le code appelé puis revient.

## Analogie

Comme demander un renseignement à un collègue, puis reprendre son travail.

## En Java

```java
public void demarrer() {
    service.lancer(); // appel de méthode
}
```

## Pièges courants

- Croire que l'appel copie la méthode : l'exécution y entre, puis revient.
- Oublier d'utiliser la valeur renvoyée : le résultat est perdu.

## À retenir

- Un appel suspend l'appelant
- Le retour reprend la suite
