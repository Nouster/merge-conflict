---
mot: LIMIT
titre: "--limit"
niveau: 1
voir_aussi: [MOTIF, HOSTS, INVENTAIRE]
docs:
  - titre: "Documentation d'Ansible – Motifs de ciblage"
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_patterns.html
defis:
  - affirmation: "`--limit` peut ajouter des machines absentes de `hosts`."
    reponse: faux
    explication: "Il ne fait que restreindre les machines déjà visées."
    phrase: "Attendre de `--limit` qu'il ajoute des machines : il ne fait que restreindre."
  - affirmation: "`--limit web1` n'exécute le playbook que sur `web1`, s'il était visé."
    reponse: vrai
    explication: "Les autres machines sont ignorées pour cette fois."
    phrase: "`--limit` réduit la cible sans modifier le playbook."
---

## Définition

**`--limit`** **restreint une exécution** à une partie des machines visées par le playbook. Il accepte un nom, un groupe ou un motif.

## Analogie

Dire au facteur : aujourd'hui, seulement le numéro 3 de la rue.

## En pratique

```bash
ansible-playbook site.yml --limit web1  # une seule machine
```

## Pièges courants

- Attendre de `--limit` qu'il ajoute des machines : il ne fait que restreindre.
- Se tromper de nom et ne viser personne sans le remarquer.

## À retenir

- `--limit` réduit la cible sans modifier le playbook.
- Pratique pour essayer sur une machine avant toutes.
