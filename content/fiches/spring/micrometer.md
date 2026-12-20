---
mot: MICROMETER
titre: Micrometer
niveau: 3
voir_aussi: [ACTUATOR, COMPTEUR, TAG]
docs:
  - titre: Micrometer – Documentation
    url: https://docs.micrometer.io/micrometer/reference/
defis:
  - affirmation: "Micrometer ne fonctionne qu'avec un seul outil de supervision."
    reponse: faux
    explication: "C'est une façade : un même code envoie vers Prometheus, Datadog et d'autres."
    phrase: "Créer une mesure par valeur distincte (identifiant d'utilisateur) : le nombre de séries explose."
  - affirmation: "Micrometer est la bibliothèque derrière `/actuator/metrics`."
    reponse: vrai
    explication: "Boot l'intègre par défaut avec Actuator."
    phrase: "Une façade, plusieurs outils."
---

## Définition

**Micrometer** est la **façade de métriques** de Spring Boot : on déclare compteurs, jauges et minuteurs une fois, et le registre les envoie vers l'outil choisi. C'est aux métriques ce que SLF4J est aux journaux.

## Analogie

Une prise universelle : un seul appareil, des adaptateurs pour chaque pays.

## En Java

```java
@Service
class Commandes {
    private final Counter compteur;
    Commandes(MeterRegistry registre) { this.compteur = registre.counter("commandes"); }
    void passe() { compteur.increment(); }
}
```

## Pièges courants

- Créer une mesure par valeur distincte (identifiant d'utilisateur) : le nombre de séries explose.
- Oublier le registre de l'outil cible : les mesures ne partent nulle part.

## À retenir

- Une façade, plusieurs outils.
- Un registre reçoit les mesures.
