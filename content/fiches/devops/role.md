---
mot: ROLE
titre: "Role Kubernetes"
niveau: 3
voir_aussi: [CLUSTER, LIVENESS, APPLY]
docs:
  - titre: "Kubernetes – Role Kubernetes"
    url: https://kubernetes.io/docs/reference/access-authn-authz/rbac/
defis:
  - affirmation: "Un Role agit avec un RoleBinding."
    reponse: vrai
    explication: "Un **Role** liste les actions permises sur des ressources d'un namespace."
    phrase: "Droits d'un namespace."
  - affirmation: "Un Role seul donne des droits à tous."
    reponse: faux
    explication: "Utiliser `*` partout revient à tout permettre."
    phrase: "Un Role ne donne rien sans RoleBinding."
---

## Définition

Un **Role** liste les actions permises sur des ressources d'un namespace.

## Analogie

Le badge qui ouvre certaines salles.

## En pratique

```yaml
kind: Role
rules:
  - apiGroups: [""]
    resources: [pods]
    verbs: [get, list]
```

## Pièges courants

- Un Role ne donne rien sans RoleBinding.
- Utiliser `*` partout revient à tout permettre.

## À retenir

- Droits d'un namespace.
- Moindre privilège.
