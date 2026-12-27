---
mot: KYVERNO
titre: Kyverno
niveau: 3
voir_aussi: [REGO, POLICY]
docs:
  - titre: Documentation de Kyverno
    url: https://kyverno.io/docs/
defis:
  - affirmation: "Les règles Kyverno s'écrivent obligatoirement en Rego."
    reponse: faux
    explication: "Ce sont des ressources Kubernetes en YAML ; Rego est le langage d'OPA."
    phrase: "Confondre avec OPA : Kyverno s'écrit en ressources Kubernetes, sans Rego."
  - affirmation: "Kyverno peut refuser un objet non conforme à son entrée dans le cluster."
    reponse: vrai
    explication: "Il agit comme contrôleur d'admission."
    phrase: "Kyverno filtre à l'admission."
---

## Définition

**Kyverno** est un **moteur de règles** pour Kubernetes : il **valide, modifie ou génère** des ressources, avec des politiques écrites comme des objets Kubernetes.

## Analogie

Un videur qui contrôle chaque entrant selon une liste affichée à la porte.

## En pratique

```yaml
apiVersion: kyverno.io/v1
kind: ClusterPolicy
metadata:
  name: exiger-equipe
spec:
  rules: []  # les règles de validation vont ici
```

## Pièges courants

- Confondre avec OPA : Kyverno s'écrit en ressources Kubernetes, sans Rego.
- Bloquer d'emblée : commencer en mode audit évite de casser des déploiements.

## À retenir

- Kyverno filtre à l'admission.
- Valide, modifie, génère.
