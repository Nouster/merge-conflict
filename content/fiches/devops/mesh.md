---
mot: MESH
titre: MESH
niveau: 1
voir_aussi: []
docs:
- titre: istio.io
  url: https://istio.io/latest/about/service-mesh/
defis:
- affirmation: Proxys entre services.
  reponse: vrai
  explication: Un service mesh place un proxy à côté de chaque service pour gérer le trafic.
  phrase: Proxys entre services.
- affirmation: 'Bonne idée : l''installer pour trois services.'
  reponse: faux
  explication: Le coût d'exploitation dépasse le gain.
  phrase: 'L''installer pour trois services : le coût d''exploitation dépasse le gain.'
---

## Définition

Un **service mesh** place un proxy à côté de chaque service pour gérer le trafic. Sécurité et mesures viennent sans changer le code.

## Analogie

Un réseau de standardistes qui relaient et notent chaque appel.

## En pratique

```yaml
metadata:
  labels:
    istio-injection: enabled # ajoute le proxy
```

## Pièges courants

- L'installer pour trois services : le coût d'exploitation dépasse le gain.
- Croire qu'il remplace les tests : il ne corrige aucun bug métier.

## À retenir

- Proxys entre services.
- TLS et mesures sans toucher au code.
