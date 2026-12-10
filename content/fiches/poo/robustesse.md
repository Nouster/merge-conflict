---
mot: ROBUSTESSE
titre: Robustesse
niveau: 2
voir_aussi: [EXCEPTION, ENCAPSULATION, COUPLAGE, COHESION]
docs:
  - titre: Wikipédia – Robustesse (informatique)
    url: https://fr.wikipedia.org/wiki/Robustesse_(informatique)
defis:
  - affirmation: "Un programme robuste ne contient aucune erreur."
    reponse: faux
    explication: "Il peut en contenir, mais il les gère sans s'arrêter ni corrompre ses données."
    phrase: "Faire confiance à toutes les données reçues : une seule valeur inattendue peut tout casser."
  - affirmation: "Valider ses entrées et gérer les exceptions rend un programme plus robuste."
    reponse: vrai
    explication: "Il continue de fonctionner dans des situations inattendues."
    phrase: "Vérifier ses entrées, échouer vite et clairement."
---

## Définition

La **robustesse** est la capacité d'un programme à **continuer de fonctionner correctement** quand des erreurs ou des entrées inattendues surviennent. En POO, on la construit avec la **validation**, l'**encapsulation** et la **gestion des exceptions**.

## Analogie

Un pont conçu pour résister au vent : il ne suppose pas que la météo sera toujours calme.

## En Java

```java
class Age {
    private final int valeur;

    Age(int valeur) {
        if (valeur < 0 || valeur > 150) {
            throw new IllegalArgumentException("Âge invalide : " + valeur);
        }
        this.valeur = valeur;                // objet toujours valide
    }

    int valeur() { return valeur; }
}
```

## Pièges courants

- Faire confiance à toutes les données reçues : une seule valeur inattendue peut tout casser.
- Tout attraper pour ne jamais planter : un programme qui continue avec des données fausses est pire.

## À retenir

- Vérifier ses entrées, échouer vite et clairement.
- Un objet doit rester dans un état valide.
