---
mot: TAINT
titre: Taint Kubernetes
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Taint Kubernetes
  url: https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/
defis:
- affirmation: Un nœud avec un taint refuse les pods sans toleration correspondante.
  reponse: vrai
  explication: Le taint repousse, la toleration autorise.
  phrase: Le taint repousse, la toleration autorise
- affirmation: Une toleration suffit à envoyer un pod sur le nœud marqué.
  reponse: faux
  explication: Pour le diriger, il faut aussi une affinité.
  phrase: 'Croire qu''une toleration attire le pod : pour le diriger, il faut aussi une affinité.'
---

## Définition

Un taint est une **marque qui repousse les pods d'un nœud**. Seuls ceux qui déclarent la toleration correspondante peuvent y être placés.

## Analogie

Un panneau « réservé au personnel » sur une porte, que seul un badge permet de franchir.

## En pratique

```yaml
# après : kubectl taint nodes n1 gpu=true:NoSchedule
tolerations:
  - key: gpu
    operator: Equal
    value: "true"
    effect: NoSchedule   # accepte le taint
```

## Pièges courants

- Croire qu'une toleration attire le pod : pour le diriger, il faut aussi une affinité.
- Confondre NoSchedule et NoExecute : seul le second évince les pods déjà en place.

## À retenir

- Le taint repousse, la toleration autorise
- NoExecute chasse les pods présents
