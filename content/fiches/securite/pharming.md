---
mot: PHARMING
titre: Pharming
niveau: 2
voir_aussi: [DNS, HTTPS, MALWARE]
docs:
  - titre: MDN – DNS
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "Le pharming exige que la victime clique sur un lien piégé."
    reponse: faux
    explication: "L'adresse tapée est elle-même détournée."
    phrase: "Le pharming fausse la résolution du nom."
  - affirmation: "Un routeur compromis peut servir au pharming."
    reponse: vrai
    explication: "Il peut distribuer un serveur DNS malveillant."
    phrase: "Le pharming peut passer par le DNS du routeur."
---

## Définition

Le **pharming** redirige les visiteurs vers un **faux site en faussant la résolution des noms**, via le fichier hosts, le routeur ou un serveur DNS.

## Analogie

Quelqu'un a modifié le panneau indicateur : tu suis la bonne destination et arrives au mauvais endroit.

## En pratique

```bash
# Une entrée inattendue ici détourne le domaine
cat /etc/hosts
# Quelle adresse le résolveur renvoie-t-il ?
dig +short banque.example.com
```

## Pièges courants

- Penser que taper soi-même l'adresse protège de tout.

## À retenir

- Le pharming fausse la résolution du nom.
- Le pharming peut passer par le DNS du routeur.
- La bonne adresse peut mener au mauvais serveur.
- Une alerte de certificat ne s'ignore jamais.
