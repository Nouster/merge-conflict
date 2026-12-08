---
mot: BECOME
titre: Become
niveau: 2
voir_aussi: [TACHE, PLAYBOOK, SSH]
docs:
  - titre: Documentation d'Ansible – Élévation de privilèges
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_privilege_escalation.html
defis:
  - affirmation: "`become` change l'utilisateur de la connexion SSH."
    reponse: faux
    explication: "On se connecte avec le même utilisateur, puis on prend les droits d'un autre."
    phrase: "Les droits d'un autre utilisateur, root par défaut."
  - affirmation: "`become_user` choisit l'utilisateur dont on prend les droits."
    reponse: vrai
    explication: "Root par défaut."
    phrase: "`become_user` choisit l'utilisateur visé."
---

## Définition

**`become`** exécute une tâche avec les **droits d'un autre utilisateur**, root par défaut : c'est le `sudo` d'Ansible. On se connecte avec un utilisateur normal, puis on **élève ses droits** seulement quand c'est nécessaire.

## Analogie

Le badge d'accès temporaire : tu entres avec ton badge normal, puis tu empruntes le badge du gardien pour une seule porte.

## En pratique

```yaml
- hosts: web
  tasks:
    - name: nginx installé
      ansible.builtin.apt:
        name: nginx
      become: true
```

## Pièges courants

- Mettre `become: true` partout : seules les tâches qui en ont besoin devraient s'exécuter avec les droits d'administrateur.
- Se connecter directement en root par SSH : mieux vaut un utilisateur normal, puis `become`.

## À retenir

- Les droits d'un autre utilisateur, root par défaut.
- Au niveau du play ou d'une seule tâche.
- `become_user` choisit l'utilisateur visé.
