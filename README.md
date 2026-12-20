# App van biljartvereniging 't Mazzeltje

Ledenapp (stand, uitslagen, wie tegen wie, afmelden). Gegevens staan in Supabase.
Leden openen de app via hun persoonlijke link (`?id=...`), die de wedstrijdleider vanuit de app verstuurt.

## Scorebord (`scorebord/`)

Het competitiescorebord voor de wedstrijdleiders: https://mazzeltje.github.io/scorebord/
Gebouwd uit de bron met `build-online.py` (zonder adressen, telefoonnummers en e-mail; die komen na het koppelen uit Supabase).
Elke computer opent altijd de nieuwste versie; zonder internet opent de laatst geladen versie.
