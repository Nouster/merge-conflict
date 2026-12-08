---
mot: DECLARATIF
titre: Déclaratif
niveau: 2
voir_aussi: [IMPERATIF, IDEMPOTENCE, PLAN]
docs:
  - titre: Terraform – Introduction
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "Un playbook Ansible n'a pas d'ordre d'exécution."
    reponse: faux
    explication: "Il s'exécute de haut en bas ; seuls ses modules sont déclaratifs."
    phrase: "Croire que « déclaratif » veut dire « sans ordre » : un playbook Ansible reste exécuté de haut en bas."
  - affirmation: "`state: present` exprime un état voulu et non une action."
    reponse: vrai
    explication: "Le module décide s'il y a quelque chose à faire."
    phrase: "On dit le quoi, l'outil trouve le comment."
---

## Définition

Une approche **déclarative** décrit l'**état final voulu** (« nginx est installé ») ; l'outil compare avec l'existant et trouve **seul les étapes**. Le contraire de l'approche impérative, qui liste les étapes.

## Analogie

Commander « un café avec un sucre » au comptoir plutôt que de dicter chaque geste au barista.

## En pratique

```yaml
- name: nginx est installé
  ansible.builtin.apt:
    name: nginx
    state: present
```

## Pièges courants

- Croire que « déclaratif » veut dire « sans ordre » : un playbook Ansible reste exécuté de haut en bas.
- Écrire `command: apt install nginx` : on retombe dans l'impératif, sans vérification d'état.

## À retenir

- On dit le quoi, l'outil trouve le comment.
- Se rejoue sans risque.
- Terraform l'est par nature ; Ansible, par ses modules.
