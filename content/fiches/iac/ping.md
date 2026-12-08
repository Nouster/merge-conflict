---
mot: PING
titre: Ping
niveau: 1
voir_aussi: [MODULE, SSH, INVENTAIRE]
docs:
  - titre: Module ping d'Ansible
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/ping_module.html
defis:
  - affirmation: "`ansible -m ping` envoie un paquet ICMP à la machine."
    reponse: faux
    explication: "Il teste la connexion SSH et la présence de Python."
    phrase: "Croire qu'il envoie un ping réseau (ICMP) : il teste SSH et Python, pas la couche réseau."
  - affirmation: "Une réponse `pong` prouve que SSH fonctionne et que Python est présent."
    reponse: vrai
    explication: "C'est tout ce que ce module vérifie."
    phrase: "Une réponse `pong` : SSH et Python sont prêts."
---

## Définition

Le module **`ping`** vérifie qu'Ansible peut **se connecter** à une machine et y exécuter Python. C'est le premier test à lancer après avoir écrit un inventaire.

## Analogie

Frapper à la porte avant de livrer : on s'assure que quelqu'un répond avant d'apporter les meubles.

## En pratique

```bash
ansible all -i inventaire.ini -m ping
# web1 | SUCCESS => { "ping": "pong" }
```

## Pièges courants

- Croire qu'il envoie un ping réseau (ICMP) : il teste SSH et Python, pas la couche réseau.
- Conclure que la machine est éteinte : une clé SSH, un utilisateur ou Python manquant sont plus fréquents.

## À retenir

- Une réponse `pong` : SSH et Python sont prêts.
- Le réflexe avant le premier playbook.
