---
mot: RETRIES
titre: retries
niveau: 2
voir_aussi: [DELAY, UNTIL, TACHE]
docs:
  - titre: "Documentation d'Ansible – Boucles et `until`"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_loops.html
defis:
  - affirmation: "`retries` réessaie la tâche même après que la condition `until` est remplie."
    reponse: faux
    explication: "Les essais s'arrêtent dès que la condition est vraie."
    phrase: "Croire que tous les essais sont consommés : ils s'arrêtent dès que `until` est vrai."
  - affirmation: "`retries` s'utilise avec `until` pour attendre qu'une condition soit remplie."
    reponse: vrai
    explication: "Le résultat de chaque essai est testé."
    phrase: "`until` pose la condition, `retries` limite les essais."
---

## Définition

**`retries`** fixe **combien de fois Ansible retente une tâche** tant que la condition `until` n'est pas remplie. Utile pour attendre un service qui démarre.

## Analogie

Rappeler quelqu'un qui ne répond pas, mais pas plus d'un certain nombre de fois.

## En pratique

```yaml
- name: Attendre le service
  ansible.builtin.uri:
    url: http://localhost:8080/health
  register: reponse
  until: reponse.status == 200
  retries: 10        # nombre de nouvelles tentatives
  delay: 3
```

## Pièges courants

- Croire que tous les essais sont consommés : ils s'arrêtent dès que `until` est vrai.
- Oublier `register` : la condition `until` n'a rien à examiner.

## À retenir

- `until` pose la condition, `retries` limite les essais.
- Par défaut : 3 essais, 5 secondes.
