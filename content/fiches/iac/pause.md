---
mot: PAUSE
titre: "Module pause"
niveau: 1
voir_aussi: [PLAYBOOK, MODULE, PROMPT]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.pause
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/pause_module.html
defis:
  - affirmation: "`pause` s'exécute une fois pour chaque machine."
    reponse: faux
    explication: "La pause est unique, pour l'ensemble des machines."
    phrase: "Croire qu'il attend machine par machine."
  - affirmation: "Avec `prompt`, `pause` peut attendre une validation humaine."
    reponse: vrai
    explication: "Le message s'affiche et le playbook attend la touche Entrée."
    phrase: "Avec `prompt`, il attend un humain."
---

## Définition

Le module **`pause`** **suspend l'exécution** : quelques secondes ou minutes, ou jusqu'à une réponse de l'utilisateur.

## Analogie

Le feu rouge : tout le monde attend, puis repart ensemble.

## En pratique

```yaml
- name: confirmer avant de continuer
  ansible.builtin.pause:
    prompt: "Entrée pour continuer"  # attend un humain
```

## Pièges courants

- Croire qu'il attend machine par machine.
- Deviner une durée pour attendre un service : préfère `wait_for`.

## À retenir

- Une durée ou une validation.
- Avec `prompt`, il attend un humain.
