---
mot: WET
titre: WET (Write Everything Twice)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation WET (Write Everything Twice)
  url: https://fr.wikipedia.org/wiki/Ne_vous_r%C3%A9p%C3%A9tez_pas
defis:
- affirmation: Une règle recopiée dans plusieurs classes oblige à la modifier à chaque endroit.
  reponse: vrai
  explication: Une règle répétée doit être corrigée à chaque endroit.
  phrase: Une règle répétée doit être corrigée à chaque endroit.
- affirmation: Corriger une seule copie d'une règle dupliquée suffit à corriger toutes les autres.
  reponse: faux
  explication: Regrouper la règle dans une méthode unique.
  phrase: 'Corriger une seule copie de la règle : regrouper la règle dans une méthode unique.'
---

## Définition

WET qualifie un code où **la même connaissance est répétée à plusieurs endroits**. Chaque changement doit alors être reporté partout, et un oubli crée un bug.

## Analogie

Noter le même numéro de téléphone sur dix post-it, puis en oublier un quand il change.

## En Java

```java
class Cart {
    double total(double price) {
        return price * 1.20; // taux de TVA écrit ici
    }
    double preview(double price) {
        return price * 1.20; // et répété là
    }
}
```

## Pièges courants

- Corriger une seule copie de la règle : regrouper la règle dans une méthode unique.
- Fusionner tout code qui se ressemble : ne factoriser que ce qui exprime la même connaissance.

## À retenir

- Une règle répétée doit être corrigée à chaque endroit.
- WET est le contraire de DRY.
