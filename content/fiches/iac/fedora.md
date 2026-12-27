---
mot: FEDORA
titre: Fedora
niveau: 1
voir_aussi: [REDHAT, DEBIAN, PACKAGE]
docs:
  - titre: Documentation de Fedora – Guides rapides
    url: https://docs.fedoraproject.org/en-US/quick-docs/
defis:
  - affirmation: "Fedora et Red Hat Enterprise Linux sont la même distribution."
    reponse: faux
    explication: "Fedora est communautaire et se situe en amont de RHEL."
    phrase: "Confondre Fedora et RHEL : la première évolue bien plus vite."
  - affirmation: "Fedora installe ses paquets avec dnf."
    reponse: vrai
    explication: "Comme les distributions de la famille Red Hat."
    phrase: "Fedora utilise `dnf`."
---

## Définition

**Fedora** est une distribution Linux **communautaire**, **en amont** de Red Hat Enterprise Linux : les nouveautés y sont essayées avant d'y arriver.

## Analogie

La cuisine d'essai d'une chaîne de restaurants : les recettes y passent avant d'aller sur la carte.

## En pratique

```yaml
# vrai sur Fedora, mais pas sur RHEL
- ansible.builtin.dnf:
    name: nginx
  when: ansible_facts['distribution'] == 'Fedora'
```

## Pièges courants

- Confondre Fedora et RHEL : la première évolue bien plus vite.
- La choisir pour un serveur qui doit rester stable des années : ses versions sont vite en fin de vie.

## À retenir

- Fedora utilise `dnf`.
- En amont de RHEL, et dans la famille `RedHat` pour Ansible.
