---
mot: RAW
titre: Module raw
niveau: 2
voir_aussi: [SHELL, SSH, MODULE]
docs:
  - titre: "Documentation d'Ansible – module raw"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/raw_module.html
defis:
  - affirmation: "Le module `raw` exige Python sur la machine gérée."
    reponse: faux
    explication: "Il envoie la commande directement par SSH."
    phrase: "Croire que `raw` demande Python : c'est justement le module qui s'en passe."
  - affirmation: "`raw` peut servir à installer Python sur une machine neuve."
    reponse: vrai
    explication: "Les autres modules fonctionnent ensuite."
    phrase: "`raw` sert à amorcer une machine sans Python."
---

## Définition

**`raw`** envoie une **commande brute par SSH**, sans passer par le système de modules Python. Il sert surtout à préparer une machine où Python manque.

## Analogie

Crier une consigne par la fenêtre faute de téléphone : ça marche, sans accusé détaillé.

## En pratique

```yaml
- hosts: neuves
  gather_facts: false      # la collecte a besoin de Python
  tasks:
    - name: Installer Python
      ansible.builtin.raw: apt-get update && apt-get install -y python3
```

## Pièges courants

- Croire que `raw` demande Python : c'est justement le module qui s'en passe.
- L'utiliser partout : il n'est pas idempotent et signale un changement à chaque fois.

## À retenir

- `raw` sert à amorcer une machine sans Python.
- Désactiver `gather_facts` avant.
