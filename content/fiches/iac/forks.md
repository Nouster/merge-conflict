---
mot: FORKS
titre: forks
niveau: 1
voir_aussi: [HOTE, SERIAL, ANSIBLE]
docs:
  - titre: Documentation d'Ansible – Stratégies et parallélisme
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_strategies.html#setting-the-number-of-forks
defis:
  - affirmation: "Par défaut, Ansible traite toutes les machines en même temps."
    reponse: faux
    explication: "Seulement 5 à la fois."
    phrase: "Laisser 5 sur un parc de 500 machines et trouver Ansible lent."
  - affirmation: "Augmenter forks accélère un grand parc, si le poste de contrôle suit."
    reponse: vrai
    explication: "Chaque fork est un processus."
    phrase: "Augmenter forks accélère un grand parc."
---

## Définition

**forks** est le nombre de machines qu'Ansible traite **en parallèle**. La valeur par défaut est **5**. On l'augmente pour un grand parc, dans la limite de la mémoire du poste qui lance Ansible.

## Analogie

Le nombre de caisses ouvertes au supermarché.

## En pratique

```ini
# ansible.cfg
[defaults]
forks = 20
```

## Pièges courants

- Laisser 5 sur un parc de 500 machines et trouver Ansible lent.
- Monter à 500 sur un petit poste : il manque de mémoire.

## À retenir

- Par défaut, 5 machines à la fois.
- Augmenter forks accélère un grand parc.
