---
mot: MODULAIRE
titre: Monolithe modulaire
niveau: 3
voir_aussi: [MONOLITHE, FRONTIERE, MICROSERVICE]
docs:
  - titre: Spring Modulith – Documentation
    url: https://docs.spring.io/spring-modulith/reference/
defis:
  - affirmation: "Un monolithe modulaire se déploie en plusieurs services."
    reponse: faux
    explication: "Il reste un seul déploiement."
    phrase: "Un monolithe modulaire reste un seul déploiement."
  - affirmation: "Dans un monolithe modulaire, un module n'utilise que l'interface publique d'un autre."
    reponse: vrai
    explication: "Pas ses classes internes."
    phrase: "Un module n'utilise que l'interface publique d'un autre."
---

## Définition

Un monolithe **modulaire** garde **un seul déploiement** mais découpe le code en **modules aux frontières nettes** : chaque module expose une interface publique et cache le reste. On a la simplicité du monolithe sans le code emmêlé.

## Analogie

Un immeuble avec des appartements : un seul bâtiment, mais chacun a sa porte et ses clés.

## En Java

```java
// Module « facturation » : une seule porte publique
interface Facturation { void facturer(long commandeId); }

// Interne au module (en Java : non public, dans le paquet du module)
class FacturationInterne implements Facturation {
    public void facturer(long id) { new CalculTva().appliquer(id); }
}
class CalculTva { void appliquer(long id) {} }
```

## Pièges courants

- Laisser les modules utiliser les classes internes les uns des autres.
- Croire qu'il faut des microservices pour avoir des modules bien séparés.

## À retenir

- Un monolithe modulaire reste un seul déploiement.
- Un module n'utilise que l'interface publique d'un autre.
