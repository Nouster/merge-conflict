---
mot: MESH
titre: "Maillage de services"
niveau: 3
voir_aussi: [TRACING, GRPC]
docs:
  - titre: "MDN – Glossaire : Proxy server"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server
defis:
  - affirmation: "Un service mesh remplace la logique métier de l'application."
    reponse: faux
    explication: "Il gère le réseau entre services, pas le code métier."
    phrase: "Croire que le mesh remplace le code de l'appli : il gère seulement le réseau entre services."
  - affirmation: "Un sidecar intercepte le trafic à côté de chaque service."
    reponse: vrai
    explication: "C'est ce proxy local qui applique TLS et les nouvelles tentatives."
    phrase: "Un sidecar intercepte le trafic à côté de chaque service."
---

## Définition

Un **service mesh** place un proxy à côté de chaque service (un sidecar) pour gérer le trafic entre services : TLS, nouvelles tentatives, métriques. Le code applicatif n'a pas à implémenter ces règles.

## Analogie

Un réseau de routes secondaires autour de chaque ville, qui gèrent la circulation sans que les habitants n'y pensent.

## En pratique

```yaml
apiVersion: v1
kind: Pod
spec:
  containers:
    - name: api
    - name: envoy-sidecar
```

## Pièges courants

- Croire que le mesh remplace le code de l'appli : il gère seulement le réseau entre services.
- Ajouter un mesh pour un seul service : la complexité dépasse souvent le gain.

## À retenir

- Un sidecar intercepte le trafic à côté de chaque service.
- Le mesh gère le réseau, pas la logique métier.
