---
mot: HELM
titre: Helm
niveau: 3
voir_aussi: [KUBERNETES, YAML, SECRET]
docs:
  - titre: Documentation Helm
    url: https://helm.sh/fr/docs/
defis:
  - affirmation: "On peut mettre des secrets en clair dans un `values.yaml` commité."
    reponse: faux
    explication: "Ils seraient dans Git."
    phrase: "Mettre des secrets en clair dans `values.yaml` commité."
  - affirmation: "`helm template` montre ce qui sera réellement déployé."
    reponse: vrai
    explication: "Utile quand les modèles ont beaucoup de conditions."
    phrase: "Des modèles truffés de conditions : plus personne ne sait ce qui sera déployé (`helm template` pour le voir)."
---

## Définition

**Helm** est le **gestionnaire de paquets de Kubernetes** : un *chart* regroupe des modèles de fichiers YAML et des valeurs par défaut. On installe ou met à jour une application entière en une commande, en ne changeant que les valeurs.

## Analogie

Un plan de meuble en kit avec options : même notice, mais on choisit la couleur et le nombre d'étagères.

## En pratique

```bash
helm install api ./chart --set replicas=3 --set image.tag=1.4.0
helm upgrade api ./chart --set image.tag=1.4.1
helm rollback api 1        # revenir à la première révision
```

## Pièges courants

- Mettre des secrets en clair dans `values.yaml` commité.
- Des modèles truffés de conditions : plus personne ne sait ce qui sera déployé (`helm template` pour le voir).

## À retenir

- Paquets d'applications Kubernetes (charts).
- Mêmes modèles, valeurs différentes.
- `upgrade` et `rollback` par révision.
