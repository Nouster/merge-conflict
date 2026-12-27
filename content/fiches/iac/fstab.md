---
mot: FSTAB
titre: "/etc/fstab"
niveau: 1
voir_aussi: [KERNEL, SHADOW, MODULE]
docs:
  - titre: Documentation d'Ansible – ansible.posix.mount
    url: https://docs.ansible.com/ansible/latest/collections/ansible/posix/mount_module.html
defis:
  - affirmation: "Un `mount` tapé à la main reste après un redémarrage."
    reponse: faux
    explication: "Seuls les montages déclarés dans `/etc/fstab` sont refaits."
    phrase: "Monter à la main et croire que le montage survivra au redémarrage."
  - affirmation: "`mount -a` monte ce que déclare `/etc/fstab`."
    reponse: vrai
    explication: "C'est un bon test avant de redémarrer."
    phrase: "`mount -a` teste le fichier."
---

## Définition

**`/etc/fstab`** déclare les **montages automatiques** : quel disque, à quel dossier, avec quelles options.

## Analogie

Le plan de rangement relu chaque matin : quel carton va sur quelle étagère.

## En pratique

```yaml
- name: monter le disque de données
  ansible.posix.mount:
    src: /dev/sdb1
    path: /data
    fstype: ext4
    state: mounted   # monte et inscrit dans fstab
```

## Pièges courants

- Monter à la main et croire que le montage survivra au redémarrage.
- Redémarrer sans tester une ligne modifiée.

## À retenir

- Les montages au démarrage.
- `mount -a` teste le fichier.
