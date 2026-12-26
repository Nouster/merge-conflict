---
mot: "EAGER"
titre: "Création immédiate"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "CLONING"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "En Java, un champ `static final` initialisé ainsi est sûr entre threads."
    reponse: vrai
    explication: "La JVM s'en charge."
    phrase: "Simple et sûre avec plusieurs threads."
  - affirmation: "La création immédiate attend le premier appel."
    reponse: faux
    explication: "C'est la création paresseuse qui attend."
    phrase: "Créer tôt des objets très coûteux jamais utilisés."
---

## Définition

La création **immédiate** (eager) construit l'objet **dès le chargement**, qu'il serve ou non.

## Analogie

Préparer le café avant que quelqu'un en demande.

## En Java

```java
class Registry {
    static final Registry INSTANCE = new Registry();   // créé au chargement de la classe
    private Registry() { }
}
```

## Pièges courants

- Créer tôt des objets très coûteux jamais utilisés.
- Croire qu'elle pose des problèmes de concurrence : la JVM initialise la classe une seule fois.

## À retenir

- Simple et sûre avec plusieurs threads.
- Le coût est payé même sans usage.
