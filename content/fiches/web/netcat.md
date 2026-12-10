---
mot: NETCAT
titre: Netcat
niveau: 3
voir_aussi: [PORT, DIAGNOSTIC, DIG]
docs:
  - titre: Linux man – nc
    url: https://man.openbsd.org/nc.1
defis:
  - affirmation: "Si `nc -vz` réussit, l'application répond forcément bien."
    reponse: faux
    explication: "Il prouve seulement que le port est ouvert."
    phrase: "Un `nc -vz` réussi prouve seulement que le port est ouvert."
  - affirmation: "`nc` peut envoyer une requête HTTP à la main."
    reponse: vrai
    explication: "Ligne par ligne."
    phrase: "`nc` peut envoyer une requête HTTP à la main."
---

## Définition

**Netcat** (`nc`) ouvre une connexion **TCP ou UDP** brute. Avec `nc -vz hôte port`, on vérifie qu'un **port est ouvert** et joignable, sans rien envoyer. On peut aussi taper une requête à la main pour voir la réponse brute.

## Analogie

Frapper à la porte pour savoir si quelqu'un est là, sans entrer.

## En pratique

```bash
nc -vz api.exemple.fr 443
printf 'GET / HTTP/1.1\r\nHost: exemple.fr\r\n\r\n' | nc exemple.fr 80
```

## Pièges courants

- Conclure que l'appli va bien parce que le port est ouvert.
- Laisser un `nc -l` en écoute sur un serveur de production.

## À retenir

- Un `nc -vz` réussi prouve seulement que le port est ouvert.
- `nc` peut envoyer une requête HTTP à la main.
