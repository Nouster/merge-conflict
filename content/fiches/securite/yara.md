---
mot: YARA
titre: "YARA"
niveau: 3
voir_aussi: [IOC, MALWARE, SIEM, FORENSICS]
docs:
  - titre: "YARA – documentation officielle"
    url: https://yara.readthedocs.io/en/stable/
defis:
  - affirmation: "YARA supprime automatiquement les logiciels malveillants."
    reponse: faux
    explication: "Il les détecte : la suppression est faite par d'autres outils."
    phrase: "YARA détecte, il ne nettoie pas."
  - affirmation: "Une règle YARA décrit des motifs à rechercher dans des fichiers."
    reponse: vrai
    explication: "Elle combine des chaînes et une condition."
    phrase: "Une règle YARA associe motifs et condition."
---

## Définition

**YARA** est un outil qui **reconnaît des fichiers malveillants à partir de règles**. Chaque règle liste des chaînes ou des octets, puis une **condition** qui dit quand il y a correspondance.

## Analogie

Un avis de recherche : une liste de signes distinctifs, et combien il en faut pour reconnaître la personne.

## En pratique

```bash
cat > webshell.yar <<'EOF'
rule WebshellPHP {
  strings: $a = "eval($_POST"
  condition: $a
}
EOF
yara -r webshell.yar /var/www     # parcourt le dossier
```

## Pièges courants

- Écrire des règles trop larges qui signalent des fichiers sains.
- Croire qu'aucune correspondance signifie aucun malware.

## À retenir

- YARA détecte, il ne nettoie pas.
- Une règle YARA associe motifs et condition.
- YARA = des règles de motifs et une condition.
