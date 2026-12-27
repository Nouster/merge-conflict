---
mot: GADGET
titre: "Gadget (désérialisation)"
niveau: 3
voir_aussi: [PAYLOAD, VALIDATE, EVAL]
docs:
  - titre: "OWASP – Deserialization"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html
defis:
  - affirmation: "Un gadget est du code nouveau envoyé par l'attaquant."
    reponse: faux
    explication: "Il s'agit de code déjà présent dans l'application."
    phrase: "Un gadget réutilise des classes existantes."
  - affirmation: "Une désérialisation non filtrée peut enchaîner des gadgets jusqu'à exécuter des commandes."
    reponse: vrai
    explication: "Les méthodes sont appelées pendant la lecture des objets."
    phrase: "Des gadgets enchaînés peuvent mener à une exécution de code."
---

## Définition

Un **gadget** est un **morceau de code légitime** (classe, méthode) qu'un attaquant détourne, souvent en **les chaînant** lors d'une désérialisation, pour obtenir un effet imprévu comme l'exécution d'une commande.

## Analogie

Une machine à réaction en chaîne montée avec des objets qui traînaient déjà dans la pièce.

## En Java

```java
import java.io.ObjectInputFilter;

class Exemple {
    // n'autoriser que les classes attendues
    static final ObjectInputFilter FILTRE =
            ObjectInputFilter.Config.createFilter("java.lang.*;!*");
}
```

## Pièges courants

- Désérialiser des données venues d'un client.
- Croire qu'une liste noire de classes suffit.

## À retenir

- Un gadget réutilise des classes existantes.
- Des gadgets enchaînés peuvent mener à une exécution de code.
- Code existant détourné.
