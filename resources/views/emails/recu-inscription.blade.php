<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reçu d'inscription — ACTION VITALE</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F7FC;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1F2937;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F7FC;padding:32px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(7,27,77,0.10);">
                    <!-- En-tête ACTION VITALE -->
                    <tr>
                        <td style="background:linear-gradient(135deg,#071B4D 0%,#0B2A6E 100%);padding:32px 28px;text-align:center;">
                            <div style="display:inline-block;background-color:#F26A1B;color:#FFFFFF;font-weight:900;font-size:20px;letter-spacing:1px;padding:10px 18px;border-radius:12px;margin-bottom:12px;">
                                ACTION VITALE
                            </div>
                            <h1 style="margin:0;color:#FFFFFF;font-size:22px;font-weight:700;">
                                Reçu Officiel d'Inscription
                            </h1>
                            <p style="margin:6px 0 0;color:#FFD04D;font-size:13px;font-weight:600;">
                                Centre de Formation Professionnelle & Structure de Projets
                            </p>
                        </td>
                    </tr>

                    <!-- Corps -->
                    <tr>
                        <td style="padding:28px;">
                            <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">
                                Bonjour <strong>{{ $inscription->prenom }} {{ $inscription->nom }}</strong>,
                            </p>
                            <p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#4B5563;">
                                Nous accusons bonne réception de votre paiement des frais d'inscription. Voici votre reçu officiel émis par <strong>ACTION VITALE</strong> :
                            </p>

                            <!-- Encadré Reçu -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F9FAFB;border:1px solid #E5E7EB;border-radius:12px;margin-bottom:22px;">
                                <tr>
                                    <td style="padding:18px 20px;">
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="6" style="font-size:14px;">
                                            <tr>
                                                <td style="color:#6B7280;width:45%;">N° de reçu</td>
                                                <td style="font-weight:700;color:#071B4D;text-align:right;">{{ $numeroRecu }}</td>
                                            </tr>
                                            <tr>
                                                <td style="color:#6B7280;">Date de paiement</td>
                                                <td style="font-weight:600;text-align:right;">{{ ($inscription->paid_at ?? now())->format('d/m/Y à H:i') }}</td>
                                            </tr>
                                            <tr>
                                                <td style="color:#6B7280;">Apprenant</td>
                                                <td style="font-weight:600;text-align:right;">{{ $inscription->prenom }} {{ $inscription->nom }}</td>
                                            </tr>
                                            <tr>
                                                <td style="color:#6B7280;">Téléphone</td>
                                                <td style="font-weight:600;text-align:right;">{{ $inscription->telephone }}</td>
                                            </tr>
                                            <tr>
                                                <td style="color:#6B7280;">Formation choisie</td>
                                                <td style="font-weight:700;color:#071B4D;text-align:right;">{{ $inscription->formation?->titre ?? 'Formation ACTION VITALE' }}</td>
                                            </tr>
                                            @if($inscription->formation?->duree)
                                            <tr>
                                                <td style="color:#6B7280;">Durée</td>
                                                <td style="font-weight:600;text-align:right;">{{ $inscription->formation->duree }}</td>
                                            </tr>
                                            @endif
                                            <tr>
                                                <td style="color:#6B7280;border-top:1px solid #E5E7EB;padding-top:12px;">Frais d'inscription payés</td>
                                                <td style="font-weight:900;font-size:18px;color:#F26A1B;text-align:right;border-top:1px solid #E5E7EB;padding-top:12px;">
                                                    {{ number_format($inscription->frais_inscription, 0, ',', ' ') }} FCFA
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="color:#6B7280;">Statut du paiement</td>
                                                <td style="text-align:right;">
                                                    <span style="display:inline-block;background-color:#DCFCE7;color:#166534;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;">
                                                        PAYÉ & CONFIRMÉ
                                                    </span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#4B5563;">
                                Votre dossier est désormais transmis à l'administration d'<strong>ACTION VITALE</strong> pour validation définitive. Conservez précieusement ce reçu.
                            </p>
                        </td>
                    </tr>

                    <!-- Pied de page -->
                    <tr>
                        <td style="background-color:#071B4D;padding:20px 28px;text-align:center;color:#CBD5E1;font-size:12px;line-height:1.6;">
                            <strong style="color:#FFFFFF;">ACTION VITALE</strong><br>
                            Abomey-Calavi (Gbétagbo), Carrefour Kangloué – Annexe : Zogbadjè<br>
                            Tél : 01 66 93 29 11 / 01 51 58 99 98 • contact@actionvitalebenin.com
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
