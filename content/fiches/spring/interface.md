---
mot: INTERFACE
titre: "Interface"
niveau: 1
voir_aussi: ["DAO", "COUPLING"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Une classe qui implémente une interface doit fournir les méthodes déclarées."
    reponse: vrai
    explication: "C'est la contrainte du contrat."
    phrase: "L'interface définit le contrat"
  - affirmation: "Une interface peut être instanciée directement avec new."
    reponse: faux
    explication: "Une interface ne s'instancie pas : elle s'implémente."
    phrase: "Y chercher des champs d'instance : elle n'a que des constantes."
---

## Définition

Contrat qui déclare des **méthodes** qu'une classe doit implémenter, sans en fournir le corps.

## Analogie

Comme une fiche de poste : elle liste les tâches, sans dire comment les faire.

## En Java

```java
public interface Notifier {
    void envoyer(String message); // contrat à implémenter
}
```

## Pièges courants

- Y chercher des champs d'instance : elle n'a que des constantes.
- La confondre avec une classe : une classe en implémente plusieurs, mais n'hérite que d'une classe.

## À retenir

- L'interface définit le contrat
- Une classe l'implémente
