---
mot: PING
titre: Ping
niveau: 1
voir_aussi: [PROTOCOL, NETWORK, ONLINE]
docs:
  - titre: man7 – ping(8)
    url: https://man7.org/linux/man-pages/man8/ping.8.html
defis:
  - affirmation: "Un ping sans réponse ne prouve pas que la machine est éteinte."
    reponse: vrai
    explication: "Un pare-feu peut bloquer les messages ICMP tout en laissant la machine fonctionner."
    phrase: "Croire qu'un ping sans réponse prouve que la machine est éteinte : un pare-feu peut bloquer ICMP."
  - affirmation: "Un ping réussi confirme qu'un service web écoute sur le port 443."
    reponse: faux
    explication: "Le ping ne teste pas les ports : il vérifie seulement que la machine répond."
    phrase: "Confondre ping et port : ping teste l'accessibilité réseau, pas si un service écoute sur un port."
---

## Définition

Le **ping** envoie un message ICMP d'écho à une machine et attend sa réponse, pour vérifier qu'elle est joignable et mesurer le temps d'aller-retour, appelé **latence**.

## Analogie

Crier « Ohé ! » dans un couloir et attendre que l'écho revienne.

## En pratique

```bash
ping -c 3 exemple.fr
# 64 bytes from 203.0.113.10: icmp_seq=1 ttl=57 time=12.4 ms
```

## Pièges courants

- Croire qu'un ping sans réponse prouve que la machine est éteinte : un pare-feu peut bloquer ICMP.
- Confondre ping et port : ping teste l'accessibilité réseau, pas si un service écoute sur un port.

## À retenir

- Ping = écho ICMP et temps d'aller-retour.
- Pas de réponse ne veut pas forcément dire machine éteinte.
