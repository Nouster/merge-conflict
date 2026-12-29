---
mot: SIDECAR
titre: Sidecar
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Sidecar
  url: https://learn.microsoft.com/en-us/azure/architecture/patterns/sidecar
defis:
- affirmation: Un sidecar peut gérer le chiffrement sans modifier l'application.
  reponse: vrai
  explication: Il vit à côté de l'application.
  phrase: Il vit à côté de l'application.
- affirmation: La logique métier principale a sa place dans le sidecar.
  reponse: faux
  explication: Y garder les fonctions transverses.
  phrase: 'Mettre la logique métier dans le sidecar : y garder les fonctions transverses.'
---

## Définition

Un sidecar est **un composant auxiliaire déployé à côté de l'application pour lui rendre un service**. Logs, chiffrement ou proxy s'ajoutent sans modifier son code.

## Analogie

Le panier d'une moto, qui transporte en plus sans changer le moteur.

## En pratique

```yaml
apiVersion: v1
kind: Pod
metadata: { name: shop }
spec:
  containers:
    - { name: app, image: shop:1.0 }
    - { name: proxy, image: envoyproxy/envoy:v1.31-latest } # sidecar
```

## Pièges courants

- Mettre la logique métier dans le sidecar : y garder les fonctions transverses.
- Oublier son coût : prévoir la mémoire et le processeur de chaque copie.

## À retenir

- Il vit à côté de l'application.
- Il ajoute des fonctions sans changer son code.
