---
mot: CENTOS
titre: CentOS
niveau: 2
voir_aussi: [YUM, ALPINE]
docs:
  - titre: Documentation de CentOS
    url: https://docs.centos.org/
defis:
  - affirmation: "CentOS utilise APT comme Debian."
    reponse: faux
    explication: "Elle utilise DNF ou YUM."
    phrase: "Croire que CentOS Stream est une copie de RHEL publiée après : elle arrive avant."
  - affirmation: "CentOS appartient à la famille Red Hat."
    reponse: vrai
    explication: "Elle est proche de RHEL."
    phrase: "Famille Red Hat."
---

## Définition

**CentOS** est une distribution Linux **communautaire et gratuite**, proche de Red Hat Enterprise Linux. Sa version actuelle, **CentOS Stream**, précède RHEL.

## Analogie

L'avant-première d'un film : presque la version finale, montrée un peu avant.

## En pratique

```yaml
- name: Installer Apache
  ansible.builtin.dnf:
    name: httpd
    state: present
  when: ansible_facts['distribution'] == 'CentOS'   # test de la distribution
```

## Pièges courants

- Croire que CentOS Stream est une copie de RHEL publiée après : elle arrive avant.
- Y utiliser `apt` : la famille Red Hat utilise `dnf` ou `yum`.

## À retenir

- Famille Red Hat.
- CentOS Stream précède RHEL.
