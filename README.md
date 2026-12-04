# JFEJ School

JFEJ School est une maquette front-end de réseau social scolaire. Le dépôt contient deux parties : un site public de présentation et une application connectée de démonstration. Les données de comptes, les sessions, les conversations et les amis sont stockés ou simulés dans le navigateur ; aucun backend n'est fourni.

## Lancer le projet

Aucune dépendance ni compilation n'est nécessaire. Depuis la racine, vous pouvez ouvrir `JFEJ/HTML/index.html` dans un navigateur. Pour un serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrez `http://localhost:8000/JFEJ/HTML/index.html`.

La FAQ est disponible dans [`JFEJ/HTML/faq.html`](JFEJ/HTML/faq.html).

## Structure actuelle

```text
.
├── JFEJ/
│   ├── CSS/                 Styles du site public et de la FAQ
│   ├── HTML/                Accueil, description, profil, vie scolaire et FAQ
│   ├── JS/                  Navigation, authentification, profil et FAQ
│   ├── Page d'inscription/
│   │   ├── CSS/
│   │   └── html/            (minuscule dans le nom actuel du dossier)
│   ├── Page de Connexion/
│   │   ├── CSS/
│   │   └── HTML/
│   ├── README.md
│   └── lalé1bo.jpg
├── The_Site/
│   ├── CSS/                 Accueil, messages, compte, mur, options et responsive
│   ├── HTML/                Accueil, messages, compte, mur, options et recherche
│   └── JS/
│       └── The_Site.js
└── README.md
```

## Cohérence et points à connaître

- Les dossiers `JFEJ/` et `The_Site/` sont bien deux parties du même projet et leurs chemins relatifs relient le site public à l'application de démonstration.
- Les dossiers et fichiers actuels utilisent des conventions de casse et des espaces différentes (`Page d'inscription/html`, `Page de Connexion/HTML`, `Mon compte.html`). Ils fonctionnent avec les liens actuels, mais il faut garder exactement ces noms dans les URL, notamment sur un système sensible à la casse. Une normalisation nécessiterait de mettre à jour tous les liens en même temps.
- `The_Site/CSS/Recherche.css` et `The_Site/HTML/Recherche.html` sont présents mais vides ; la recherche semble actuellement intégrée à la navigation de l'application plutôt qu'à ces fichiers dédiés.
- La FAQ partage le thème `JFEJ-theme` avec l'application. Les identifiants démo sont à but de test uniquement : cette authentification locale ne protège pas de vrais comptes et ne doit pas servir en production.

## Compte de démonstration

- E-mail : `eleve@jfej.fr`
- Mot de passe : `jfej2026`

Le dépôt utilise HTML, CSS et JavaScript vanilla. Les fonctionnalités connectées sont des démonstrations côté navigateur, et non un service multi-utilisateur en temps réel.
