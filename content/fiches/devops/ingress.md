---
mot: INGRESS
titre: Ingress
niveau: 3
voir_aussi: [SERVICE, KUBERNETES, LOADBALANCER]
docs:
  - titre: Kubernetes – Ingress
    url: https://kubernetes.io/docs/concepts/services-networking/ingress/
defis:
  - affirmation: "Un Ingress fonctionne tout seul, sans rien installer."
    reponse: faux
    explication: "Il faut un contrôleur d'Ingress."
    phrase: "Il faut un contrôleur, comme NGINX ou Traefik."
  - affirmation: "Un Ingress route selon le nom de domaine et le chemin."
    reponse: vrai
    explication: "`/api` vers un service, `/` vers un autre."
    phrase: "Un Ingress route selon le nom de domaine et le chemin."
---

## Définition

Un **Ingress** est la **porte d'entrée HTTP** du cluster : il envoie les requêtes externes vers le bon Service selon le **nom de domaine** et le **chemin**. Il gère souvent aussi le HTTPS.

## Analogie

L'hôtesse d'accueil d'un salon : selon votre badge, elle vous envoie vers le bon stand.

## En pratique

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: boutique
spec:
  rules:
    - host: boutique.example
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: boutique
                port:
                  number: 80
```

## Pièges courants

- Oublier d'installer le contrôleur et chercher pourquoi rien ne répond.
- Laisser le contrôleur sur un seul pod : c'est un point unique de panne.

## À retenir

- Un Ingress route selon le nom de domaine et le chemin.
- Il faut un contrôleur, comme NGINX ou Traefik.
