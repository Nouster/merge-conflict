---
mot: SYSCTL
titre: "Module sysctl"
niveau: 2
voir_aussi: [MODULE, BECOME, LINEINFILE]
docs:
  - titre: "Ansible – module sysctl"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/posix/sysctl_module.html
defis:
  - affirmation: "Écrire dans `/proc/sys` suffit à garder le réglage après redémarrage."
    reponse: faux
    explication: "La valeur est perdue au redémarrage sans fichier persistant."
    phrase: "Oublier les droits root avec `become`."
  - affirmation: "Le module `sysctl` peut écrire le réglage dans un fichier de configuration."
    reponse: vrai
    explication: "Il le rend ainsi persistant."
    phrase: "Paramètres du noyau."
---

## Définition

Le module **`sysctl`** **règle les paramètres du noyau** Linux et les inscrit dans la configuration pour qu'ils durent.

## Analogie

Les réglages d'un thermostat mémorisés, qui survivent à une coupure de courant.

## En pratique

```yaml
- ansible.posix.sysctl:
    name: net.ipv4.ip_forward   # paramètre du noyau
    value: '1'
    sysctl_set: true
  become: true
```

## Pièges courants

- Oublier les droits root avec `become`.
- Utiliser `shell` avec `sysctl -w` : ni durable ni idempotent.

## À retenir

- Paramètres du noyau.
- Collection `ansible.posix`.
