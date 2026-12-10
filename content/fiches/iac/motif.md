---
mot: MOTIF
titre: Motif de ciblage
niveau: 1
voir_aussi: [CIBLER, GROUPE, HOSTS]
docs:
  - titre: Documentation d'Ansible – Motifs de ciblage
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_patterns.html
defis:
  - affirmation: "Dans un motif, `!` ajoute des machines."
    reponse: faux
    explication: "Il en exclut."
    phrase: "Oublier les guillemets : le shell interprète `!` et `*` avant Ansible."
  - affirmation: "`web:&prod` vise les machines qui sont à la fois dans web et dans prod."
    reponse: vrai
    explication: "`&` fait l'intersection."
    phrase: "`web:&prod` vise les machines des deux groupes."
---

## Définition

Un **motif** décrit une sélection de machines : `web*` pour tous les noms qui commencent par web, `web:db` pour l'union, `web:&prod` pour l'intersection, `web:!web3` pour exclure.

## Analogie

Un filtre de recherche : tous les rouges, sauf les petits.

## En pratique

```bash
# Tous les serveurs web, sauf web3
ansible 'web:!web3' -m ansible.builtin.ping
```

## Pièges courants

- Oublier les guillemets : le shell interprète `!` et `*` avant Ansible.
- Écrire un motif si compliqué qu'on ne sait plus qui est visé : vérifier avec `--list-hosts`.

## À retenir

- `:` unit, `:&` croise, `:!` exclut.
- `web:&prod` vise les machines des deux groupes.
