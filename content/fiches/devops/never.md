---
mot: NEVER
titre: "Politique Never"
niveau: 2
voir_aussi: [ACTION, CONTEXT, LINUX]
docs:
  - titre: "Kubernetes – Politique Never"
    url: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/
defis:
  - affirmation: "`restartPolicy: Never` convient à une tâche unique."
    reponse: vrai
    explication: "Elle convient aux tâches uniques."
    phrase: "Pas de relance."
  - affirmation: "Un serveur web doit utiliser Never."
    reponse: faux
    explication: "Un service web ne doit pas l'utiliser."
    phrase: "`Never` n'empêche pas un contrôleur de créer un nouveau pod."
---

## Définition

**Never** demande de ne pas relancer un conteneur terminé. Elle convient aux tâches uniques.

## Analogie

Une allumette : on ne la rallume pas.

## En pratique

```yaml
spec:
  restartPolicy: Never   # tâche unique
```

## Pièges courants

- `Never` n'empêche pas un contrôleur de créer un nouveau pod.
- Un service web ne doit pas l'utiliser.

## À retenir

- Pas de relance.
- Pour les tâches.
