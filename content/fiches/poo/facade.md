---
mot: FACADE
titre: "Façade"
niveau: 3
voir_aussi: [ADAPTER]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Une façade regroupe des appels à plusieurs classes."
    reponse: vrai
    explication: "C'est son but."
    phrase: "Elle simplifie."
  - affirmation: "Une façade ajoute des règles de conversion d'interface."
    reponse: faux
    explication: "C'est le rôle de l'adaptateur."
    phrase: "En faire une classe fourre-tout."
---

## Définition

La façade **offre une interface simple devant un sous-système complexe**.

## Analogie

Le guichet unique d'une administration.

## En Java

```java
class Commande { void passer() { stock(); paiement(); envoi(); } private void stock() {} private void paiement() {} private void envoi() {} }
```

## Pièges courants

- En faire une classe fourre-tout.
- Interdire tout accès direct au sous-système.

## À retenir

- Elle simplifie.
- Elle ne cache pas forcément.
