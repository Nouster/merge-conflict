---
mot: LITERAL
titre: Bloc literal (YAML)
niveau: 3
voir_aussi: [PLAYBOOK, SHELL, SCRIPT]
docs:
  - titre: Spécification YAML 1.2 – Style literal
    url: https://yaml.org/spec/1.2.2/#812-literal-style
defis:
  - affirmation: "`|` et `>` produisent le même texte."
    reponse: faux
    explication: "`|` garde les retours à la ligne, `>` les replie."
    phrase: "Employer `>` pour un script : ses lignes se retrouvent collées."
  - affirmation: "Avec `|`, chaque retour à la ligne est conservé."
    reponse: vrai
    explication: "C'est le style literal."
    phrase: "`|` conserve les lignes."
---

## Définition

Le style **literal**, noté `|`, écrit un texte sur plusieurs lignes en **conservant les retours à la ligne**.

## Analogie

Une photocopie fidèle : la mise en page reste.

## En pratique

```yaml
- name: Deux commandes
  ansible.builtin.shell: |
    cd /srv/app
    ./demarrer.sh
```

## Pièges courants

- Employer `>` pour un script : ses lignes se retrouvent collées.
- Mal indenter une ligne : elle sort du bloc.

## À retenir

- `|` conserve les lignes.
- `>` : lignes repliées.
