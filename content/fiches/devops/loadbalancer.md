---
mot: LOADBALANCER
titre: Load balancer
niveau: 3
voir_aussi: [INGRESS, REPLIQUE, PROBE]
docs:
  - titre: Kubernetes – Service type LoadBalancer
    url: https://kubernetes.io/docs/concepts/services-networking/service/#loadbalancer
defis:
  - affirmation: "Un load balancer envoie aussi des requêtes aux instances en panne."
    reponse: faux
    explication: "Il retire celles qui échouent aux sondes."
    phrase: "Il retire les instances qui échouent aux sondes."
  - affirmation: "Le tourniquet (round robin) envoie les requêtes à tour de rôle."
    reponse: vrai
    explication: "La méthode la plus simple."
    phrase: "Le tourniquet envoie les requêtes à tour de rôle."
---

## Définition

Un **load balancer** (répartiteur de charge) **distribue les requêtes** entre plusieurs instances : à tour de rôle, à la moins chargée… Il **retire** de la rotation celles qui ne répondent plus.

## Analogie

Le placier d'un restaurant : il répartit les clients entre les serveurs libres.

## En pratique

```bash
# nginx : un répartiteur devant trois instances
cat <<'FIN'
upstream boutique {
    server app1:8080;
    server app2:8080;
    server app3:8080;
}
FIN
```

## Pièges courants

- Un seul répartiteur sans secours : c'est un point unique de panne.
- Des sessions stockées sur une instance : le client change d'instance et perd son panier.

## À retenir

- Le tourniquet envoie les requêtes à tour de rôle.
- Il retire les instances qui échouent aux sondes.
