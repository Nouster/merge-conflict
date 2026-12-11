---
mot: FACTS
titre: Facts
niveau: 2
voir_aussi: [PLAYBOOK, JINJA, REGISTER]
docs:
  - titre: Documentation d'Ansible – Variables et facts
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_vars_facts.html
defis:
  - affirmation: "Les facts sont relevés à nouveau avant chaque tâche."
    reponse: faux
    explication: "Ils sont relevés une fois, au début du play."
    phrase: "Les croire à jour pendant tout le play : ils sont relevés au début, pas après chaque tâche."
  - affirmation: "`gather_facts: false` accélère un play qui n'utilise aucun fact."
    reponse: vrai
    explication: "Il saute l'étape de collecte."
    phrase: "Désactivables avec `gather_facts: false`."
---

## Définition

Les **facts** sont les informations qu'Ansible **relève automatiquement** sur chaque machine au début d'un play : système, version, adresses IP, mémoire. On les utilise dans les conditions et les modèles.

## Analogie

La fiche d'un patient relevée à l'arrivée : taille, poids, âge. Le médecin s'en sert pour adapter son traitement.

## En pratique

```yaml
- name: Afficher le système détecté
  ansible.builtin.debug:
    msg: "{{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }}"
```

## Pièges courants

- Compter sur un fact sans l'avoir collecté : avec `gather_facts: false`, la variable n'existe pas.
- Les croire à jour pendant tout le play : ils sont relevés au début, pas après chaque tâche.

## À retenir

- Informations relevées automatiquement au début d'un play.
- Désactivables avec `gather_facts: false`.
- `ansible web -m setup` les affiche.
