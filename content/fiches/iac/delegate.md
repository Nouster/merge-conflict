---
mot: DELEGATE
titre: Delegate
niveau: 3
voir_aussi: [SERIAL, HOTE, PLAYBOOK]
docs:
  - titre: Documentation d'Ansible – Délégation
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_delegation.html
defis:
  - affirmation: "Avec `delegate_to`, `inventory_hostname` désigne la machine déléguée."
    reponse: faux
    explication: "Il désigne toujours l'hôte du play."
    phrase: "Croire que `inventory_hostname` désigne la machine déléguée : il reste l'hôte du play."
  - affirmation: "`run_once: true` exécute la tâche une seule fois pour tout le groupe."
    reponse: vrai
    explication: "Utile avec une tâche déléguée."
    phrase: "`run_once: true` : une seule fois pour tout le groupe."
---

## Définition

**`delegate_to`** exécute une tâche **sur une autre machine** que l'hôte ciblé, tout en gardant les variables de l'hôte du play. Typique : retirer un serveur du répartiteur de charge depuis `localhost` avant de le mettre à jour.

## Analogie

Un guichetier qui envoie un collègue chercher un dossier à l'archive : la demande vient du client, le travail se fait ailleurs.

## En pratique

```yaml
- name: Retirer le serveur du répartiteur
  ansible.builtin.command: "lb-retirer {{ inventory_hostname }}"
  delegate_to: localhost
```

## Pièges courants

- Croire que `inventory_hostname` désigne la machine déléguée : il reste l'hôte du play.
- Déléguer sans `run_once` : la tâche s'exécute une fois par machine du groupe.

## À retenir

- Exécute la tâche sur une autre machine que la cible.
- `run_once: true` : une seule fois pour tout le groupe.
- `delegate_to: localhost` : depuis le poste de contrôle.
