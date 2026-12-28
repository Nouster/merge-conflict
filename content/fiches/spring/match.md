---
mot: MATCH
titre: "String.matches"
niveau: 3
voir_aussi: ["VIEW", "ORDER"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "String.matches exige que le texte entier corresponde au motif."
    reponse: vrai
    explication: "Un morceau de texte ne suffit pas."
    phrase: "Doit couvrir tout le texte"
  - affirmation: "String.matches renvoie vrai si le motif apparaît n'importe où."
    reponse: faux
    explication: "Il faut une correspondance totale."
    phrase: "Chercher un morceau de texte avec `matches` : tout le texte doit correspondre, sinon utiliser `find`."
---

## Définition

Méthode qui vaut **vrai si tout le texte** correspond au motif donné.

## Analogie

Comme vérifier qu'un code postal entier suit le format attendu, pas seulement un morceau.

## En Java

```java
void demo(String saisie) {
    boolean ok = saisie.matches("[0-9]{5}"); // tout le texte
}
```

## Pièges courants

- Chercher un morceau de texte avec `matches` : tout le texte doit correspondre, sinon utiliser `find`.
- En attendre le texte trouvé : la méthode renvoie `true` ou `false`.

## À retenir

- Doit couvrir tout le texte
- Motif regex
