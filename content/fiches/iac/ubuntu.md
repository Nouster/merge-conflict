---
mot: UBUNTU
titre: "Ubuntu"
niveau: 1
voir_aussi: [APT, AMI]
docs:
  - titre: "cloud-init – Documentation"
    url: https://cloudinit.readthedocs.io/en/latest/
defis:
  - affirmation: "cloud-init ne fonctionne que sur Ubuntu."
    reponse: faux
    explication: "Il y est né, mais tourne sur beaucoup d'autres distributions."
    phrase: "Croire cloud-init réservé à Ubuntu : d'autres distributions le prennent en charge."
  - affirmation: "Ubuntu installe ses paquets avec `apt`."
    reponse: vrai
    explication: "C'est une distribution de la famille Debian."
    phrase: "Ubuntu utilise `apt`."
---

## Définition

**Ubuntu** est une **distribution Linux** éditée par Canonical, très utilisée sur les serveurs cloud. C'est là que `cloud-init` est né.

## Analogie

Une maison vendue prête à habiter : le noyau Linux est la structure, la distribution fournit le reste.

## En pratique

```yaml
#cloud-config
packages:
  - nginx # installé par apt au premier démarrage
```

## Pièges courants

- Croire cloud-init réservé à Ubuntu : d'autres distributions le prennent en charge.
- Utiliser `dnf` : Ubuntu utilise `apt`.

## À retenir

- Ubuntu utilise `apt`.
- Paquets gérés par `apt`.
