---
mot: SANSETAT
titre: Sans état (stateless)
niveau: 2
voir_aussi: [PROCESSUS, CONTENEUR, SCALABILITE]
docs:
  - titre: The Twelve-Factor App – VI. Processus
    url: https://12factor.net/fr/processes
defis:
  - affirmation: "Une appli sans état ne peut pas avoir de sessions utilisateur."
    reponse: faux
    explication: "Les sessions vont dans un stockage partagé."
    phrase: "Les sessions vont dans un stockage partagé."
  - affirmation: "Une appli sans état peut être tuée et relancée sans perte."
    reponse: vrai
    explication: "Rien d'important n'est dans sa mémoire."
    phrase: "Une appli sans état peut être tuée et relancée sans perte."
---

## Définition

Une appli **sans état** (stateless) ne garde **rien d'important en mémoire ou sur son disque** entre deux requêtes. Les données vont dans une base ou un cache partagé : n'importe quelle copie peut répondre.

## Analogie

Un guichet de poste : n'importe quel guichetier peut vous servir, votre dossier est dans le système.

## En pratique

```yaml
# application.yml : les sessions dans Redis, pas en mémoire
spring:
  session:
    store-type: redis
```

## Pièges courants

- Garder un panier en mémoire : il disparaît si l'instance redémarre.
- Écrire des fichiers sur le disque local d'un conteneur.

## À retenir

- Une appli sans état peut être tuée et relancée sans perte.
- Les sessions vont dans un stockage partagé.
