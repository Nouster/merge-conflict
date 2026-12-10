---
mot: CROSSPLANE
titre: Crossplane
niveau: 1
voir_aussi: [PULUMI, TERRAFORM, DECLARATIF]
docs:
  - titre: Documentation de Crossplane
    url: https://docs.crossplane.io/
defis:
  - affirmation: "Crossplane ne gère que des ressources Kubernetes."
    reponse: faux
    explication: "Il crée des ressources cloud."
    phrase: "L'installer sans cluster Kubernetes déjà maîtrisé."
  - affirmation: "Avec Crossplane, une base de données cloud se décrit en YAML Kubernetes."
    reponse: vrai
    explication: "Appliquée avec `kubectl`."
    phrase: "Un contrôleur maintient la ressource conforme au YAML."
---

## Définition

**Crossplane** est un projet de la CNCF qui gère l'infrastructure cloud **depuis Kubernetes**. On décrit une base ou un bucket en **YAML**, on l'applique avec `kubectl`, et un contrôleur le crée puis le maintient chez le fournisseur.

## Analogie

Une télécommande universelle : le même geste pilote des appareils de marques différentes.

## En pratique

```yaml
apiVersion: s3.aws.upbound.io/v1beta1
kind: Bucket
metadata:
  name: logs-exemple
spec:
  forProvider:
    region: eu-west-3
```

## Pièges courants

- L'installer sans cluster Kubernetes déjà maîtrisé.
- Croire qu'il remplace forcément Terraform : beaucoup d'équipes utilisent les deux.

## À retenir

- Crossplane gère le cloud depuis Kubernetes.
- Un contrôleur maintient la ressource conforme au YAML.
