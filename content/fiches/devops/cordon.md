---
mot: CORDON
titre: Cordon d'un nœud
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Cordon d'un nœud
  url: https://kubernetes.io/docs/concepts/architecture/nodes/
defis:
- affirmation: Après un cordon, les pods déjà présents continuent de tourner.
  reponse: vrai
  explication: Cordon bloque les nouveaux pods.
  phrase: Cordon bloque les nouveaux pods
- affirmation: La commande cordon supprime les pods du nœud.
  reponse: faux
  explication: Pour évacuer les pods, il faut drain.
  phrase: 'Croire que cordon vide le nœud : pour évacuer les pods, il faut drain.'
---

## Définition

Cordonner un nœud, c'est **le marquer comme non planifiable**. Les pods déjà présents continuent, aucun nouveau n'arrive.

## Analogie

Le panneau « complet » à l'entrée d'un parking, sans faire sortir les voitures.

## En pratique

```bash
kubectl cordon node-1
kubectl get nodes   # Ready,SchedulingDisabled
kubectl uncordon node-1
```

## Pièges courants

- Croire que cordon vide le nœud : pour évacuer les pods, il faut drain.
- Oublier uncordon : la capacité du cluster reste réduite.

## À retenir

- Cordon bloque les nouveaux pods
- uncordon rouvre le nœud
