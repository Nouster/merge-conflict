---
mot: INTERNET
titre: Internet
niveau: 1
voir_aussi: [HTTP, DNS, NAVIGATEUR]
docs:
  - titre: MDN – Comment fonctionne Internet
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work
defis:
  - affirmation: "Internet et le Web sont deux noms pour la même chose."
    reponse: faux
    explication: "Internet est le réseau ; le Web n'est qu'un des services qui l'utilisent."
    phrase: "Internet = le réseau ; le Web = un service dessus."
  - affirmation: "Un e-mail peut circuler sur Internet sans passer par le Web."
    reponse: vrai
    explication: "L'e-mail a ses propres protocoles, comme SMTP."
    phrase: "Dire « Internet » pour « le Web » : un e-mail circule sur Internet sans passer par le Web."
---

## Définition

**Internet** est le **réseau mondial** qui relie des milliards de machines grâce aux protocoles TCP/IP. Le **Web** n'est qu'un des services qui l'utilisent, comme l'e-mail ou les jeux en ligne.

## Analogie

Internet est le réseau routier ; le Web est un service de livraison parmi d'autres qui l'emprunte.

## En pratique

```bash
# Internet : joindre une machine par son adresse IP
ping -c 1 203.0.113.10
# Le Web : un échange HTTP par-dessus
curl https://www.exemple.fr/
```

## Pièges courants

- Dire « Internet » pour « le Web » : un e-mail circule sur Internet sans passer par le Web.
- Croire qu'Internet appartient à une entreprise : c'est un réseau de réseaux, gérés par des milliers d'opérateurs.

## À retenir

- Internet = le réseau ; le Web = un service dessus.
- Le Web, ce sont HTTP, HTML et les URL.
