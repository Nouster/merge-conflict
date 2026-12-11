---
mot: PMD
titre: PMD
niveau: 3
voir_aussi: [SPOTBUGS, CHECKSTYLE, ANALYSE]
docs:
  - titre: PMD – Documentation
    url: https://pmd.github.io/
defis:
  - affirmation: "PMD ne sert qu'à Java."
    reponse: faux
    explication: "Il analyse aussi d'autres langages, comme Apex ou JavaScript."
    phrase: "PMD analyse aussi d'autres langages que Java."
  - affirmation: "Son module CPD détecte le code copié-collé."
    reponse: vrai
    explication: "Copy/Paste Detector."
    phrase: "Le module CPD de PMD détecte le code copié-collé."
---

## Définition

**PMD** est un analyseur de code source qui repère les **mauvaises pratiques** : variables inutilisées, `catch` vides, code trop complexe. Son module **CPD** (*Copy/Paste Detector*) trouve le **code dupliqué**.

## Analogie

Un inspecteur qui fait le tour du chantier avec sa liste : fil qui dépasse, outil oublié, mur en double.

## En Java

```java
class Import {
    void charger() {
        try {
            System.out.println("chargement");
        } catch (Exception e) {
            // PMD : bloc catch vide, l'erreur est avalée sans trace
        }
    }
}
```

## Pièges courants

- Laisser un `catch` vide : l'erreur disparaît sans laisser de trace.
- Ignorer le code dupliqué signalé par CPD.

## À retenir

- Le module CPD de PMD détecte le code copié-collé.
- PMD analyse aussi d'autres langages que Java.
