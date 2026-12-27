---
mot: PREPARE
titre: Étape prepare
niveau: 3
voir_aussi: [DRYRUN, PYTHON]
docs:
  - titre: "Documentation de Molecule – Configuration"
    url: https://ansible.readthedocs.io/projects/molecule/configuration/
defis:
  - affirmation: "L'étape `prepare` de Molecule applique le rôle testé."
    reponse: faux
    explication: "C'est `converge` qui applique le rôle."
    phrase: "`prepare` installe le décor, `converge` joue le rôle."
  - affirmation: "`prepare.yml` sert à installer les prérequis du test."
    reponse: vrai
    explication: "Il met l'instance dans l'état de départ voulu."
    phrase: "Les prérequis du test vont dans `prepare.yml`."
---

## Définition

**prepare** est l'étape de Molecule qui met l'instance **dans l'état de départ** du test, après sa création et avant `converge`.

## Analogie

Dresser la table avant la répétition : ce n'est pas encore le spectacle.

## En pratique

```yaml
# molecule/default/prepare.yml
- hosts: all
  tasks:
    - name: Cache APT à jour
      ansible.builtin.apt:
        update_cache: true
```

## Pièges courants

- Y placer des tâches qui devraient être dans le rôle.
- Attendre qu'elle soit rejouée à chaque `converge`.

## À retenir

- `prepare` installe le décor, `converge` joue le rôle.
- Les prérequis du test vont dans `prepare.yml`.
