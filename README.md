# App van biljartvereniging 't Mazzeltje

Ledenapp (stand, uitslagen, wie tegen wie, afmelden). Gegevens staan in Supabase.
Leden openen de app via hun persoonlijke link (`?id=...`), die de wedstrijdleider vanuit de app verstuurt.

## Scorebord (`scorebord/`)

Het competitiescorebord voor de wedstrijdleiders: https://mazzeltje.github.io/scorebord/
Gebouwd uit de bron met `build-online.py` (zonder adressen, telefoonnummers en e-mail; die komen na het koppelen uit Supabase).
Elke computer opent altijd de nieuwste versie; zonder internet opent de laatst geladen versie.

## Sponsorshow (`sponsors/`)

Pagina voor de tv's in de club: https://mazzeltje.github.io/sponsors/
Toont de sponsorlogo's uit het scorebord (Beheer → Kabelkrant & nieuws), via Supabase (`18-sponsorshow.sql`).
Zonder internet draait de show door met de laatst geladen logo's. Kerstsfeer vanzelf van 15 t/m 31 december.
