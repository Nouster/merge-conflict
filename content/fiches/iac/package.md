---
mot: PACKAGE
titre: Module package
niveau: 1
voir_aussi: [APT, APK, MODULE]
docs:
  - titre: Documentation d'Ansible – Module package
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/package_module.html
defis:
  - affirmation: "Le module `package` traduit automatiquement les noms de paquets d'une distribution à l'autre."
    reponse: faux
    explication: "Il transmet le nom tel quel au gestionnaire."
    phrase: "Croire que `package` traduit les noms : `apache2` sur Debian reste `httpd` sur RedHat."
  - affirmation: "Le module `package` s'appuie sur le gestionnaire de la machine gérée."
    reponse: vrai
    explication: "Il choisit apt, dnf ou un autre."
    phrase: "`package` utilise le gestionnaire de la machine."
---

## Définition

**`package`** est un module **générique** qui installe ou retire un logiciel avec le **gestionnaire de la machine** (`apt`, `dnf`…).

## Analogie

Demander « un taxi » sans préciser la compagnie : on prend celle de la ville.

## En pratique

```yaml
- ansible.builtin.package:
    name: git        # même nom presque partout
    state: present
```

## Pièges courants

- Croire que `package` traduit les noms : `apache2` sur Debian reste `httpd` sur RedHat.
- L'utiliser pour des options propres à `apt` ou `dnf` : prendre alors le module dédié.

## À retenir

- `package` utilise le gestionnaire de la machine.
- Les noms de paquets peuvent différer.
