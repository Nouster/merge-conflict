---
mot: IMMUTABLE
titre: "Immuable"
niveau: 3
voir_aussi: [PROVISION, SYNC, CVE]
docs:
  - titre: "Kubernetes – Immuable"
    url: https://kubernetes.io/docs/concepts/overview/working-with-objects/
defis:
  - affirmation: "Un serveur immuable se remplace au lieu d'être modifié."
    reponse: vrai
    explication: "Un élément **immuable** n'est jamais modifié : on en crée un nouveau."
    phrase: "On remplace."
  - affirmation: "Un tag d'image est immuable sans aucun réglage."
    reponse: faux
    explication: "Modifier un serveur à la main crée une dérive."
    phrase: "Un tag n'est pas immuable sans réglage ou digest."
---

## Définition

Un élément **immuable** n'est jamais modifié : on en crée un nouveau.

## Analogie

Une brique cuite.

## En pratique

```bash
docker build -t app:1.4.1 .   # on publie une nouvelle version
```

## Pièges courants

- Un tag n'est pas immuable sans réglage ou digest.
- Modifier un serveur à la main crée une dérive.

## À retenir

- On remplace.
- Jamais de retouche.
