---
mot: HATEOAS
titre: HATEOAS
niveau: 3
voir_aussi: [REST, PAGINATION, RESSOURCE]
docs:
  - titre: Martin Fowler – Richardson Maturity Model
    url: https://martinfowler.com/articles/richardsonMaturityModel.html
defis:
  - affirmation: "Avec HATEOAS, le client construit lui-même les URL des actions."
    reponse: faux
    explication: "Il suit les liens donnés dans la réponse."
    phrase: "Le client suit les liens, il ne fabrique pas les URL."
  - affirmation: "Un lien « payer » ne devrait pas apparaître sur une commande déjà payée."
    reponse: vrai
    explication: "Un lien absent signale une action impossible dans cet état."
    phrase: "Proposer une action impossible : un lien « payer » sur une commande déjà payée."
---

## Définition

**HATEOAS** (Hypermedia As The Engine Of Application State) est le principe REST selon lequel chaque réponse contient des **liens vers les actions possibles ensuite**. Le client suit les liens au lieu de construire les URL lui-même, comme un humain qui navigue de page en page.

## Analogie

Un site web : tu ne tapes jamais les adresses à la main, tu cliques sur les liens que la page te propose.

## En pratique

```json
{
  "id": 42,
  "statut": "en attente",
  "_links": {
    "self": {"href": "/commandes/42"},
    "payer": {"href": "/commandes/42/paiement"},
    "annuler": {"href": "/commandes/42"}
  }
}
```

## Pièges courants

- Ajouter des liens que le client ignore, en gardant les URL écrites en dur : on a le coût sans le bénéfice.
- Proposer une action impossible : un lien « payer » sur une commande déjà payée.

## À retenir

- Les réponses disent ce qu'on peut faire ensuite.
- Le client suit les liens, il ne fabrique pas les URL.
- Un lien absent = une action impossible dans cet état.
