---
mot: PROXY
titre: Proxy
niveau: 3
voir_aussi: [SSH, CLOUD]
docs:
  - titre: Documentation Ansible – Proxy et environnement
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_environment.html
defis:
  - affirmation: "Un proxy est forcément inutile pour les appels entre machines internes et peut être ignoré sans réglage."
    reponse: faux
    explication: "Il faut les exclure, par exemple avec `no_proxy`."
    phrase: "Oublier `no_proxy` : les appels internes partent vers le proxy et échouent."
  - affirmation: "Un proxy relaie les requêtes à la place du client."
    reponse: vrai
    explication: "Le serveur voit l'adresse du proxy."
    phrase: "Le proxy est un intermédiaire."
---

## Définition

Un **proxy** est un **intermédiaire** : le client lui envoie sa requête, et il la transmet. Il sert à **filtrer**, contrôler ou mettre en cache.

## Analogie

Le standard téléphonique d'une entreprise qui passe les appels vers l'extérieur.

## En pratique

```bash
export HTTPS_PROXY=http://proxy.interne:3128
export NO_PROXY=localhost,.interne  # exceptions
```

## Pièges courants

- Oublier `no_proxy` : les appels internes partent vers le proxy et échouent.
- Définir la variable dans son terminal et croire qu'un service la voit aussi.

## À retenir

- Le proxy est un intermédiaire.
- Penser aux exceptions `no_proxy`.
