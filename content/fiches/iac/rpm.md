---
mot: RPM
titre: "RPM"
niveau: 1
voir_aussi: [APT, UBUNTU]
docs:
  - titre: "Ansible – Module dnf"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/dnf_module.html
defis:
  - affirmation: "Un paquet `.rpm` s'installe avec `apt` sur Ubuntu."
    reponse: faux
    explication: "`apt` gère les paquets `.deb` ; `.rpm` est le format de la famille Red Hat."
    phrase: "Confondre les formats : `.rpm` pour Red Hat, `.deb` pour Debian."
  - affirmation: "Fedora utilise des paquets RPM."
    reponse: vrai
    explication: "Fedora appartient à la famille Red Hat."
    phrase: "RPM est le format de la famille Red Hat."
---

## Définition

**RPM** est le **format des paquets** de Red Hat et des distributions proches. L'outil `dnf` les installe avec leurs dépendances.

## Analogie

Un meuble en kit avec sa notice : `dnf` va aussi chercher les vis manquantes.

## En pratique

```yaml
- ansible.builtin.dnf:
    name: nginx # paquet RPM
    state: present
```

## Pièges courants

- Confondre les formats : `.rpm` pour Red Hat, `.deb` pour Debian.
- Installer avec `rpm -i` et buter sur les dépendances.

## À retenir

- RPM est le format de la famille Red Hat.
- `dnf` gère les dépendances.
