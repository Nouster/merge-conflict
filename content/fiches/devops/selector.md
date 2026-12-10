---
mot: SELECTOR
titre: Sélecteur d'étiquettes
niveau: 3
voir_aussi: [SERVICE, POD, MANIFESTE]
docs:
  - titre: Kubernetes – Labels and Selectors
    url: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/
defis:
  - affirmation: "Un Service trouve ses pods par leur nom."
    reponse: faux
    explication: "Par leurs étiquettes."
    phrase: "Les objets se trouvent par leurs étiquettes."
  - affirmation: "Une faute de frappe dans une étiquette coupe le trafic."
    reponse: vrai
    explication: "Plus aucun pod ne correspond."
    phrase: "Une faute de frappe dans une étiquette coupe le trafic."
---

## Définition

Un **sélecteur** choisit des objets par leurs **étiquettes** (labels), comme `app: boutique`. Services, Deployments et autres objets s'en servent pour savoir **quels pods** les concernent.

## Analogie

Trier le courrier par code postal : tout ce qui porte 75011 va dans le même bac.

## En pratique

```bash
kubectl get pods -l app=boutique
kubectl get pods -l 'env in (recette, prod)'
```

## Pièges courants

- Des étiquettes différentes entre le Deployment et le Service.
- Une étiquette trop large qui attrape les pods d'une autre appli.

## À retenir

- Les objets se trouvent par leurs étiquettes.
- Une faute de frappe dans une étiquette coupe le trafic.
