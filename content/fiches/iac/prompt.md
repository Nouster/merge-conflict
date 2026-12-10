---
mot: PROMPT
titre: vars_prompt
niveau: 2
voir_aussi: [EXTRAVARS, VARS, VAULT]
docs:
  - titre: Documentation d'Ansible – Demander une valeur à l'utilisateur
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_prompts.html
defis:
  - affirmation: "vars_prompt fonctionne aussi dans une CI sans terminal."
    reponse: faux
    explication: "Il attend une saisie."
    phrase: "L'utiliser dans un pipeline automatique : il attend une réponse qui ne viendra pas."
  - affirmation: "Avec `private: true`, la saisie ne s'affiche pas."
    reponse: vrai
    explication: "Pour un mot de passe."
    phrase: "`private: true` masque la saisie."
---

## Définition

`vars_prompt` **demande une valeur** à la personne qui lance le playbook. Avec `private: true`, la saisie reste masquée. Si la variable est déjà donnée avec `-e`, la question n'est pas posée.

## Analogie

Le guichetier qui demande ton nom avant d'ouvrir le dossier.

## En pratique

```yaml
- name: Créer un compte
  hosts: web
  vars_prompt:
    - name: mot_de_passe
      prompt: Mot de passe du compte
      private: true
  tasks:
    - name: Rappel
      ansible.builtin.debug:
        msg: Saisie reçue
```

## Pièges courants

- L'utiliser dans un pipeline automatique : il attend une réponse qui ne viendra pas.
- Oublier que `-e` saute la question : pratique pour automatiser.

## À retenir

- vars_prompt pose une question au lancement.
- `private: true` masque la saisie.
