---
mot: CIBLER
titre: Cibler des machines
niveau: 1
voir_aussi: [INVENTAIRE, GROUPE, MOTIF]
docs:
  - titre: Documentation d'Ansible – Motifs de ciblage
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_patterns.html
defis:
  - affirmation: "Un playbook agit toujours sur toutes les machines de l'inventaire."
    reponse: faux
    explication: "Il agit sur ce que vise `hosts`."
    phrase: "Lancer sur `all` sans vérifier : un test devient une mise en production."
  - affirmation: "`--limit` restreint encore la cible au moment du lancement."
    reponse: vrai
    explication: "Utile pour tester sur une machine."
    phrase: "`--limit` réduit la cible au lancement."
---

## Définition

**Cibler**, c'est choisir **sur quelles machines** agir. Le playbook le dit avec `hosts`, l'inventaire fournit les noms et les groupes, et `--limit` réduit la cible au lancement.

## Analogie

Adresser un courrier : à toute la ville, à une rue ou à une seule maison.

## En pratique

```bash
# Jouer le playbook sur le groupe web, mais seulement web1
ansible-playbook site.yml --limit web1
```

## Pièges courants

- Lancer sur `all` sans vérifier : un test devient une mise en production.
- Oublier de vérifier la cible avec `--list-hosts` avant un changement risqué.

## À retenir

- `hosts` et l'inventaire disent où le playbook agit.
- `--limit` réduit la cible au lancement.
