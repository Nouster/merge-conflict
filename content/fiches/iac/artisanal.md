---
mot: ARTISANAL
titre: Infrastructure artisanale
niveau: 1
voir_aussi: [SNOWFLAKE, CLICKOPS, SCRIPT]
docs:
  - titre: Martin Fowler – InfrastructureAsCode
    url: https://martinfowler.com/bliki/InfrastructureAsCode.html
defis:
  - affirmation: "Une infrastructure artisanale bien documentée dans un wiki est reproductible."
    reponse: faux
    explication: "Le wiki n'est jamais à jour."
    phrase: "Croire que la procédure du wiki suffit : un pas oublié et les serveurs divergent."
  - affirmation: "Monter des serveurs à la main un par un ne passe pas à l'échelle."
    reponse: vrai
    explication: "Dix serveurs, dix fois le travail."
    phrase: "La documentation manuelle n'est jamais à jour."
---

## Définition

Une infrastructure **artisanale** est montée **à la main**, serveur par serveur, avec des notes dans un wiki. Elle marche, mais chaque machine diffère un peu, et la documentation n'est jamais à jour.

## Analogie

Des meubles faits main : beaux, mais jamais deux pareils.

## En pratique

```bash
# La procédure artisanale typique : des commandes copiées depuis un wiki
ssh web3 'sudo apt install -y nginx && sudo vi /etc/nginx/nginx.conf'
```

## Pièges courants

- Croire que la procédure du wiki suffit : un pas oublié et les serveurs divergent.
- Attendre « d'avoir le temps » pour coder l'infrastructure.

## À retenir

- Monter à la main ne passe pas à l'échelle.
- La documentation manuelle n'est jamais à jour.
