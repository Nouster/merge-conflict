---
mot: HIT
titre: "Cache hit"
niveau: 3
voir_aussi: ["MAXSIZE", "EVICT"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un cache hit évite un appel à la base de données."
    reponse: vrai
    explication: "La valeur est lue directement en mémoire."
    phrase: "Hit = donnée trouvée dans le cache"
  - affirmation: "Un cache hit garantit que la donnée n'est pas périmée."
    reponse: faux
    explication: "Il peut rester une valeur périmée dans le cache."
    phrase: "Croire que la donnée est à jour : le cache peut contenir une ancienne valeur."
---

## Définition

Une requête trouvée **directement dans le cache**, sans appel à la base.

## Analogie

Comme retrouver la réponse déjà notée sur un post-it près du téléphone.

## En pratique

```text
DEBUG c.e.Cache : cache HIT for key user:42
```

## Pièges courants

- Croire que la donnée est à jour : le cache peut contenir une ancienne valeur.
- Viser 100 % de hits : garder les données trop longtemps les rend périmées.

## À retenir

- Hit = donnée trouvée dans le cache
- Le taux de hit mesure l'efficacité
