---
mot: YUM
titre: yum
niveau: 2
voir_aussi: [APT, CENTOS]
docs:
  - titre: Documentation d'Ansible – Module dnf
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/dnf_module.html
defis:
  - affirmation: "`yum` est le gestionnaire de paquets de Debian."
    reponse: faux
    explication: "Il appartient à la famille Red Hat."
    phrase: "Croire que `yum` marche sur Debian : Debian utilise APT."
  - affirmation: "`dnf` a succédé à `yum`."
    reponse: vrai
    explication: "Les systèmes Red Hat récents utilisent DNF."
    phrase: "Paquets Red Hat."
---

## Définition

**`yum`** est l'ancien **gestionnaire de paquets** des systèmes Red Hat : il installe les logiciels et leurs dépendances. **DNF** lui a succédé.

## Analogie

Un magasinier qui va chercher la pièce demandée et tout ce qu'il faut pour la monter.

## En pratique

```bash
sudo yum install -y httpd   # installe Apache
sudo yum update -y
```

## Pièges courants

- Croire que `yum` marche sur Debian : Debian utilise APT.
- Ignorer que sur les systèmes récents `yum` renvoie vers `dnf`.

## À retenir

- Paquets Red Hat.
- Remplacé par DNF.
