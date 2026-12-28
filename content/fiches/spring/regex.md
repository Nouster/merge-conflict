---
mot: REGEX
titre: "Expression régulière"
niveau: 3
voir_aussi: ["SPI", "BEARER"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "matches() exige que toute la chaîne corresponde au motif."
    reponse: vrai
    explication: "find() cherche une portion, matches() l'ensemble."
    phrase: "Un motif décrit une forme, pas une valeur"
  - affirmation: "find() exige que toute la chaîne corresponde au motif."
    reponse: faux
    explication: "C'est matches() qui impose la correspondance totale."
    phrase: "matches() exige que tout le texte corresponde"
---

## Définition

Motif écrit en symboles qui décrit une **forme de texte** (suite de chiffres, format d'e-mail) et sert à le chercher ou le valider. Un motif mal conçu peut être très lent.

## Analogie

Un gabarit de forme qui ne laisse passer que les pièces qui y rentrent.

## En Java

```java
private static final Pattern MOTIF = Pattern.compile("\\d{4}"); // quatre chiffres
public boolean valide(String s) { return MOTIF.matcher(s).matches(); }
```

## Pièges courants

- Comparer avec `equals` : il cherche le texte exact, pas le motif.
- Écrire `\d` dans une chaîne Java : il faut doubler la barre, `\\d`.

## À retenir

- Un motif décrit une forme, pas une valeur
- matches() exige que tout le texte corresponde
