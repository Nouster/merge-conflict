---
mot: MORT
titre: Code mort
niveau: 2
voir_aussi: [COUVERTURE, EXCLURE, LINT]
docs:
  - titre: Wikipédia – Code mort
    url: https://fr.wikipedia.org/wiki/Code_mort
defis:
  - affirmation: "Il faut écrire des tests pour le code mort, pour monter la couverture."
    reponse: faux
    explication: "On le supprime : personne ne l'appelle."
    phrase: "Le code mort se supprime."
  - affirmation: "Git garde le code supprimé, on peut toujours le retrouver."
    reponse: vrai
    explication: "Inutile de le garder « au cas où »."
    phrase: "Git garde le code supprimé."
---

## Définition

Le **code mort** n'est **jamais appelé**, ni par l'application ni par les tests. Le rapport de couverture le montre en rouge ; les analyseurs le repèrent aussi. On le **supprime** : il encombre la lecture et la maintenance.

## Analogie

Une pièce condamnée dans une maison : on paie le chauffage, personne n'y entre.

## En Java

```java
class Facture {
    double ttc(double ht) { return ht * 1.2; }

    // Code mort : plus aucun appel depuis le passage à la TVA unique
    private double ttcReduit(double ht) { return ht * 1.055; }
}
```

## Pièges courants

- Écrire des tests pour du code mort au lieu de le supprimer.
- Garder du code « au cas où » : Git le garde déjà.

## À retenir

- Le code mort se supprime.
- Git garde le code supprimé.
