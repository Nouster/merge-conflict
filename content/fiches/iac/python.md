---
mot: PYTHON
titre: Python côté géré
niveau: 3
voir_aussi: [DRYRUN, FIND, PROMPT]
docs:
  - titre: "Documentation d'Ansible – Nœuds gérés"
    url: https://docs.ansible.com/ansible/latest/installation_guide/intro_installation.html
defis:
  - affirmation: "Les machines Linux gérées par Ansible n'ont besoin d'aucun interpréteur."
    reponse: faux
    explication: "La plupart des modules sont des programmes Python exécutés sur la cible."
    phrase: "Sans Python sur la cible, la plupart des modules échouent."
  - affirmation: "Le module `raw` peut servir à installer Python sur une machine nue."
    reponse: vrai
    explication: "Il envoie une commande en SSH sans passer par Python."
    phrase: "`raw` fonctionne sans Python."
---

## Définition

**Python** est le langage des modules Ansible : ils sont envoyés sur la machine gérée puis **exécutés par son interpréteur**. Sans lui, presque rien ne fonctionne.

## Analogie

Une recette écrite dans une langue : il faut quelqu'un sur place qui sache la lire.

## En pratique

```bash
# installer Python sans Python
ansible serveurs -b -m raw -a "apt-get install -y python3"
ansible serveurs -m ping
```

## Pièges courants

- Oublier Python sur une image minimale.
- Croire que les machines Windows en ont besoin : elles utilisent PowerShell.

## À retenir

- Sans Python sur la cible, la plupart des modules échouent.
- `raw` fonctionne sans Python.
