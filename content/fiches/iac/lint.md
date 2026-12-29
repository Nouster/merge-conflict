---
mot: LINT
titre: LINT
niveau: 2
voir_aussi: []
docs:
- titre: ansible.readthedocs.io
  url: https://ansible.readthedocs.io/projects/lint/
defis:
- affirmation: Analyse sans exécution.
  reponse: vrai
  explication: Le lint analyse le code sans l'exécuter pour signaler erreurs probables et mauvaises pratiques..
  phrase: Analyse sans exécution.
- affirmation: 'Bonne idée : croire qu''il valide le résultat.'
  reponse: faux
  explication: Il ne déploie rien.
  phrase: 'Croire qu''il valide le résultat : il ne déploie rien.'
---

## Définition

Le **lint** analyse le code sans l'exécuter pour signaler erreurs probables et mauvaises pratiques.

## Analogie

La relecture orthographique avant l'envoi.

## En pratique

```bash
ansible-lint site.yml # analyse sans toucher aux serveurs
```

## Pièges courants

- Croire qu'il valide le résultat : il ne déploie rien.
- Ignorer toutes les alertes : les vraies se noient dans le bruit.

## À retenir

- Analyse sans exécution.
- À lancer en CI.
